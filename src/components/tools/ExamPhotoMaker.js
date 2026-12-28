'use client';
import { useState } from 'react';
import { download, readImage, canvasToBlob } from './ui';

const PRESETS = {
  ssc_photo: { label: 'SSC / UPSC Photo (3.5×4.5 cm, 20–50 KB)', w: 350, h: 450, maxKb: 45 },
  ssc_sign: { label: 'SSC / UPSC Signature (4×2 cm, 10–20 KB)', w: 400, h: 200, maxKb: 18 },
  passport: { label: 'Standard Passport (35×45 mm)', w: 413, h: 531, maxKb: 95 },
};

export default function ExamPhotoMaker() {
  const [file, setFile] = useState(null);
  const [preset, setPreset] = useState('ssc_photo');
  const [stampName, setStampName] = useState('');
  const [stampDate, setStampDate] = useState('');
  const [outKb, setOutKb] = useState(null);

  async function generate() {
    if (!file) return;
    const cfg = PRESETS[preset];
    const img = await readImage(file);
    const c = document.createElement('canvas');
    c.width = cfg.w;
    c.height = cfg.h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);

    const hasStamp = (stampName.trim() || stampDate.trim()) && preset !== 'ssc_sign';
    const photoH = hasStamp ? cfg.h - 56 : cfg.h;
    ctx.drawImage(img, 0, 0, cfg.w, photoH);

    if (hasStamp) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, photoH, cfg.w, 56);
      ctx.fillStyle = '#111111';
      ctx.textAlign = 'center';
      ctx.font = 'bold 18px sans-serif';
      if (stampName.trim()) ctx.fillText(stampName.trim().toUpperCase(), cfg.w / 2, photoH + 22);
      ctx.font = '15px sans-serif';
      if (stampDate.trim()) ctx.fillText(`DOP: ${stampDate.trim()}`, cfg.w / 2, photoH + 44);
    }

    let q = 0.92;
    let blob = await canvasToBlob(c, 'image/jpeg', q);
    while (blob.size > cfg.maxKb * 1024 && q > 0.2) {
      q -= 0.08;
      blob = await canvasToBlob(c, 'image/jpeg', q);
    }
    setOutKb((blob.size / 1024).toFixed(1));
    download(blob, `${preset}-${file.name.replace(/\.[^.]+$/, '')}.jpg`);
  }

  return (
    <div className="tool">
      <label className="field">
        <span>Select Photo or Signature</span>
        <input type="file" accept="image/*" onChange={(e) => { setFile(e.target.files[0]); setOutKb(null); }} />
      </label>
      <label className="field">
        <span>Exam Preset</span>
        <select value={preset} onChange={(e) => setPreset(e.target.value)}>
          {Object.entries(PRESETS).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
      </label>
      {preset !== 'ssc_sign' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <label className="field">
            <span>Name on Photo (optional)</span>
            <input type="text" value={stampName} onChange={(e) => setStampName(e.target.value)} placeholder="RAHUL SHARMA" />
          </label>
          <label className="field">
            <span>Date of Photo (optional)</span>
            <input type="text" value={stampDate} onChange={(e) => setStampDate(e.target.value)} placeholder="25-12-2026" />
          </label>
        </div>
      )}
      <button type="button" className="btn" disabled={!file} onClick={generate}>
        Create & Download Exam Photo
      </button>
      {outKb && (
        <div className="result"><div><span>Final Size</span><strong>{outKb} KB</strong></div></div>
      )}
    </div>
  );
}
