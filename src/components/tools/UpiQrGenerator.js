'use client';
import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { download } from './ui';

export default function UpiQrGenerator() {
  const [upiId, setUpiId] = useState('merchant@upi');
  const [name, setName] = useState('ToolDesk');
  const [amount, setAmount] = useState('100');
  const [note, setNote] = useState('Payment');
  const canvasRef = useRef(null);

  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(name.trim())}${amount ? `&am=${encodeURIComponent(amount)}` : ''}${note ? `&tn=${encodeURIComponent(note.trim())}` : ''}&cu=INR`;

  useEffect(() => {
    if (!canvasRef.current || !upiId.trim()) return;
    QRCode.toCanvas(canvasRef.current, upiUri, { width: 240, margin: 2 });
  }, [upiUri, upiId]);

  return (
    <div className="tool">
      <label className="field"><span>UPI ID (VPA)</span><input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="name@okicici" /></label>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <label className="field"><span>Payee Name</span><input type="text" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="field"><span>Amount (₹, optional)</span><input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
      </div>
      <label className="field"><span>Note (optional)</span><input type="text" value={note} onChange={(e) => setNote(e.target.value)} /></label>

      <div style={{ textAlign: 'center', padding: '14px', background: 'var(--bg)', borderRadius: '10px', border: '1px solid var(--border)', marginBottom: '12px' }}>
        <canvas ref={canvasRef} style={{ borderRadius: '6px' }} />
      </div>
      <button type="button" className="btn" onClick={() => canvasRef.current?.toBlob((b) => b && download(b, 'upi-qr.png'))}>
        Download UPI QR (PNG)
      </button>
    </div>
  );
}
