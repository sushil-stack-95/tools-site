'use client';
import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { download } from './ui';

export default function QrCodeGenerator() {
  const [text, setText] = useState('https://onlinetooldesk.com');
  const [size, setSize] = useState(256);
  const [fg, setFg] = useState('#111111');
  const [bg, setBg] = useState('#ffffff');
  const [error, setError] = useState('');
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !text.trim()) return;
    setError('');
    QRCode.toCanvas(
      canvasRef.current,
      text,
      { width: size, margin: 2, color: { dark: fg, light: bg } },
      (err) => {
        if (err) setError(err.message || 'Failed to generate QR code');
      }
    );
  }, [text, size, fg, bg]);

  const downloadPng = () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob((blob) => {
      if (blob) download(blob, 'qrcode.png');
    }, 'image/png');
  };

  return (
    <div className="tool">
      <label className="field">
        <span>URL, Text, or UPI Link</span>
        <textarea
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="https://onlinetooldesk.com"
        />
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '12px' }}>
        <label className="field">
          <span>Size (px)</span>
          <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
            <option value={192}>192 × 192</option>
            <option value={256}>256 × 256</option>
            <option value={384}>384 × 384</option>
            <option value={512}>512 × 512</option>
          </select>
        </label>
        <label className="field">
          <span>Foreground</span>
          <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} style={{ height: '38px', padding: '2px' }} />
        </label>
        <label className="field">
          <span>Background</span>
          <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} style={{ height: '38px', padding: '2px' }} />
        </label>
      </div>

      {error && <p className="error">{error}</p>}

      <div style={{ textAlign: 'center', padding: '16px', background: 'var(--bg)', borderRadius: '10px', border: '1px solid var(--border)', marginBottom: '12px' }}>
        <canvas ref={canvasRef} style={{ maxWidth: '100%', height: 'auto', borderRadius: '6px' }} />
      </div>

      <button type="button" className="btn" disabled={!text.trim()} onClick={downloadPng}>
        Download QR Code (PNG)
      </button>
    </div>
  );
}
