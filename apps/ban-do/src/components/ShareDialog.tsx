import { useEffect, useState } from 'react';
import { Button, Modal } from 'react-liquis-glass';
import { mapData, provinces } from '@/lib/map-data';
import type { Level } from '@/lib/types';
import type { Photo } from '@/lib/use-photos';

/**
 * Ảnh tổng quan để đăng Facebook: bản đồ tô màu + ảnh tròn từng tỉnh + vài con số.
 * Vẽ bằng canvas ngay trên máy, khổ 1080×1350 (4:5, khổ dọc Facebook hiện to nhất).
 * Facebook không cho web gắn sẵn ảnh vào bài đăng, nên: điện thoại dùng bảng chia sẻ
 * của máy (chọn Facebook là ảnh đi theo), máy tính thì tải ảnh về rồi mở Facebook.
 */
const W = 1080;
const H = 1350;
// màu cố định theo bản sáng: ảnh đăng lên phải giống nhau dù máy đang để giao diện tối
const C = {
  bg: '#FBF6EE', card: '#FFFCF7', ink: '#1C1A17', muted: '#655E54', faint: '#9A9186',
  blank: '#E9DFCE', v1: '#3F9A6C', v2: '#2C8158', v3: '#1D6343', wish: '#E3A985', accent: '#C2335B',
};

interface Props {
  open: boolean;
  year: number | null;
  visited: number;
  trips: number;
  levelOf: (code: string) => Level;
  photosOf: (code: string) => Photo[];
  onClose: () => void;
}

const load = (src: string) => new Promise<HTMLImageElement>((ok, fail) => {
  const i = new Image();
  i.onload = () => ok(i);
  i.onerror = fail;
  i.src = src;
});

async function draw({ year, visited, trips, levelOf, photosOf }: Omit<Props, 'open' | 'onClose'>) {
  await document.fonts.ready;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;

  // nền kem có quầng màu nhẹ như trang web
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  for (const [x, y, r, col] of [[120, 160, 520, '#FFD9B855'], [980, 1250, 560, '#CBE7DA66'], [900, 120, 380, '#F6C9D255']] as const) {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, col); rg.addColorStop(1, '#FBF6EE00');
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
  }

  // ---- bản đồ bên phải
  const mh = H - 110;
  const k = mh / mapData.H;
  const mx = W - mapData.W * k - 30;
  const my = 55;
  g.save();
  g.translate(mx, my); g.scale(k, k);
  g.lineJoin = 'round';
  for (const p of provinces) {
    const lv = levelOf(p.code);
    g.fillStyle = lv === 3 ? C.v3 : lv === 2 ? C.v2 : lv === 1 ? C.v1 : lv === 'wish' ? C.wish : C.blank;
    const path = new Path2D(p.d);
    g.fill(path);
    g.strokeStyle = C.card; g.lineWidth = 1.1 / k * 1.4; g.stroke(path);
  }
  g.restore();

  // ảnh tròn trên từng tỉnh
  const withPhotos = provinces.filter(p => photosOf(p.code).length);
  const R = 30;
  for (const p of withPhotos) {
    const list = photosOf(p.code);
    const x = mx + p.lx * k;
    const y = my + (p.ly - 22) * k;
    g.save();
    g.shadowColor = 'rgba(28,26,23,.28)'; g.shadowBlur = 14; g.shadowOffsetY = 4;
    g.fillStyle = '#fff';
    g.beginPath(); g.moveTo(x - 9, y + R - 2); g.lineTo(x, y + R + 12); g.lineTo(x + 9, y + R - 2); g.fill();
    g.beginPath(); g.arc(x, y, R + 4, 0, Math.PI * 2); g.fill();
    g.restore();
    const img = await load(list[0].thumb);
    g.save();
    g.beginPath(); g.arc(x, y, R, 0, Math.PI * 2); g.clip();
    g.drawImage(img, x - R, y - R, R * 2, R * 2);
    g.restore();
    if (list.length > 1) {
      g.fillStyle = C.accent;
      g.beginPath(); g.arc(x + R - 2, y - R + 4, 13, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.font = '700 15px "Be Vietnam Pro", sans-serif';
      g.textAlign = 'center'; g.fillText(String(list.length), x + R - 2, y - R + 9);
      g.textAlign = 'left';
    }
  }

  // ---- chữ bên trái
  const L = 70;
  g.fillStyle = C.accent; g.font = '600 26px "Be Vietnam Pro", sans-serif';
  g.fillText(year ? `NĂM ${year}` : 'TỪ TRƯỚC TỚI NAY', L, 130);
  g.fillStyle = C.ink; g.font = 'italic 600 84px Lora, Georgia, serif';
  g.fillText('Đức', L, 235);
  g.fillStyle = C.accent; g.font = 'italic 400 60px Lora, Georgia, serif';
  g.fillText('&', L, 310);
  g.fillStyle = C.ink; g.font = 'italic 600 84px Lora, Georgia, serif';
  g.fillText('Ngọc', L + 56, 310);
  g.fillStyle = C.muted; g.font = '400 25px "Be Vietnam Pro", sans-serif';
  g.fillText('đã đi qua', L, 370);

  const stat = (n: string, label: string, y: number) => {
    g.fillStyle = C.v3; g.font = '700 96px Lora, Georgia, serif';
    g.fillText(n, L, y);
    const w = g.measureText(n).width;
    g.fillStyle = C.muted; g.font = '500 26px "Be Vietnam Pro", sans-serif';
    g.fillText(label, L + w + 14, y - 8);
  };
  stat(String(visited), `/ ${provinces.length} tỉnh`, 490);
  stat(String(trips), 'chuyến đi', 610);

  // dải ảnh: lấy ảnh đầu của tối đa 4 tỉnh, lật nghiêng kiểu ảnh polaroid
  const strip = withPhotos.slice(0, 4);
  for (let i = 0; i < strip.length; i++) {
    const p = strip[i];
    const img = await load(photosOf(p.code)[0].thumb);
    const x = L + (i % 2) * 190;
    const y = 680 + Math.floor(i / 2) * 250;
    g.save();
    g.translate(x + 85, y + 110); g.rotate((i % 2 ? 1 : -1) * 0.05);
    g.shadowColor = 'rgba(28,26,23,.2)'; g.shadowBlur = 18; g.shadowOffsetY = 6;
    g.fillStyle = '#fff'; g.fillRect(-85, -110, 170, 220);
    g.shadowColor = 'transparent';
    g.drawImage(img, -75, -100, 150, 150);
    g.fillStyle = C.ink; g.font = '500 19px "Be Vietnam Pro", sans-serif'; g.textAlign = 'center';
    g.fillText(p.name.length > 14 ? `${p.name.slice(0, 13)}…` : p.name, 0, 85);
    g.restore();
  }

  g.fillStyle = C.faint; g.font = '400 20px "Be Vietnam Pro", sans-serif'; g.textAlign = 'left';
  g.fillText('Câu chuyện của chúng mình, kể bằng 34 tỉnh thành 🌷', L, H - 50);

  return new Promise<Blob>(ok => c.toBlob(b => ok(b!), 'image/png'));
}

export default function ShareDialog(props: Props) {
  const { open, year, onClose } = props;
  const [blob, setBlob] = useState<Blob | null>(null);
  const [url, setUrl] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    let gone = false;
    setBlob(null); setMsg('');
    draw(props).then(b => {
      if (gone) return;
      setBlob(b);
      setUrl(URL.createObjectURL(b));
    });
    return () => { gone = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const name = `da-di-qua-${year ?? 'tat-ca'}.png`;
  const text = year ? `Năm ${year} chúng mình đã đi qua ${props.visited} tỉnh 💗` : `Chúng mình đã đi qua ${props.visited}/34 tỉnh 💗`;

  const download = () => {
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
  };

  const share = async () => {
    if (!blob) return;
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file], text }); } catch { /* người dùng bấm huỷ */ }
      return;
    }
    // máy tính: tải ảnh về, mở Facebook ở tab mới để dán / đính kèm ảnh vừa tải
    download();
    window.open('https://www.facebook.com/', '_blank', 'noopener');
    setMsg('Đã tải ảnh về máy. Trong Facebook bấm “Ảnh/video” rồi chọn ảnh vừa tải.');
  };

  return (
    <Modal open={open} onClose={onClose} title="Chia sẻ tổng quan" footer={null} width={520} className="bd-modal bd-share">
      <div className="dlg">
        <div className="dlg-body share-body">
          {blob ? <img className="share-img" src={url} alt="Ảnh tổng quan bản đồ" /> : <div className="share-img wait">Đang vẽ ảnh…</div>}
          <p className="meta">{text}</p>
          {msg && <p className="ph-note">{msg}</p>}
        </div>
        <div className="dlg-acts">
          <Button variant="filled" color="primary" disabled={!blob} onClick={share}>Chia sẻ lên Facebook</Button>
          <Button disabled={!blob} onClick={download}>Tải ảnh</Button>
        </div>
      </div>
    </Modal>
  );
}
