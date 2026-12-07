// Ảnh theo tỉnh và năm của trang bản đồ, đi chung function /ban-do (giữ đúng 12 function của gói Hobby).
// Bản Go: backend/go/bandophotos.go, cùng hợp đồng.
//
// GET    …/ban-do?photos                        → { photos: [{ id, province, year, thumb, by, at }] }
//                                                 thumb là data URL JPEG nhỏ (≈160px) để vẽ ngay lên bản đồ
// GET    …/ban-do?photo=<id>                    → bytes JPEG bản vừa (cạnh dài ≤1280px), cache lâu vì id không đổi
// POST   …/ban-do?photos&province=<mã>&year=<n> {image, thumb} (data URL JPEG) → { photo }
// DELETE …/ban-do?photos&id=<n>                 → xoá ảnh
//
// Đọc thì ai cũng được, như nhật ký chuyến đi. Ghi cần đăng nhập. Mỗi tỉnh mỗi năm tối đa MAX_PER ảnh:
// đếm và ghi trong cùng một transaction có khoá theo (tỉnh, năm), hai người bấm cùng lúc cũng không lố.
// Ảnh nằm thẳng trong Postgres (bytea): trình duyệt đã thu nhỏ trước khi gửi nên mỗi ảnh chỉ vài trăm KB.
import { can } from './accounts.js';
import { fail, readJson, send } from './common.js';

export const PHOTO_TABLES = `
CREATE TABLE IF NOT EXISTS province_photos (
  id            serial PRIMARY KEY,
  province_code text NOT NULL,
  year          integer NOT NULL,
  image         bytea NOT NULL,
  thumb         bytea NOT NULL,
  created_by    text NOT NULL DEFAULT '',
  created_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS province_photos_key_idx ON province_photos (province_code, year);
`;

export const MAX_PER = 5;
const MAX_IMAGE = 2_500_000; // byte, sau khi giải base64
const MAX_THUMB = 120_000;
const CODE_RE = /^[a-z][a-z0-9-]{1,39}$/;

/** data URL JPEG → Buffer, hoặc null nếu không phải JPEG / quá lớn. */
function jpeg(v, limit) {
  const m = typeof v === 'string' && /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(v);
  if (!m) return null;
  const buf = Buffer.from(m[1], 'base64');
  // FF D8 FF là ba byte đầu của mọi file JPEG
  if (buf.length < 3 || buf.length > limit || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) return null;
  return buf;
}

const toPhoto = r => ({
  id: r.id,
  province: r.province_code,
  year: r.year,
  thumb: `data:image/jpeg;base64,${r.thumb.toString('base64')}`,
  by: r.created_by,
  at: new Date(r.created_at).toISOString(),
});

const COLS = 'id, province_code, year, thumb, created_by, created_at';

export async function photos(req, res, p, user, url) {
  const method = req.method;

  // ảnh lớn: trả thẳng bytes, không qua JSON
  if (method === 'GET' && url.searchParams.has('photo')) {
    const id = Number(url.searchParams.get('photo'));
    if (!Number.isInteger(id) || id <= 0) return fail(res, 400, 'cần ?photo=<số>');
    try {
      const { rows: [r] } = await p.query('SELECT image FROM province_photos WHERE id = $1', [id]);
      if (!r) return fail(res, 404, 'không còn ảnh này nữa');
      res.statusCode = 200;
      res.setHeader('Content-Type', 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('X-Backend', 'node');
      return res.end(r.image);
    } catch { return fail(res, 500, 'lỗi đọc dữ liệu'); }
  }

  if (method === 'GET') {
    try {
      const r = await p.query(`SELECT ${COLS} FROM province_photos ORDER BY province_code, year, id`);
      return send(res, 200, { photos: r.rows.map(toPhoto) });
    } catch { return fail(res, 500, 'lỗi đọc dữ liệu'); }
  }

  if (!user) return fail(res, 401, 'cần đăng nhập');

  if (method === 'DELETE') {
    if (!can(user, 'delete')) return fail(res, 403, 'tài khoản này không có quyền xoá');
    const id = Number(url.searchParams.get('id'));
    if (!Number.isInteger(id) || id <= 0) return fail(res, 400, 'cần ?id=<số>');
    try {
      const r = await p.query('DELETE FROM province_photos WHERE id = $1', [id]);
      return r.rowCount ? send(res, 200, { ok: true }) : fail(res, 404, 'không còn ảnh này nữa');
    } catch { return fail(res, 500, 'lỗi ghi dữ liệu'); }
  }

  if (method !== 'POST') return fail(res, 405, 'ảnh chỉ hỗ trợ GET, POST và DELETE');
  if (!can(user, 'write')) return fail(res, 403, 'tài khoản này không có quyền sửa');

  const code = url.searchParams.get('province') || '';
  if (!CODE_RE.test(code)) return fail(res, 400, 'cần ?province=<mã tỉnh>');
  const year = Number(url.searchParams.get('year'));
  const thisYear = new Date().getUTCFullYear();
  if (!Number.isInteger(year) || year < 1950 || year > thisYear + 1) return fail(res, 400, 'năm không hợp lệ');

  let body;
  try { body = await readJson(req, 4 << 20); } catch { return fail(res, 400, 'ảnh không đọc được hoặc quá lớn'); }
  const image = jpeg(body?.image, MAX_IMAGE);
  const thumb = jpeg(body?.thumb, MAX_THUMB);
  if (!image || !thumb) return fail(res, 400, 'ảnh phải là JPEG và không quá 2,5 MB');

  const client = await p.connect();
  try {
    await client.query('BEGIN');
    // khoá theo (tỉnh, năm) tới hết transaction: đếm rồi ghi không bị ai chen giữa
    await client.query('SELECT pg_advisory_xact_lock(hashtext($1))', [`photo:${code}:${year}`]);
    const { rows: [{ n }] } = await client.query(
      'SELECT count(*)::int AS n FROM province_photos WHERE province_code = $1 AND year = $2', [code, year]);
    if (n >= MAX_PER) {
      await client.query('ROLLBACK');
      return fail(res, 409, `mỗi tỉnh mỗi năm chỉ được ${MAX_PER} ảnh`);
    }
    const r = await client.query(
      `INSERT INTO province_photos (province_code, year, image, thumb, created_by)
       VALUES ($1, $2, $3, $4, $5) RETURNING ${COLS}`,
      [code, year, image, thumb, user.name],
    );
    await client.query('COMMIT');
    return send(res, 200, { photo: toPhoto(r.rows[0]) });
  } catch {
    await client.query('ROLLBACK').catch(() => {});
    return fail(res, 500, 'lỗi ghi dữ liệu');
  } finally {
    client.release();
  }
}
