'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { PARTICLE_BUNDLES } from '@/lib/particleBundles';

const PRESETS = [
  { id: 'earth', name: 'Particle Earth 3D', bg: '#050814', colors: ['#38bdf8', '#34d399', '#60a5fa'] },
  { id: 'saturn', name: 'Saturn Ringed Planet', bg: '#0b0a10', colors: ['#fbbf24', '#f59e0b', '#fde68a'] },
  { id: 'galaxy', name: 'Spiral Milky Way', bg: '#05030a', colors: ['#a78bfa', '#60a5fa', '#ffffff'] },
  { id: 'torus', name: '3D Torus Knot', bg: '#070b14', colors: ['#f43f5e', '#fb7185', '#38bdf8'] },
  { id: 'dna', name: '3D DNA Double Helix', bg: '#040d12', colors: ['#2dd4bf', '#38bdf8', '#a78bfa'] },
  { id: 'fireflies', name: 'Neon Fireflies', bg: '#060908', colors: ['#a3e635', '#4ade80', '#facc15'] },
  { id: 'blackhole', name: 'Black Hole Disk', bg: '#030305', colors: ['#f97316', '#facc15', '#ef4444'] },
  { id: 'lorenz', name: 'Lorenz Attractor', bg: '#05060f', colors: ['#38bdf8', '#818cf8', '#e879f9'] },
  { id: 'wave', name: '3D Ocean Wave', bg: '#030b16', colors: ['#06b6d4', '#3b82f6', '#bae6fd'] },
  { id: 'heart', name: '3D Neon Heart', bg: '#0f040a', colors: ['#f43f5e', '#ec4899', '#fda4af'] },
  { id: 'cube', name: '3D Matrix Cube', bg: '#020a05', colors: ['#22c55e', '#4ade80', '#86efac'] },
  { id: 'vortex', name: 'Cyberpunk Vortex', bg: '#090314', colors: ['#c084fc', '#22d3ee', '#f472b6'] },
];

const TIERS = [
  { id: 'mini', name: 'Mini Starter Pack', price: 299, usd: '$5', desc: 'Top 5 Presets + Vanilla JS source code' },
  { id: 'pro', name: 'Pro Developer Pack', price: 999, usd: '$19', desc: '20 Presets + React / Next.js wrappers + 4K Wallpapers' },
  { id: 'mega', name: 'Mega Bundle (All 50+)', price: 1999, usd: '$39', desc: 'All 50+ 3D Designs + Windows Lively Wallpaper + 100+ 4K PNGs' },
  { id: 'agency', name: 'Commercial Agency', price: 4999, usd: '$89', desc: 'Full commercial & white-label client rights + lifetime updates' },
];

function generateParticles(presetId, count) {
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

export default function ParticleStudio({ lang }) {
  const [presetId, setPresetId] = useState('earth');
  const [speed, setSpeed] = useState(1);
  const [count, setCount] = useState(900);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    const pts = generateParticles(presetId, count);
    let angleY = 0;
    let angleX = 0.25;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 420;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = () => {
      const w = canvas.clientWidth || 720;
      const h = canvas.clientHeight || 480;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = preset.bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle ambient radial glow
      const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.55);
      bgGrad.addColorStop(0, `${preset.colors[0]}18`);
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'lighter';

      angleY += 0.008 * speed + (pointerRef.current.active ? pointerRef.current.x * 0.0001 : 0);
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
        const sx = x1 * scale + cx;
        const sy = y2 * scale + cy;
        const r = Math.max(0.8, p.size * scale);

        ctx.fillStyle = preset.colors[p.colorIdx];
        ctx.globalAlpha = Math.max(0.15, Math.min(0.95, scale * 0.85));
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();

        // Soft outer glow on closer particles
        if (scale > 0.75) {
          ctx.globalAlpha = 0.14;
          ctx.beginPath();
          ctx.arc(sx, sy, r * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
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
  }, [presetId, speed, count, preset]);

  const downloadWallpaper = () => {
    const c = canvasRef.current;
    if (!c) return;
    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `tooldesk-${presetId}-wallpaper.png`;
      a.click();
    }, 'image/png');
  };

  return (
    <>
      <section className="hero">
        <span className="hero-badge">
          {lang === 'hi' ? '50+ इंटरैक्टिव 3D पार्टिकल डिज़ाइन' : '50+ Interactive 3D Particle Designs'}
        </span>
        <h1>{lang === 'hi' ? '3D पार्टिकल स्टूडियो और लाइव वॉलपेपर' : '3D Particle Studio & Live Wallpapers'}</h1>
        <p className="hero-subtitle">
          {lang === 'hi'
            ? 'माउस या टच से 3D मॉडल घुमाएं, स्पीड बदलें और तुरंत 4K PNG वॉलपेपर डाउनलोड करें।'
            : 'Interact with live 3D particle topologies, customize speed & density, and export crisp PNG wallpapers.'}
        </p>
      </section>

      <div className="tool" style={{ maxWidth: '100%' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`tab-btn ${presetId === p.id ? 'active' : ''}`}
              onClick={() => setPresetId(p.id)}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '12px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
            <span>Speed: {speed}x</span>
            <input type="range" min="0.2" max="3" step="0.2" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} style={{ width: '110px' }} />
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
            <span>Particles: {count}</span>
            <input type="range" min="300" max="1800" step="150" value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ width: '120px' }} />
          </label>
          <button type="button" className="btn" onClick={downloadWallpaper}>
            📸 Download PNG Wallpaper
          </button>
          <button
            type="button"
            className="tab-btn"
            onClick={() => canvasRef.current?.requestFullscreen?.()}
          >
            ⛶ Fullscreen
          </button>
        </div>

        <canvas
          ref={canvasRef}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            pointerRef.current = { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2, active: true };
          }}
          onMouseLeave={() => { pointerRef.current.active = false; }}
          style={{ width: '100%', height: '420px', borderRadius: '12px', display: 'block', cursor: 'grab' }}
        />
      </div>

      <section style={{ marginTop: '32px' }}>
        <h2>{lang === 'hi' ? 'कोड और वॉलपेपर बंडल पैकेज' : 'Source Code & Wallpaper Bundles'}</h2>
        <div className="grid">
          {PARTICLE_BUNDLES.map((t) => (
            <div key={t.id} className="card tool-card" style={{ justifyContent: 'space-between' }}>
              <div>
                <div className="card-top" style={{ marginBottom: '8px' }}>
                  <span className="card-icon" aria-hidden="true">✨</span>
                  <span className="card-cat" style={{ fontWeight: 700, color: 'var(--brand)' }}>₹{t.price} ({t.usd})</span>
                </div>
                <strong className="card-title" style={{ display: 'block', marginBottom: '6px' }}>{t.name}</strong>
                <p className="card-desc">{t.desc}</p>
              </div>
              <Link
                href={`/${lang}/particles/${t.id}`}
                className="btn"
                style={{ marginTop: '12px', textAlign: 'center', display: 'block' }}
              >
                {lang === 'hi' ? `डेमो देखें & खरीदें (₹${t.price}) →` : `View Demo & Buy (₹${t.price}) →`}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
