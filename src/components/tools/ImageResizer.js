'use client';
import { useState } from 'react';
import { Field, download, readImage, canvasToBlob } from './ui';

const RATIOS = [
  { key: 'original', label: 'Original', ratio: null },
  { key: 'custom', label: 'Free / Custom (px)', ratio: null },
  { key: '1:1', label: '1:1 (Square)', ratio: 1 },
  { key: '16:9', label: '16:9 (Widescreen)', ratio: 16 / 9 },
  { key: '4:3', label: '4:3 (Standard)', ratio: 4 / 3 },
  { key: '3:2', label: '3:2 (Photo)', ratio: 3 / 2 },
  { key: '9:16', label: '9:16 (Portrait)', ratio: 9 / 16 },
];

export default function ImageResizer({ dict }) {
  const [file, setFile] = useState(null);
  const [orig, setOrig] = useState(null);
  const [w, setW] = useState(0);
  const [h, setH] = useState(0);
  const [pct, setPct] = useState(100);
  const [ratioKey, setRatioKey] = useState('original');
  const d = dict.imageResizer || {};

  const activeRatio = () => {
    if (ratioKey === 'custom') return null;
    if (ratioKey === 'original') return orig ? orig.w / orig.h : null;
    return RATIOS.find((r) => r.key === ratioKey)?.ratio || null;
  };

  async function pick(f) {
    setFile(f);
    if (!f) return;
    const img = await readImage(f);
    setOrig({ w: img.width, h: img.height });
    setW(img.width);
    setH(img.height);
    setPct(100);
    setRatioKey('original');
  }

  const onPct = (p) => {
    setPct(p);
    if (!orig || p <= 0) return;
    setW(Math.max(1, Math.round((orig.w * p) / 100)));
    setH(Math.max(1, Math.round((orig.h * p) / 100)));
  };

  const onRatioChange = (key) => {
    setRatioKey(key);
    const r = key === 'custom' ? null : key === 'original' ? (orig ? orig.w / orig.h : null) : RATIOS.find((x) => x.key === key)?.ratio;
    if (r && w > 0) setH(Math.max(1, Math.round(w / r)));
  };

  const onW = (v) => {
    setW(v);
    const r = activeRatio();
    if (r && v > 0) setH(Math.max(1, Math.round(v / r)));
  };

  const onH = (v) => {
    setH(v);
    const r = activeRatio();
    if (r && v > 0) setW(Math.max(1, Math.round(v * r)));
  };

  async function run() {
    const img = await readImage(file);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    download(await canvasToBlob(c, type, 0.92), 'resized-' + file.name);
  }
  return (
    <div className="tool">
      <label className="field"><span>{d.selectImage || 'Select Image'}</span>
        <input type="file" accept="image/*" onChange={(e) => pick(e.target.files[0])} />
      </label>
      {orig && <>
        <p className="muted">{d.originalDimensions?.replace('{width}', orig.w).replace('{height}', orig.h) || `Original: ${orig.w} x ${orig.h} px`}</p>
        <label className="field">
          <span>{d.aspectRatio || 'Aspect Ratio / Preset'}</span>
          <select value={ratioKey} onChange={(e) => onRatioChange(e.target.value)}>
            {RATIOS.map((r) => (
              <option key={r.key} value={r.key}>{r.label}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{d.scalePercent || 'Scale (%)'}</span>
          <input type="number" min="1" max="500" value={pct} onChange={(e) => onPct(Number(e.target.value))} />
        </label>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {[25, 50, 75, 100, 150].map((p) => (
            <button key={p} type="button" className={`tab-btn ${pct === p ? 'active' : ''}`} onClick={() => onPct(p)}>
              {p}%
            </button>
          ))}
        </div>
        <Field label={d.width || 'Width (px)'} value={w} onChange={onW} />
        <Field label={d.height || 'Height (px)'} value={h} onChange={onH} />
        <button className="btn" onClick={run}>{d.resizeDownload || 'Resize & Download'}</button>
      </>}
    </div>
  );
}