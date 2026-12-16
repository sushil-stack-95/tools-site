'use client';
import { useState, useEffect, useRef } from 'react';
import { download, readImage, canvasToBlob } from './ui';

function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return [
    parseInt(c.slice(0, 2), 16),
    parseInt(c.slice(2, 4), 16),
    parseInt(c.slice(4, 6), 16),
  ];
}

function rgbToHex(r, g, b) {
  const h = (v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

export default function RemoveBackground() {
  const [file, setFile] = useState(null);
  const [imgObj, setImgObj] = useState(null);
  const [targetHex, setTargetHex] = useState('#ffffff');
  const [tolerance, setTolerance] = useState(35);
  const [feather, setFeather] = useState(12);
  const canvasRef = useRef(null);

  async function pick(f) {
    setFile(f);
    if (!f) {
      setImgObj(null);
      return;
    }
    const img = await readImage(f);
    setImgObj(img);

    // Auto-detect background color from top-left pixel
    const tmp = document.createElement('canvas');
    tmp.width = 1;
    tmp.height = 1;
    const tctx = tmp.getContext('2d');
    tctx.drawImage(img, 0, 0, 1, 1, 0, 0, 1, 1);
    const [r, g, b] = tctx.getImageData(0, 0, 1, 1).data;
    setTargetHex(rgbToHex(r, g, b));
  }

  useEffect(() => {
    if (!imgObj || !canvasRef.current) return;
    const c = canvasRef.current;
    c.width = imgObj.width;
    c.height = imgObj.height;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(imgObj, 0, 0);

    const imgData = ctx.getImageData(0, 0, c.width, c.height);
    const d = imgData.data;
    const [tr, tg, tb] = hexToRgb(targetHex);
    const tol = tolerance * 2.55;
    const soft = Math.max(1, feather * 2.55);

    for (let i = 0; i < d.length; i += 4) {
      const dr = d[i] - tr;
      const dg = d[i + 1] - tg;
      const db = d[i + 2] - tb;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      if (dist <= tol) {
        d[i + 3] = 0;
      } else if (dist < tol + soft) {
        d[i + 3] = Math.round(((dist - tol) / soft) * d[i + 3]);
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }, [imgObj, targetHex, tolerance, feather]);

  const pickColorFromCanvas = (e) => {
    if (!imgObj || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * imgObj.width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * imgObj.height);
    const tmp = document.createElement('canvas');
    tmp.width = imgObj.width;
    tmp.height = imgObj.height;
    const tctx = tmp.getContext('2d');
    tctx.drawImage(imgObj, 0, 0);
    const [r, g, b] = tctx.getImageData(x, y, 1, 1).data;
    setTargetHex(rgbToHex(r, g, b));
  };

  async function savePng() {
    if (!canvasRef.current || !file) return;
    const blob = await canvasToBlob(canvasRef.current, 'image/png', 1);
    download(blob, 'transparent-' + file.name.replace(/\.[^.]+$/, '') + '.png');
  }

  return (
    <div className="tool">
      <label className="field">
        <span>Select Image (JPG / PNG / WebP)</span>
        <input type="file" accept="image/*" onChange={(e) => pick(e.target.files[0])} />
      </label>

      {imgObj && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr 1fr', gap: '12px', alignItems: 'end', marginBottom: '12px' }}>
            <label className="field" style={{ marginBottom: 0 }}>
              <span>BG Color</span>
              <input
                type="color"
                value={targetHex}
                onChange={(e) => setTargetHex(e.target.value)}
                style={{ width: '48px', height: '38px', padding: '2px' }}
              />
            </label>
            <label className="field" style={{ marginBottom: 0 }}>
              <span>Tolerance: {tolerance}%</span>
              <input type="range" min="1" max="80" value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} />
            </label>
            <label className="field" style={{ marginBottom: 0 }}>
              <span>Edge Smooth: {feather}%</span>
              <input type="range" min="0" max="40" value={feather} onChange={(e) => setFeather(Number(e.target.value))} />
            </label>
          </div>

          <p className="muted" style={{ fontSize: '12px', margin: '0 0 6px' }}>
            Tip: Click anywhere on the image to pick the exact background color to remove.
          </p>

          <div
            style={{
              padding: '10px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              marginBottom: '12px',
              backgroundImage: 'linear-gradient(45deg, #e5e7eb 25%, transparent 25%), linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e7eb 75%), linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)',
              backgroundSize: '16px 16px',
              backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
              textAlign: 'center',
            }}
          >
            <canvas
              ref={canvasRef}
              onClick={pickColorFromCanvas}
              style={{ maxWidth: '100%', maxHeight: '380px', height: 'auto', cursor: 'crosshair' }}
            />
          </div>

          <button type="button" className="btn" onClick={savePng}>
            Download Transparent PNG
          </button>
        </>
      )}
    </div>
  );
}
