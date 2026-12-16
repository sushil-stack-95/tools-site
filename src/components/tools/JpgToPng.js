'use client';
import { useState } from 'react';
import { download, readImage, canvasToBlob } from './ui';

export default function JpgToPng({ dict }) {
  const [file, setFile] = useState(null);
  const [info, setInfo] = useState(null);
  const [fmt, setFmt] = useState('image/png');
  const [quality, setQuality] = useState(92);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [rotate, setRotate] = useState(0);
  const [grayscale, setGrayscale] = useState(false);
  const [outSize, setOutSize] = useState(null);
  const d = dict.jpgToPng || {};

  async function pick(f) {
    setFile(f);
    setOutSize(null);
    if (!f) {
      setInfo(null);
      return;
    }
    const img = await readImage(f);
    setInfo({ w: img.width, h: img.height, kb: (f.size / 1024).toFixed(1) });
  }

  async function run() {
    const img = await readImage(file);
    const c = document.createElement('canvas');
    const swap = rotate === 90 || rotate === 270;
    c.width = swap ? img.height : img.width;
    c.height = swap ? img.width : img.height;
    const ctx = c.getContext('2d');
    if (fmt === 'image/jpeg' || fmt === 'image/bmp') {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, c.width, c.height);
    }
    if (grayscale) ctx.filter = 'grayscale(100%)';
    ctx.translate(c.width / 2, c.height / 2);
    ctx.rotate((rotate * Math.PI) / 180);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    const ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/avif': 'avif', 'image/bmp': 'bmp' }[fmt] || 'png';
    const blob = await canvasToBlob(c, fmt, quality / 100);
    setOutSize((blob.size / 1024).toFixed(1));
    download(blob, file.name.replace(/\.[^.]+$/, '') + '.' + ext);
  }

  return (
    <div className="tool">
      <label className="field">
        <span>{d.selectImage || 'Select Image (JPG / PNG / WebP)'}</span>
        <input type="file" accept="image/*" onChange={(e) => pick(e.target.files[0])} />
      </label>

      {info && (
        <p className="muted" style={{ fontSize: '13px', marginTop: '-4px' }}>
          {info.w} × {info.h} px • {info.kb} KB
        </p>
      )}

      <label className="field">
        <span>{d.convertTo || 'Convert To'}</span>
        <select value={fmt} onChange={(e) => setFmt(e.target.value)}>
          <option value="image/png">{d.png || 'PNG (Lossless / Transparent)'}</option>
          <option value="image/jpeg">{d.jpg || 'JPG (Smaller Size)'}</option>
          <option value="image/webp">{d.webp || 'WebP (Modern Web)'}</option>
          <option value="image/avif">AVIF (Next-Gen)</option>
          <option value="image/bmp">BMP (Bitmap)</option>
        </select>
      </label>

      <label className="field">
        <span>{d.rotate || 'Rotate'}</span>
        <select value={rotate} onChange={(e) => setRotate(Number(e.target.value))}>
          <option value={0}>0° (Original)</option>
          <option value={90}>90°</option>
          <option value={180}>180°</option>
          <option value={270}>270°</option>
        </select>
      </label>

      <label className="field" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <input type="checkbox" checked={grayscale} onChange={(e) => setGrayscale(e.target.checked)} style={{ width: 'auto' }} />
        <span style={{ margin: 0 }}>{d.grayscale || 'Black & White (Grayscale)'}</span>
      </label>

      {fmt !== 'image/png' && (
        <label className="field">
          <span>{d.quality || 'Quality'}: {quality}%</span>
          <input
            type="range"
            min="10"
            max="100"
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
          />
        </label>
      )}

      {fmt === 'image/jpeg' && (
        <label className="field">
          <span>{d.bgColor || 'Background Color (for transparent images)'}</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              style={{ width: '48px', height: '36px', padding: '2px' }}
            />
            <span className="muted" style={{ margin: 0 }}>{bgColor}</span>
          </div>
        </label>
      )}

      <button className="btn" disabled={!file} onClick={run}>
        {d.convertDownload || 'Convert & Download'}
      </button>

      {outSize && (
        <div className="result">
          <div>
            <span>{d.convertedSize || 'Converted Size'}</span>
            <strong>{outSize} KB</strong>
          </div>
        </div>
      )}
    </div>
  );
}
