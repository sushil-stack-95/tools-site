'use client';
import { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { Field, download } from './ui';

export default function ImageCompressor({ dict }) {
  const [file, setFile] = useState(null);
  const [kb, setKb] = useState(100);
  const [out, setOut] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const d = dict.imageCompressor || {};

  async function run() {
    setBusy(true); setErr(''); setOut(null);
    try {
      const blob = await imageCompression(file, { maxSizeMB: kb / 1024, maxWidthOrHeight: 4000, useWebWorker: true });
      setOut(blob);
    } catch (e) { setErr(d.error || 'Compression failed. Try another image.'); }
    setBusy(false);
  }
  return (
    <div className="tool">
      <label className="field"><span>{d.selectImage || 'Select Image'}</span>
        <input type="file" accept="image/*" onChange={(e) => { setFile(e.target.files[0]); setOut(null); }} />
      </label>
      <Field label={d.targetSize || 'Target Size (KB)'} value={kb} onChange={setKb} min={5} />
      <button className="btn" disabled={!file || busy} onClick={run}>{busy ? (d.compressing || 'Compressing...') : (d.compress || 'Compress')}</button>
      {err && <p className="error">{err}</p>}
      {out && (
        <div className="result">
          <div><span>{d.original || 'Original'}</span><strong>{(file.size / 1024).toFixed(1)} KB</strong></div>
          <div><span>{d.compressed || 'Compressed'}</span><strong>{(out.size / 1024).toFixed(1)} KB</strong></div>
          <button className="btn" onClick={() => download(out, 'compressed-' + file.name)}>{d.download || 'Download'}</button>
        </div>
      )}
    </div>
  );
}