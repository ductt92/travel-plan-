// Nhật ký chuyến đi của trang bản đồ (apps/ban-do). Bản Go: backend/go/bando.go, cùng hợp đồng.
//
// GET    /api/<node|go>/ban-do               → { entries: { "<mã tỉnh>": { status, trips: [...] } } }
// GET    /api/<node|go>/ban-do?check         → { ok, user } nếu phiên đăng nhập còn dùng được
// PUT    …?province=<mã>        {status}     → đặt trạng thái tỉnh
// POST   …?province=<mã>        {chuyến}     → thêm chuyến, trả về chuyến vừa tạo (có id thật)
// PATCH  …?province=<mã>&id=<n> {chuyến}     → sửa chuyến, trả về chuyến sau khi sửa
// DELETE …?province=<mã>&id=<n>              → xoá chuyến
//
// Note tình yêu (lời nhắn riêng của hai người, cùng function để giữ đúng 12 function của gói Hobby):
// GET    …?notes                              → { notes: [{ id, text, by, at }] } mới nhất trước
// POST   …?notes                {text}       → thêm lời nhắn, trả về { note }
// DELETE …?notes&id=<n>                      → xoá lời nhắn (người viết, hoặc tài khoản có quyền xoá)
// Lời nhắn là chuyện riêng nên cả đọc cũng cần đăng nhập.
//
// Ảnh theo tỉnh/năm (?photos, ?photo=<id>): xem bandophotos.js.
// POST   …?telegram                           → webhook của bot Telegram: tin nhắn từ TELEGRAM_CHAT_ID
//                                               thành lời nhắn của TELEGRAM_REPLY_AS (mặc định "Đức").
//                                               Chốt bằng header X-Telegram-Bot-Api-Secret-Token = TELEGRAM_WEBHOOK_SECRET.
//
// GET ai đọc cũng được (trang này nối công khai từ trang chủ); mọi thao tác ghi cần đăng nhập bằng tài khoản
// (accounts.js: Bearer token, hoặc mã chung APP_SECRET cho script). Mỗi chuyến ghi lại ai thêm, ai sửa lần cuối.
import { can, currentUser } from './accounts.js';
import { timingSafeEqual } from 'node:crypto';
import { db, fail, readJson, send } from './common.js';
import { PHOTO_TABLES, photos } from './bandophotos.js';

const TABLES = `
DO $$ BEGIN
  CREATE TYPE province_status AS ENUM ('none', 'visited', 'wish');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE TABLE IF NOT EXISTS provinces (
  code       text PRIMARY KEY,
  status     province_status NOT NULL DEFAULT 'none',
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS trips (
  id            serial PRIMARY KEY,
  province_code text NOT NULL REFERENCES provinces(code) ON DELETE CASCADE,
  from_date     date,
  to_date       date,
  companions    text NOT NULL DEFAULT '',
  rate          integer NOT NULL DEFAULT 0,
  places        jsonb NOT NULL DEFAULT '[]'::jsonb,
  note          text NOT NULL DEFAULT '',
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS trips_province_idx ON trips (province_code);
CREATE INDEX IF NOT EXISTS trips_from_idx     ON trips (from_date);
-- tên người thêm/sửa (bảng tạo trước khi có tài khoản thì thêm cột, dòng cũ để trống)
ALTER TABLE provinces ADD COLUMN IF NOT EXISTS updated_by text NOT NULL DEFAULT '';
ALTER TABLE trips ADD COLUMN IF NOT EXISTS created_by text NOT NULL DEFAULT '';
ALTER TABLE trips ADD COLUMN IF NOT EXISTS updated_by text NOT NULL DEFAULT '';
CREATE TABLE IF NOT EXISTS love_notes (
  id         serial PRIMARY KEY,
  body       text NOT NULL,
  created_by text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
`;

let ready = null;
async function pool() {
  const p = await db();
  ready ??= p.query(TABLES + PHOTO_TABLES).catch(e => { ready = null; throw e; });
  await ready;
  return p;
}

const STATUSES = ['none', 'visited', 'wish'];
const CODE_RE = /^[a-z][a-z0-9-]{1,39}$/;
const MAX_PLACES = 120;
const MAX_PLACE = 120;
const MAX_WITH = 200;
const MAX_NOTE = 8000;

const text = (v, limit) => (typeof v === 'string' ? v.trim().slice(0, limit) : '');

/** '' (chưa rõ ngày) → null, còn lại phải là một ngày có thật dạng YYYY-MM-DD. */
function day(v) {
  if (v === undefined || v === null || v === '') return null;
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return undefined;
  const d = new Date(`${v}T00:00:00Z`);
  return Number.isNaN(+d) || d.toISOString().slice(0, 10) !== v ? undefined : v;
}

/** Trả về { trip } hoặc { error }. Soát lại ở đây chứ không tin phía trình duyệt. */
function checkTrip(body) {
  if (!body || typeof body !== 'object') return { error: 'dữ liệu chuyến không đọc được' };
  const from = day(body.from);
  const to = day(body.to);
  if (from === undefined || to === undefined) return { error: 'ngày không hợp lệ' };
  if (from && to && to < from) return { error: 'ngày về trước ngày đi' };

  const rate = Number(body.rate ?? 0);
  if (!Number.isInteger(rate) || rate < 0 || rate > 5) return { error: 'số sao không hợp lệ' };

  if (!Array.isArray(body.places)) return { error: 'danh sách địa điểm không đọc được' };
  const places = body.places.map(p => text(p, MAX_PLACE)).filter(Boolean).slice(0, MAX_PLACES);

  return {
    trip: { from, to, with: text(body.with, MAX_WITH), rate, places, note: text(body.note, MAX_NOTE) },
  };
}

// from_date/to_date ép sang text ngay trong câu lệnh: để pg tự dịch kiểu date thành
// Date của JavaScript là ngày trôi mất một hôm theo múi giờ máy chủ
const TRIP_COLS = `id, province_code, from_date::text AS from_date, to_date::text AS to_date,
                   companions, rate, places, note, created_by, updated_by`;

const toTrip = r => ({
  id: r.id,
  from: r.from_date ?? '',
  to: r.to_date ?? '',
  with: r.companions,
  rate: r.rate,
  places: r.places,
  note: r.note,
  by: r.created_by,
  editedBy: r.updated_by,
});

const MAX_LOVE = 2000;

/**
 * Báo qua Telegram khi có lời nhắn mới của người trong TELEGRAM_NOTIFY_FROM (mặc định "Ngọc").
 * Cần TELEGRAM_BOT_TOKEN và TELEGRAM_CHAT_ID; thiếu thì thôi. Lỗi gửi không làm hỏng việc lưu lời nhắn.
 */
async function notifyLove(note) {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  const from = (process.env.TELEGRAM_NOTIFY_FROM || 'Ngọc').split(',').map(s => s.trim());
  if (!token || !chat || !from.includes(note.by)) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: `💌 ${note.by} vừa để lại lời nhắn:\n\n${note.text}` }),
      signal: AbortSignal.timeout(5000),
    });
  } catch { /* gửi không được thì thôi, lời nhắn vẫn đã lưu */ }
}
const toNote = r => ({ id: r.id, text: r.body, by: r.created_by, at: new Date(r.created_at).toISOString() });

/**
 * Webhook Telegram: bạn trả lời bot thì tin đó lên Note tình yêu. Luôn trả 200 cho tin hợp lệ về chữ ký,
 * vì Telegram gửi lại mãi những tin bị trả lỗi. Trả lời ngay trong body để bot báo "đã đăng".
 */
async function telegramHook(req, res, p) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET || '';
  const got = String(req.headers['x-telegram-bot-api-secret-token'] || '');
  if (!secret || got.length !== secret.length || !timingSafeEqual(Buffer.from(got), Buffer.from(secret)))
    return fail(res, 401, 'sai mã webhook');
  let update;
  try { update = await readJson(req, 1 << 20); } catch { return send(res, 200, { ok: true }); }
  const msg = update?.message;
  const chat = String(msg?.chat?.id ?? '');
  const t = text(msg?.text, MAX_LOVE);
  if (!msg || chat !== String(process.env.TELEGRAM_CHAT_ID || '') || !t) return send(res, 200, { ok: true });
  const reply = body => send(res, 200, { method: 'sendMessage', chat_id: msg.chat.id, text: body });
  if (t.startsWith('/')) return reply('Nhắn gì cho bot là lời đó lên Note tình yêu 💌');
  try {
    await p.query('INSERT INTO love_notes (body, created_by) VALUES ($1, $2)', [t, process.env.TELEGRAM_REPLY_AS || 'Đức']);
    return reply('✅ Đã đăng lên Note tình yêu');
  } catch { return reply('⚠️ Chưa lưu được, nhắn lại sau nhé'); }
}

async function notes(req, res, p, user, url) {
  const method = req.method;
  if (!user) return fail(res, 401, 'cần đăng nhập');
  if (!can(user, method === 'GET' ? 'read' : 'write')) return fail(res, 403, 'tài khoản này không có quyền');
  try {
    if (method === 'GET') {
      const r = await p.query('SELECT id, body, created_by, created_at FROM love_notes ORDER BY created_at DESC, id DESC LIMIT 300');
      return send(res, 200, { notes: r.rows.map(toNote) });
    }
    if (method === 'POST') {
      let body;
      try { body = await readJson(req, 1 << 16); } catch { return fail(res, 400, 'dữ liệu không hợp lệ hoặc quá lớn'); }
      const t = text(body?.text, MAX_LOVE);
      if (!t) return fail(res, 400, 'lời nhắn đang trống');
      const r = await p.query(
        'INSERT INTO love_notes (body, created_by) VALUES ($1, $2) RETURNING id, body, created_by, created_at',
        [t, user.name],
      );
      const note = toNote(r.rows[0]);
      await notifyLove(note); // chờ gửi xong: trên Vercel trả lời rồi là function có thể bị dừng
      return send(res, 200, { note });
    }
    if (method === 'DELETE') {
      const id = Number(url.searchParams.get('id'));
      if (!Number.isInteger(id) || id <= 0) return fail(res, 400, 'cần ?id=<số>');
      const r = can(user, 'delete')
        ? await p.query('DELETE FROM love_notes WHERE id = $1', [id])
        : await p.query('DELETE FROM love_notes WHERE id = $1 AND created_by = $2', [id, user.name]);
      return r.rowCount ? send(res, 200, { ok: true }) : fail(res, 404, 'không còn lời nhắn này nữa');
    }
    return fail(res, 405, 'lời nhắn chỉ hỗ trợ GET, POST và DELETE');
  } catch { return fail(res, 500, 'lỗi đọc ghi dữ liệu'); }
}

async function readAll(p) {
  const [provinces, trips] = await Promise.all([
    p.query('SELECT code, status FROM provinces'),
    p.query(`SELECT ${TRIP_COLS} FROM trips ORDER BY from_date ASC NULLS LAST, id ASC`),
  ]);
  const entries = {};
  for (const r of provinces.rows) entries[r.code] = { status: r.status, trips: [] };
  for (const r of trips.rows) (entries[r.province_code] ??= { status: 'none', trips: [] }).trips.push(toTrip(r));
  return entries;
}

export default async function banDo(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const method = req.method;

  if (!['GET', 'PUT', 'POST', 'PATCH', 'DELETE'].includes(method)) {
    res.setHeader('Allow', 'GET, PUT, POST, PATCH, DELETE');
    return fail(res, 405, 'chỉ hỗ trợ GET, PUT, POST, PATCH và DELETE');
  }

  let p;
  try { p = await pool(); } catch { return fail(res, 503, 'không kết nối được cơ sở dữ liệu'); }

  if (method === 'POST' && url.searchParams.has('telegram')) return telegramHook(req, res, p);

  let user = null;
  const isNotes = url.searchParams.has('notes');
  const isPhotos = url.searchParams.has('photos') || url.searchParams.has('photo');
  if (method !== 'GET' || url.searchParams.has('check') || isNotes) {
    try { user = await currentUser(req); } catch { return fail(res, 500, 'lỗi đọc dữ liệu'); }
  }
  if (isNotes) return notes(req, res, p, user, url);
  if (isPhotos) return photos(req, res, p, user, url);
  // hỏi xem phiên đăng nhập còn dùng được không
  if (method === 'GET' && url.searchParams.has('check'))
    return user ? send(res, 200, { ok: true, user }) : fail(res, 401, 'chưa đăng nhập');
  if (method !== 'GET') {
    if (!user) return fail(res, 401, 'cần đăng nhập');
    if (!can(user, method === 'DELETE' ? 'delete' : 'write')) return fail(res, 403, 'tài khoản này không có quyền sửa');
  }

  if (method === 'GET') {
    try { return send(res, 200, { entries: await readAll(p) }); }
    catch { return fail(res, 500, 'lỗi đọc dữ liệu'); }
  }

  const code = url.searchParams.get('province') || '';
  if (!CODE_RE.test(code)) return fail(res, 400, 'cần ?province=<mã tỉnh>');

  if (method === 'DELETE') {
    const id = Number(url.searchParams.get('id'));
    if (!Number.isInteger(id) || id <= 0) return fail(res, 400, 'cần ?id=<số>');
    try {
      // kèm mã tỉnh để id gửi bừa không xoá nhầm chuyến của tỉnh khác
      const r = await p.query('DELETE FROM trips WHERE id = $1 AND province_code = $2', [id, code]);
      return r.rowCount ? send(res, 200, { ok: true }) : fail(res, 404, 'không còn chuyến này nữa');
    } catch { return fail(res, 500, 'lỗi ghi dữ liệu'); }
  }

  let body;
  try { body = await readJson(req, 1 << 20); } catch { return fail(res, 400, 'dữ liệu không hợp lệ hoặc quá lớn'); }

  if (method === 'PUT') {
    const status = body?.status;
    if (!STATUSES.includes(status)) return fail(res, 400, 'trạng thái không hợp lệ');
    try {
      await p.query(
        `INSERT INTO provinces (code, status, updated_by) VALUES ($1, $2, $3)
         ON CONFLICT (code) DO UPDATE SET status = EXCLUDED.status, updated_by = EXCLUDED.updated_by, updated_at = now()`,
        [code, status, user.name],
      );
      return send(res, 200, { ok: true });
    } catch { return fail(res, 500, 'lỗi ghi dữ liệu'); }
  }

  const { trip, error } = checkTrip(body);
  if (error) return fail(res, 400, error);

  if (method === 'POST') {
    const client = await p.connect();
    try {
      await client.query('BEGIN');
      // ghi chuyến đầu tiên là tỉnh thành "đã đi" luôn, và trips cần dòng tỉnh có sẵn
      await client.query(
        `INSERT INTO provinces (code, status) VALUES ($1, 'visited')
         ON CONFLICT (code) DO UPDATE SET status = 'visited', updated_at = now()`,
        [code],
      );
      const r = await client.query(
        `INSERT INTO trips (province_code, from_date, to_date, companions, rate, places, note, created_by, updated_by)
         VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $8) RETURNING ${TRIP_COLS}`,
        [code, trip.from, trip.to, trip.with, trip.rate, JSON.stringify(trip.places), trip.note, user.name],
      );
      await client.query('COMMIT');
      return send(res, 200, { trip: toTrip(r.rows[0]) });
    } catch {
      await client.query('ROLLBACK').catch(() => {});
      return fail(res, 500, 'lỗi ghi dữ liệu');
    } finally {
      client.release();
    }
  }

  const id = Number(url.searchParams.get('id'));
  if (!Number.isInteger(id) || id <= 0) return fail(res, 400, 'cần ?id=<số>');
  try {
    const r = await p.query(
      `UPDATE trips SET from_date = $3, to_date = $4, companions = $5, rate = $6,
                        places = $7::jsonb, note = $8, updated_by = $9, updated_at = now()
       WHERE id = $1 AND province_code = $2 RETURNING ${TRIP_COLS}`,
      [id, code, trip.from, trip.to, trip.with, trip.rate, JSON.stringify(trip.places), trip.note, user.name],
    );
    return r.rowCount ? send(res, 200, { trip: toTrip(r.rows[0]) }) : fail(res, 404, 'không còn chuyến này nữa');
  } catch { return fail(res, 500, 'lỗi ghi dữ liệu'); }
}
