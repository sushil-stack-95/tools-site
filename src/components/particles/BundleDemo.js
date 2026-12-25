'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const PRESET_META = {
  earth: { name: 'Particle Earth 3D', bg: '#050814', colors: ['#38bdf8', '#34d399', '#60a5fa'] },
  saturn: { name: 'Saturn Ringed Planet', bg: '#0b0a10', colors: ['#fbbf24', '#f59e0b', '#fde68a'] },
  galaxy: { name: 'Spiral Milky Way', bg: '#05030a', colors: ['#a78bfa', '#60a5fa', '#ffffff'] },
  torus: { name: '3D Torus Knot', bg: '#070b14', colors: ['#f43f5e', '#fb7185', '#38bdf8'] },
  dna: { name: '3D DNA Double Helix', bg: '#040d12', colors: ['#2dd4bf', '#38bdf8', '#a78bfa'] },
  fireflies: { name: 'Neon Fireflies', bg: '#060908', colors: ['#a3e635', '#4ade80', '#facc15'] },
  blackhole: { name: 'Black Hole Disk', bg: '#030305', colors: ['#f97316', '#facc15', '#ef4444'] },
  lorenz: { name: 'Lorenz Attractor', bg: '#05060f', colors: ['#38bdf8', '#818cf8', '#e879f9'] },
  wave: { name: '3D Ocean Wave', bg: '#030b16', colors: ['#06b6d4', '#3b82f6', '#bae6fd'] },
  heart: { name: '3D Neon Heart', bg: '#0f040a', colors: ['#f43f5e', '#ec4899', '#fda4af'] },
  cube: { name: '3D Matrix Cube', bg: '#020a05', colors: ['#22c55e', '#4ade80', '#86efac'] },
  vortex: { name: 'Cyberpunk Vortex', bg: '#090314', colors: ['#c084fc', '#22d3ee', '#f472b6'] },
};

function generatePts(presetId, count) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    let x = 0, y = 0, z = 0;
    if (presetId === 'earth') {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 135;
      x = r * Math.sin(phi) * Math.cos(theta);
      y = r * Math.cos(phi);
      z = r * Math.sin(phi) * Math.sin(theta);
    } else if (presetId === 'saturn') {
      if (i < count * 0.45) {
        const phi = Math.acos(1 - 2 * Math.random());
        const theta = Math.random() * Math.PI * 2;
        const r = 75;
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * 0.85 * Math.cos(phi);
        z = r * Math.sin(phi) * Math.sin(theta);
      } else {
        const ang = Math.random() * Math.PI * 2;
        const r = 105 + Math.random() * 80;
        x = r * Math.cos(ang);
        y = (Math.random() - 0.5) * 6;
        z = r * Math.sin(ang);
      }
    } else if (presetId === 'galaxy') {
      const arm = i % 3;
      const t = (i / count) * 4.5;
      const ang = t * 2.2 + (arm * Math.PI * 2) / 3;
      const r = 12 + t * 38 + (Math.random() - 0.5) * 18;
      x = r * Math.cos(ang);
      y = (Math.random() - 0.5) * (24 / (1 + t * 0.4));
      z = r * Math.sin(ang);
    } else if (presetId === 'torus') {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      const R = 105, r = 42;
      x = (R + r * Math.cos(v)) * Math.cos(u);
      y = (R + r * Math.cos(v)) * Math.sin(u);
      z = r * Math.sin(v);
    } else if (presetId === 'dna') {
      const t = (i / count) * Math.PI * 6 - Math.PI * 3;
      const strand = i % 2 === 0 ? 1 : -1;
      x = Math.cos(t) * 65 * strand;
      y = t * 26;
      z = Math.sin(t) * 65 * strand;
    } else if (presetId === 'blackhole') {
      const ang = Math.random() * Math.PI * 2;
      const r = 45 + Math.pow(Math.random(), 1.6) * 145;
      x = r * Math.cos(ang);
      y = (Math.random() - 0.5) * (18 / (1 + (r - 45) * 0.04));
      z = r * Math.sin(ang);
    } else if (presetId === 'lorenz') {
      const t = (i / count) * 28;
      x = Math.sin(t * 1.1) * 95 + Math.cos(t * 2.3) * 35;
      y = Math.cos(t * 0.9) * 85;
      z = Math.sin(t * 1.7) * 75;
    } else if (presetId === 'wave') {
      const side = Math.ceil(Math.sqrt(count));
      const gx = (i % side) - side / 2;
      const gz = Math.floor(i / side) - side / 2;
      x = gx * 12;
      z = gz * 12;
      y = Math.sin(gx * 0.35) * 26 + Math.cos(gz * 0.35) * 22;
    } else if (presetId === 'heart') {
      const t = (i / count) * Math.PI * 2;
      const layer = (Math.random() - 0.5) * 36;
      x = 9 * 16 * Math.pow(Math.sin(t), 3) * 0.85;
      y = -9 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.85;
      z = layer;
    } else if (presetId === 'cube') {
      x = (Math.random() - 0.5) * 180;
      y = (Math.random() - 0.5) * 180;
      z = (Math.random() - 0.5) * 180;
    } else if (presetId === 'vortex') {
      const t = i / count;
      const ang = t * Math.PI * 16;
      const r = 25 + t * 130;
      x = r * Math.cos(ang);
      z = r * Math.sin(ang);
      y = (t - 0.5) * 220;
    } else {
      x = (Math.random() - 0.5) * 320;
      y = (Math.random() - 0.5) * 220;
      z = (Math.random() - 0.5) * 220;
    }
    pts.push({ x, y, z, size: 1.3 + Math.random() * 1.8, colorIdx: i % 3 });
  }
  return pts;
}

export default function BundleDemo({ lang, bundle }) {
  const [presetId, setPresetId] = useState(bundle.presets[0] || 'earth');
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  // Deter right-click, DevTools shortcuts, and copy on demo page
  useEffect(() => {
    const onContext = (e) => e.preventDefault();
    const onCopy = (e) => e.preventDefault();
    const onKey = (e) => {
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && ['I', 'J', 'C', 'i', 'j', 'c'].includes(e.key)) ||
        (e.ctrlKey && ['u', 'U', 'c', 'C', 's', 'S'].includes(e.key))
      ) {
        e.preventDefault();
      }
    };
    document.addEventListener('contextmenu', onContext);
    document.addEventListener('copy', onCopy);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('copy', onCopy);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const meta = PRESET_META[presetId] || PRESET_META.earth;
    const pts = generatePts(presetId, 900);
    let animId = 0;
    let angleY = 0;
    let angleX = 0.25;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 380;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 380;
      ctx.fillStyle = meta.bg;
      ctx.fillRect(0, 0, w, h);

      angleY += 0.008 + (pointerRef.current.active ? pointerRef.current.x * 0.0001 : 0);
      const targetX = pointerRef.current.active ? pointerRef.current.y * 0.002 : 0.25;
      angleX += (targetX - angleX) * 0.05;

      const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
      const fov = 340;
      const cx = w / 2, cy = h / 2;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const scale = fov / (fov + z2 + 120);
        if (scale <= 0) continue;
        ctx.fillStyle = meta.colors[p.colorIdx];
        ctx.globalAlpha = Math.max(0.2, Math.min(1, scale * 0.95));
        ctx.beginPath();
        ctx.arc(x1 * scale + cx, y2 * scale + cy, p.size * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [presetId]);

  return (
    <div style={{ userSelect: 'none' }}>
      <p className="muted">
        <Link href={`/${lang}/particles`}>← {lang === 'hi' ? 'सभी बंडल्स' : 'Back to 3D Studio'}</Link>
      </p>
      <h1>{bundle.name} — Live Demo</h1>
      <p className="muted">{bundle.desc}</p>

      <div className="tool" style={{ maxWidth: '100%' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {bundle.presets.map((pid) => (
            <button
              key={pid}
              type="button"
              className={`tab-btn ${presetId === pid ? 'active' : ''}`}
              onClick={() => setPresetId(pid)}
            >
              {PRESET_META[pid]?.name || pid}
            </button>
          ))}
        </div>

        <canvas
          ref={canvasRef}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            pointerRef.current = { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2, active: true };
          }}
          onMouseLeave={() => { pointerRef.current.active = false; }}
          style={{ width: '100%', height: '380px', borderRadius: '12px', display: 'block', cursor: 'grab' }}
        />
      </div>

      <div className="tool" style={{ maxWidth: '100%' }}>
        <h3>{lang === 'hi' ? 'इस बंडल में क्या शामिल है' : "What's Included"}</h3>
        <ul>
          {bundle.features.map((f, i) => (
            <li key={i} style={{ marginBottom: '6px' }}>{f}</li>
          ))}
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '14px' }}>
          <strong style={{ fontSize: '22px' }}>₹{bundle.price} ({bundle.usd})</strong>
          <Link href={`/${lang}/contact`} className="btn">
            {lang === 'hi' ? `अभी खरीदें (₹${bundle.price}) →` : `Purchase Bundle (₹${bundle.price}) →`}
          </Link>
        </div>
      </div>
    </div>
  );
}
