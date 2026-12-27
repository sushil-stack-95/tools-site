'use client';
import { useState, useEffect, useRef } from 'react';
import { readImage } from './ui';

export default function DroneShow() {
  const [imgObj, setImgObj] = useState(null);
  const [density, setDensity] = useState(5); // pixel step: smaller = more drones
  const [droneSize, setDroneSize] = useState(2.2);
  const [scatterKey, setScatterKey] = useState(0);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  async function onPick(f) {
    if (!f) return;
    const img = await readImage(f);
    setImgObj(img);
    setScatterKey((k) => k + 1);
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 800;
      const h = canvas.clientHeight || 520;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const w = canvas.clientWidth || 800;
    const h = canvas.clientHeight || 520;
    const drones = [];

    if (imgObj) {
      // Fit image across the full sky canvas
      const scale = Math.min((w * 0.86) / imgObj.width, (h * 0.86) / imgObj.height);
      const dw = Math.max(10, Math.floor(imgObj.width * scale));
      const dh = Math.max(10, Math.floor(imgObj.height * scale));
      const offX = (w - dw) / 2;
      const offY = (h - dh) / 2;

      const tmp = document.createElement('canvas');
      tmp.width = dw;
      tmp.height = dh;
      const tctx = tmp.getContext('2d');
      tctx.drawImage(imgObj, 0, 0, dw, dh);
      const data = tctx.getImageData(0, 0, dw, dh).data;

      const step = Math.max(3, density);
      for (let y = 0; y < dh; y += step) {
        for (let x = 0; x < dw; x += step) {
          const idx = (y * dw + x) * 4;
          const a = data[idx + 3];
          if (a < 40) continue;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          if (r + g + b < 24) continue; // skip pure black background
          drones.push({
            tx: offX + x,
            ty: offY + y,
            x: Math.random() * w,
            y: Math.random() * h,
            vx: 0,
            vy: 0,
            color: `rgb(${r},${g},${b})`,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    } else {
      // Default sky-show welcome formation
      for (let i = 0; i < 650; i++) {
        const ang = (i / 650) * Math.PI * 2 * 3;
        const rad = 40 + (i / 650) * Math.min(w, h) * 0.36;
        drones.push({
          tx: w / 2 + Math.cos(ang) * rad,
          ty: h / 2 + Math.sin(ang) * rad * 0.65,
          x: Math.random() * w,
          y: Math.random() * h,
          vx: 0,
          vy: 0,
          color: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#f472b6' : '#facc15',
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    let t = 0;
    const draw = () => {
      t += 0.04;
      const cw = canvas.clientWidth || 800;
      const ch = canvas.clientHeight || 520;

      // Night sky gradient
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#030612';
      ctx.fillRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = 'lighter';

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const active = pointerRef.current.active;

      for (let i = 0; i < drones.length; i++) {
        const d = drones[i];
        const hoverX = Math.sin(t + d.phase) * 0.8;
        const hoverY = Math.cos(t + d.phase) * 0.8;

        d.vx += (d.tx + hoverX - d.x) * 0.06;
        d.vy += (d.ty + hoverY - d.y) * 0.06;

        if (active) {
          const dx = d.x - px;
          const dy = d.y - py;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 6400 && dist2 > 1) {
            const force = (80 - Math.sqrt(dist2)) * 0.25;
            d.vx += (dx / Math.sqrt(dist2)) * force;
            d.vy += (dy / Math.sqrt(dist2)) * force;
          }
        }

        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        ctx.fillStyle = d.color;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(d.x, d.y, droneSize, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [imgObj, density, droneSize, scatterKey]);

  const downloadPng = () => {
    const c = canvasRef.current;
    if (!c) return;
    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'drone-show-image.png';
      a.click();
    }, 'image/png');
  };

  return (
    <div className="tool" style={{ maxWidth: '100%' }}>
      <label className="field">
        <span>Upload Any Image (Logo, Portrait, Photo)</span>
        <input type="file" accept="image/*" onChange={(e) => onPick(e.target.files[0])} />
      </label>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '12px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
          <span>Detail:</span>
          <input type="range" min="3" max="10" value={density} onChange={(e) => setDensity(Number(e.target.value))} style={{ width: '90px' }} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px' }}>
          <span>Drone Size: {droneSize}px</span>
          <input type="range" min="1" max="4" step="0.2" value={droneSize} onChange={(e) => setDroneSize(Number(e.target.value))} style={{ width: '90px' }} />
        </label>
        <button type="button" className="tab-btn" onClick={() => setScatterKey((k) => k + 1)}>
          ✨ Re-Form Sky Show
        </button>
        <button type="button" className="tab-btn" onClick={() => canvasRef.current?.requestFullscreen?.()}>
          ⛶ Fullscreen
        </button>
        <button type="button" className="btn" onClick={downloadPng}>
          📸 Save PNG
        </button>
      </div>

      <canvas
        ref={canvasRef}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          pointerRef.current = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
        }}
        onMouseLeave={() => { pointerRef.current.active = false; }}
        style={{ width: '100%', height: '520px', borderRadius: '12px', display: 'block', cursor: 'crosshair' }}
      />
    </div>
  );
}
