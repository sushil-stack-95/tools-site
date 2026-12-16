'use client';
import { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';
import { download } from './ui';

export default function SignPdf() {
  const [file, setFile] = useState(null);
  const [pageNum, setPageNum] = useState(1);
  const [pos, setPos] = useState('bottom-right');
  const [inkColor, setInkColor] = useState('#111827');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);

  const getCoords = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvasRef.current.width,
      y: ((clientY - rect.top) / rect.height) * canvasRef.current.height,
    };
  };

  const startDraw = (e) => {
    drawingRef.current = true;
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getCoords(e);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    drawingRef.current = false;
  };

  const clearPad = () => {
    const c = canvasRef.current;
    c.getContext('2d').clearRect(0, 0, c.width, c.height);
  };

  const applySignature = async () => {
    if (!file || !canvasRef.current) return;
    setBusy(true);
    setError('');
    try {
      const pdfBytes = await file.arrayBuffer();
      const doc = await PDFDocument.load(pdfBytes);
      const idx = Math.max(0, Math.min(doc.getPageCount() - 1, pageNum - 1));
      const page = doc.getPage(idx);
      const { width, height } = page.getSize();

      const sigBlob = await new Promise((res) => canvasRef.current.toBlob(res, 'image/png'));
      const sigImg = await doc.embedPng(await sigBlob.arrayBuffer());
      const sigW = 160;
      const sigH = 60;
      const margin = 40;

      let x = width - sigW - margin;
      let y = margin;
      if (pos === 'bottom-left') { x = margin; y = margin; }
      else if (pos === 'bottom-center') { x = (width - sigW) / 2; y = margin; }
      else if (pos === 'top-right') { x = width - sigW - margin; y = height - sigH - margin; }

      page.drawImage(sigImg, { x, y, width: sigW, height: sigH });
      const out = await doc.save();
      download(new Blob([out], { type: 'application/pdf' }), `signed-${file.name}`);
    } catch (e) {
      setError(e.message || 'Failed to sign PDF');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="tool">
      <label className="field">
        <span>Select PDF File</span>
        <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
        <label className="field">
          <span>Page #</span>
          <input type="number" min="1" value={pageNum} onChange={(e) => setPageNum(Number(e.target.value))} />
        </label>
        <label className="field">
          <span>Position</span>
          <select value={pos} onChange={(e) => setPos(e.target.value)}>
            <option value="bottom-right">Bottom Right</option>
            <option value="bottom-left">Bottom Left</option>
            <option value="bottom-center">Bottom Center</option>
            <option value="top-right">Top Right</option>
          </select>
        </label>
        <label className="field">
          <span>Ink Color</span>
          <input type="color" value={inkColor} onChange={(e) => setInkColor(e.target.value)} style={{ height: '38px', padding: '2px' }} />
        </label>
      </div>

      <div className="field">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <span>Draw Your Signature Below</span>
          <button type="button" className="tab-btn" style={{ padding: '3px 10px', fontSize: '12px' }} onClick={clearPad}>Clear</button>
        </div>
        <canvas
          ref={canvasRef}
          width={480}
          height={180}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={endDraw}
          style={{
            width: '100%',
            height: '150px',
            background: '#ffffff',
            border: '1px dashed var(--border)',
            borderRadius: '8px',
            touchAction: 'none',
            cursor: 'crosshair',
          }}
        />
      </div>

      {error && <p className="error">{error}</p>}

      <button type="button" className="btn" disabled={!file || busy} onClick={applySignature}>
        {busy ? 'Signing...' : 'Sign & Download PDF'}
      </button>
    </div>
  );
}
