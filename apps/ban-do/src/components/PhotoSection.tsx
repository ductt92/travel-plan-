import { useRef, useState } from 'react';
import { MAX, photoKey, type Photo, type Photos } from '@/lib/use-photos';
import type { Trip } from '@/lib/types';

/**
 * Khối "Ảnh" trong bảng tỉnh: chọn năm, tối đa MAX ảnh mỗi năm.
 * Ai cũng xem được; chỉ người đã đăng nhập mới thấy nút thêm và nút xoá.
 */
export default function PhotoSection({
  code, trips, year: filterYear, photos, canEdit, error, onAdd, onRemove,
}: {
  code: string;
  trips: Trip[];
  year: number | null;
  photos: Photos;
  canEdit: boolean;
  error: string | null;
  onAdd: (year: number, files: File[]) => Promise<number>;
  onRemove: (year: number, id: number) => void;
}) {
  const thisYear = new Date().getFullYear();
  const tripYears = trips.map(t => (t.from ? +t.from.slice(0, 4) : 0)).filter(Boolean);
  const photoYears = Object.keys(photos)
    .filter(k => k.startsWith(`${code}:`) && photos[k].length)
    .map(k => +k.split(':')[1]);
  // xem thôi thì chỉ hiện năm có ảnh; đăng nhập thì thêm cả năm có chuyến và năm nay để còn up
  const years = [...new Set(canEdit ? [...tripYears, ...photoYears, filterYear ?? thisYear] : photoYears)].sort((a, b) => b - a);

  const [picked, setYear] = useState<number | null>(filterYear);
  // ảnh nạp xong sau khi mở bảng, hay năm vừa chọn hết ảnh: rơi về năm đầu danh sách
  const year = picked !== null && years.includes(picked) ? picked : years[0];
  const [view, setView] = useState<Photo | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const list = photos[photoKey(code, year)] ?? [];
  const left = MAX - list.length;

  const pick = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    const dropped = await onAdd(year, [...files]);
    setBusy(false);
    setNote(dropped ? `Chỉ giữ ${MAX} ảnh mỗi năm, bỏ bớt ${dropped} ảnh.` : '');
    if (input.current) input.current.value = '';
  };

  // chưa đăng nhập mà tỉnh này chưa có ảnh nào thì khỏi hiện khối ảnh
  if (!canEdit && !photoYears.length) return null;

  return (
    <section className="ph">
      <div className="sec-head">
        <h4>Ảnh · {list.length}/{MAX}</h4>
        <div className="ph-years">
          {years.map(y => (
            <button key={y} className={y === year ? 'on' : ''} onClick={() => { setYear(y); setNote(''); }}>{y}</button>
          ))}
        </div>
      </div>

      <div className="ph-grid">
        {list.map(p => (
          <figure key={p.id} className="ph-cell">
            <button className="ph-img" onClick={() => setView(p)} aria-label="Xem ảnh lớn">
              <img src={p.thumb} alt="" />
            </button>
            {canEdit && <button className="ph-del" aria-label="Xoá ảnh" onClick={() => onRemove(year, p.id)}>✕</button>}
          </figure>
        ))}
        {canEdit && left > 0 && (
          <button className="ph-add" disabled={busy} onClick={() => input.current?.click()}>
            <span>{busy ? '…' : '+'}</span>
            <small>{busy ? 'Đang tải lên' : `Thêm (còn ${left})`}</small>
          </button>
        )}
      </div>
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={e => pick(e.target.files)} />
      {(error || note) && <p className={`ph-note${error ? ' err' : ''}`}>{error || note}</p>}

      {view && (
        <div className="ph-view" onClick={() => setView(null)} role="dialog" aria-label="Ảnh lớn">
          <img src={view.src} alt="" />
        </div>
      )}
    </section>
  );
}
