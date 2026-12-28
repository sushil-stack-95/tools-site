'use client';
import { useState } from 'react';
import { download, readImage, canvasToBlob } from './ui';

export default function ExifRemover() {
  const [file, setFile] = useState(null);
  const [info, setInfo] = useState(null);
  const [done, setDone] = useState(false);

  async function cleanAndDownload() {
    if (!file) return;
    const img = await readImage(file);
    const c = document.createElement('canvas');
    c.width = img.width;
    c.height = img.height;
    c.getContext('2d').drawImage(img, 0, 0);
    const fmt = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    const blob = await canvasToBlob(c, fmt, 0.94);
    setInfo({ w: img.width, h: img.height, origKb: (file.size / 1024).toFixed(1), cleanKb: (blob.size / 1024).toFixed(1) });
    setDone(true);
    download(blob, 'clean-' + file.name);
  }

  return (
    <div className="tool">
      <label className="field">
        <span>Select Photo (JPG / PNG / WebP)</span>
        <input type="file" accept="image/*" onChange={(e) => { setFile(e.target.files[0]); setDone(false); }} />
      </label>
      <p className="muted" style={{ fontSize: '13px' }}>
        Strips hidden EXIF metadata (GPS location, camera model, timestamps) 100% locally in your browser.
      </p>
      <button type="button" className="btn" disabled={!file} onClick={cleanAndDownload}>
        Remove Metadata & Download
      </button>
      {done && info && (
        <div className="result">
          <div><span>Status</span><strong>✓ EXIF / GPS Removed</strong></div>
          <div><span>Dimensions</span><strong>{info.w} × {info.h} px</strong></div>
          <div><span>Size</span><strong>{info.origKb} KB → {info.cleanKb} KB</strong></div>
        </div>
      )}
    </div>
  );
}
