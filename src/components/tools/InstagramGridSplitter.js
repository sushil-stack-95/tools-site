'use client';
import { useState } from 'react';
import { download, readImage, canvasToBlob } from './ui';

export default function InstagramGridSplitter() {
  const [file, setFile] = useState(null);
  const [cols, setCols] = useState(3);
  const [rows, setRows] = useState(1);
  const [tiles, setTiles] = useState([]);

  async function split() {
    if (!file) return;
    const img = await readImage(file);
    const tw = Math.floor(img.width / cols);
    const th = Math.floor(img.height / rows);
    const out = [];
    let idx = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const canvas = document.createElement('canvas');
        canvas.width = tw;
        canvas.height = th;
        canvas.getContext('2d').drawImage(img, c * tw, r * th, tw, th, 0, 0, tw, th);
        const blob = await canvasToBlob(canvas, 'image/png', 1);
        out.push({ id: idx++, url: URL.createObjectURL(blob), blob });
      }
    }
    setTiles(out);
  }

  return (
    <div className="tool">
      <label className="field"><span>Select Image</span><input type="file" accept="image/*" onChange={(e) => { setFile(e.target.files[0]); setTiles([]); }} /></label>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <label className="field"><span>Columns</span><input type="number" min="1" max="5" value={cols} onChange={(e) => setCols(Number(e.target.value))} /></label>
        <label className="field"><span>Rows</span><input type="number" min="1" max="5" value={rows} onChange={(e) => setRows(Number(e.target.value))} /></label>
      </div>
      <button type="button" className="btn" disabled={!file} onClick={split}>Split into {cols * rows} Tiles</button>
      {tiles.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: '8px', marginTop: '12px' }}>
          {tiles.map((t) => (
            <div key={t.id} style={{ textAlign: 'center' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.url} alt={`Tile ${t.id}`} style={{ width: '100%', borderRadius: '6px', border: '1px solid var(--border)' }} />
              <button type="button" className="tab-btn" style={{ marginTop: '4px', fontSize: '12px' }} onClick={() => download(t.blob, `tile-${t.id}.png`)}>
                #{t.id}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
