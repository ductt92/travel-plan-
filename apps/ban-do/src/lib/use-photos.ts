import { useCallback, useEffect, useState } from 'react';
import { ApiError, deletePhoto, loadPhotos, photoUrl, postPhoto, type ServerPhoto } from './api';

/**
 * Ảnh theo tỉnh và năm, lưu trên server (bảng province_photos).
 * Mỗi tỉnh mỗi năm tối đa MAX ảnh (server chặn lại lần nữa). Ảnh được thu nhỏ ngay
 * trong trình duyệt trước khi gửi: bản vừa cạnh dài FULL px để xem lớn, bản tí hon
 * THUMB px cắt vuông để vẽ lên bản đồ và vào ảnh chia sẻ.
 */
export const MAX = 5;
const FULL = 1280;
const THUMB = 160;

export interface Photo {
  id: number;
  /** URL ảnh bản vừa trên server */
  src: string;
  /** data URL ảnh tí hon, có sẵn trong danh sách nên vẽ được ngay */
  thumb: string;
  by: string;
}

/** Khoá 'MÃ_TỈNH:NĂM' → danh sách ảnh, cũ trước mới sau. */
export type Photos = Record<string, Photo[]>;

export const photoKey = (code: string, year: number) => `${code}:${year}`;

const toPhoto = (p: ServerPhoto): Photo => ({ id: p.id, src: photoUrl(p.id), thumb: p.thumb, by: p.by });

function group(list: ServerPhoto[]): Photos {
  const out: Photos = {};
  for (const p of list) (out[photoKey(p.province, p.year)] ??= []).push(toPhoto(p));
  return out;
}

async function shrink(file: File, max: number, quality: number) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return c.toDataURL('image/jpeg', quality);
}

/** Cắt vuông ở giữa rồi thu nhỏ, để ảnh tròn trên bản đồ không méo. */
async function square(file: File, size: number) {
  const bmp = await createImageBitmap(file);
  const s = Math.min(bmp.width, bmp.height);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  c.getContext('2d')!.drawImage(bmp, (bmp.width - s) / 2, (bmp.height - s) / 2, s, s, 0, 0, size, size);
  bmp.close();
  return c.toDataURL('image/jpeg', 0.82);
}

export function usePhotos(token: string, onExpired: () => void) {
  const [photos, setPhotos] = useState<Photos>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPhotos().then(list => setPhotos(group(list)), () => { /* không có ảnh thì bản đồ vẫn dùng được */ });
  }, []);

  const fail = useCallback((err: unknown) => {
    if (err instanceof ApiError && err.status === 401) {
      setError('Phiên đăng nhập đã hết. Đăng nhập lại nhé.');
      onExpired();
    } else setError(err instanceof Error ? err.message : 'Có lỗi, thử lại nhé.');
  }, [onExpired]);

  /** Thêm ảnh lần lượt từng cái; trả về số ảnh bị bỏ vì đã đủ MAX. */
  const add = useCallback(async (code: string, year: number, files: File[]) => {
    setError(null);
    const key = photoKey(code, year);
    const room = MAX - (photos[key]?.length ?? 0);
    const images = files.filter(f => f.type.startsWith('image/'));
    const take = images.slice(0, Math.max(0, room));
    for (const f of take) {
      try {
        const [image, thumb] = await Promise.all([shrink(f, FULL, 0.85), square(f, THUMB)]);
        const p = toPhoto(await postPhoto(token, code, year, image, thumb));
        setPhotos(all => ({ ...all, [key]: [...(all[key] ?? []), p] }));
      } catch (err) {
        if (err instanceof ApiError) { fail(err); break; }
        setError('Không đọc được một ảnh, bỏ qua ảnh đó.');
      }
    }
    return images.length - take.length;
  }, [photos, token, fail]);

  const remove = useCallback(async (code: string, year: number, id: number) => {
    setError(null);
    try {
      await deletePhoto(token, id);
      const key = photoKey(code, year);
      setPhotos(all => ({ ...all, [key]: (all[key] ?? []).filter(x => x.id !== id) }));
    } catch (err) { fail(err); }
  }, [token, fail]);

  return { photos, error, clearError: () => setError(null), add, remove };
}

/** Ảnh của một tỉnh trong năm đang xem; không lọc năm thì lấy năm gần nhất có ảnh. */
export function photosFor(photos: Photos, code: string, year: number | null): Photo[] {
  if (year) return photos[photoKey(code, year)] ?? [];
  let best: [number, Photo[]] | null = null;
  for (const [k, v] of Object.entries(photos)) {
    const [c, y] = k.split(':');
    if (c === code && v.length && (!best || +y > best[0])) best = [+y, v];
  }
  return best?.[1] ?? [];
}
