'use client';
import { useState } from 'react';
import { download, readImage, canvasToBlob } from './ui';

export default function PassportPhotoSheet() {
  const [file, setFile] = useState(null);
  const [count, setCount] = useState(8);

  async function generate() {
    if (!file) return;
    const img = await readImage(file);
    // 4x6 inch @ 300 DPI = 1200x1800 (landscape 1800x1200)
    const c = document.createElement('canvas');
    c.width = 1800;
    c.height = 1200;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);

    const cols = count === 8 ? 4 : 6;
    const rows = count === 8 ? 2 : 2;
    const pw = 360;
    const ph = 460;
    const gapX = Math.floor((c.width - cols * pw) / (cols + 1));
    const gapY = Math.floor((c.height - rows * ph) / (rows + 1));

    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const x = gapX + col * (pw + gapX);
        const y = gapY + r * (ph + gapY);
        ctx.drawImage(img, x, y, pw, ph);
        ctx.strokeStyle = '#d1d5db';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, pw, ph);
      }
    }
    const blob = await canvasToBlob(c, 'image/jpeg', 0.95);
    download(blob, `passport-sheet-${count}.jpg`);
  }

  return (
    <div className="tool">
      <label className="field">
        <span>Select Passport Photo</span>
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
      </label>
      <label className="field">
        <span>Photos on 4×6 Printable Sheet</span>
        <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
          <option value={8}>8 Photos (4 × 2)</option>
          <option value={12}>12 Photos (6 × 2)</option>
        </select>
      </label>
      <button type="button" className="btn" disabled={!file} onClick={generate}>
        Download Printable 4×6 Sheet (JPG)
      </button>
    </div>
  );
}
