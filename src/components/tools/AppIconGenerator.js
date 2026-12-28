'use client';
import { useState } from 'react';
import { download, readImage, canvasToBlob } from './ui';

const SIZES = [16, 32, 48, 192, 512];

export default function AppIconGenerator() {
  const [file, setFile] = useState(null);
  const [icons, setIcons] = useState([]);

  async function generate() {
    if (!file) return;
    const img = await readImage(file);
    const out = [];
    for (const s of SIZES) {
      const c = document.createElement('canvas');
      c.width = s;
      c.height = s;
      c.getContext('2d').drawImage(img, 0, 0, s, s);
      const blob = await canvasToBlob(c, 'image/png', 1);
      out.push({ size: s, url: URL.createObjectURL(blob), blob });
    }
    setIcons(out);
  }

  return (
    <div className="tool">
      <label className="field"><span>Upload Square Logo (PNG / JPG / SVG)</span><input type="file" accept="image/*" onChange={(e) => { setFile(e.target.files[0]); setIcons([]); }} /></label>
      <button type="button" className="btn" disabled={!file} onClick={generate}>Generate App & Favicon Icons</button>
      {icons.length > 0 && (
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '14px' }}>
          {icons.map((ic) => (
            <div key={ic.size} className="card" style={{ padding: '10px', textAlign: 'center' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ic.url} alt={`${ic.size}px`} style={{ width: '48px', height: '48px', objectFit: 'contain' }} />
              <div style={{ fontSize: '12px', margin: '4px 0' }}>{ic.size}×{ic.size}</div>
              <button type="button" className="tab-btn" style={{ fontSize: '11px', padding: '3px 8px' }} onClick={() => download(ic.blob, `icon-${ic.size}x${ic.size}.png`)}>
                Download
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
