'use client';
import { useState, useRef, useEffect } from 'react';
import { PDFDocument } from 'pdf-lib';
import { download } from './ui';
import { inspectPdf, renderPagePng } from '@/lib/pdfEditor';

export default function SignPdf() {
  const [file, setFile] = useState(null);
  const [pdfBytes, setPdfBytes] = useState(null);
  const [pageCount, setPageCount] = useState(1);
  const [pageDims, setPageDims] = useState({ width: 595, height: 842 });
  const [pageIndex, setPageIndex] = useState(0);
  const [pageImgUrl, setPageImgUrl] = useState(null);

  const [sigMode, setSigMode] = useState('draw'); // 'draw' | 'upload'
  const [drawnSigUrl, setDrawnSigUrl] = useState(null);
  const [uploadedSigUrl, setUploadedSigUrl] = useState(null);
  const [uploadedSigBytes, setUploadedSigBytes] = useState(null);
  const [uploadedSigType, setUploadedSigType] = useState('image/png');
  const [inkColor, setInkColor] = useState('#111827');

  // Normalized (0..1) center position on the page
  const [pos, setPos] = useState({ x: 0.78, y: 0.85 });
  const [sigWidth, setSigWidth] = useState(150);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const draggingSigRef = useRef(false);
  const pageWrapRef = useRef(null);
  const prevUrlRef = useRef(null);

  useEffect(() => {
    if (!pdfBytes) return;
    let cancelled = false;
    (async () => {
      try {
        const url = await renderPagePng(pdfBytes, pageIndex, 1.5);
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
        prevUrlRef.current = url;
        setPageImgUrl(url);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to render PDF page');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pdfBytes, pageIndex]);

  useEffect(() => {
    return () => {
      if (prevUrlRef.current) URL.revokeObjectURL(prevUrlRef.current);
    };
  }, []);

  async function onPdfPick(f) {
    setFile(f);
    setError('');
    if (!f) {
      setPdfBytes(null);
      return;
    }
    setBusy(true);
    try {
      const buf = new Uint8Array(await f.arrayBuffer());
      const info = await inspectPdf(buf);
      setPdfBytes(buf);
      setPageCount(info.pageCount);
      setPageIndex(0);
      if (info.pages?.[0]) {
        setPageDims({ width: info.pages[0].width, height: info.pages[0].height });
      }
    } catch (e) {
      setError(e.message || 'Could not load PDF');
    } finally {
      setBusy(false);
    }
  }

  async function onSigUpload(f) {
    if (!f) return;
    const buf = new Uint8Array(await f.arrayBuffer());
    setUploadedSigBytes(buf);
    setUploadedSigType(f.type || 'image/png');
    setUploadedSigUrl(URL.createObjectURL(f));
  }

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
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (canvasRef.current) {
      setDrawnSigUrl(canvasRef.current.toDataURL('image/png'));
    }
  };

  const clearPad = () => {
    const c = canvasRef.current;
    if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height);
    setDrawnSigUrl(null);
  };

  const moveSigToEvent = (e) => {
    if (!pageWrapRef.current) return;
    const rect = pageWrapRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const nx = Math.max(0.05, Math.min(0.95, (clientX - rect.left) / rect.width));
    const ny = Math.max(0.05, Math.min(0.95, (clientY - rect.top) / rect.height));
    setPos({ x: nx, y: ny });
  };

  const activeSigUrl = sigMode === 'upload' ? uploadedSigUrl : drawnSigUrl;

  const applySignature = async () => {
    if (!file || !pdfBytes) return;
    setBusy(true);
    setError('');
    try {
      const doc = await PDFDocument.load(pdfBytes);
      const page = doc.getPage(pageIndex);
      const { width, height } = page.getSize();

      let sigImg;
      if (sigMode === 'upload') {
        if (!uploadedSigBytes) throw new Error('Please upload a signature image first.');
        sigImg = uploadedSigType.includes('jpeg') || uploadedSigType.includes('jpg')
          ? await doc.embedJpg(uploadedSigBytes)
          : await doc.embedPng(uploadedSigBytes);
      } else {
        const sigBlob = await new Promise((res) => canvasRef.current.toBlob(res, 'image/png'));
        sigImg = await doc.embedPng(await sigBlob.arrayBuffer());
      }

      const aspect = sigImg.height / sigImg.width || 0.375;
      const drawW = sigWidth;
      const drawH = sigWidth * aspect;

      // Convert top-left normalized coords to PDF bottom-left coords
      const pdfX = Math.max(0, Math.min(width - drawW, pos.x * width - drawW / 2));
      const pdfY = Math.max(0, Math.min(height - drawH, (1 - pos.y) * height - drawH / 2));

      page.drawImage(sigImg, { x: pdfX, y: pdfY, width: drawW, height: drawH });
      const out = await doc.save();
      download(new Blob([out], { type: 'application/pdf' }), `signed-${file.name}`);
    } catch (e) {
      setError(e.message || 'Failed to sign PDF');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="tool" style={{ maxWidth: '100%' }}>
      <label className="field">
        <span>Select PDF File</span>
        <input type="file" accept="application/pdf" onChange={(e) => onPdfPick(e.target.files[0])} />
      </label>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
        <button type="button" className={`tab-btn ${sigMode === 'draw' ? 'active' : ''}`} onClick={() => setSigMode('draw')}>
          ✍️ Draw Signature
        </button>
        <button type="button" className={`tab-btn ${sigMode === 'upload' ? 'active' : ''}`} onClick={() => setSigMode('upload')}>
          📤 Upload Signature Image
        </button>
      </div>

      {sigMode === 'draw' ? (
        <div className="field">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '8px' }}>
            <span>Draw Your Signature Below</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input type="color" value={inkColor} onChange={(e) => setInkColor(e.target.value)} title="Ink Color" style={{ width: '34px', height: '28px', padding: '1px' }} />
              <button type="button" className="tab-btn" style={{ padding: '3px 10px', fontSize: '12px' }} onClick={clearPad}>Clear</button>
            </div>
          </div>
          <canvas
            ref={canvasRef}
            width={480}
            height={160}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={endDraw}
            onMouseLeave={endDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={endDraw}
            style={{
              width: '100%',
              maxWidth: '480px',
              height: '140px',
              background: '#ffffff',
              border: '1px dashed var(--border)',
              borderRadius: '8px',
              touchAction: 'none',
              cursor: 'crosshair',
              display: 'block',
            }}
          />
        </div>
      ) : (
        <label className="field">
          <span>Upload Signature Image (PNG / JPG)</span>
          <input type="file" accept="image/png,image/jpeg" onChange={(e) => onSigUpload(e.target.files[0])} />
          {uploadedSigUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={uploadedSigUrl} alt="Uploaded signature" style={{ marginTop: '8px', maxHeight: '80px', border: '1px solid var(--border)', borderRadius: '6px', background: '#fff', padding: '4px' }} />
          )}
        </label>
      )}

      {pdfBytes && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
              <span>Signature Size: {sigWidth}px</span>
              <input type="range" min="60" max="300" value={sigWidth} onChange={(e) => setSigWidth(Number(e.target.value))} style={{ width: '130px' }} />
            </label>
            {pageCount > 1 && (
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <button type="button" className="tab-btn" disabled={pageIndex === 0} onClick={() => setPageIndex((p) => p - 1)}>← Prev</button>
                <span className="muted" style={{ fontSize: '13px' }}>Page {pageIndex + 1} / {pageCount}</span>
                <button type="button" className="tab-btn" disabled={pageIndex >= pageCount - 1} onClick={() => setPageIndex((p) => p + 1)}>Next →</button>
              </div>
            )}
          </div>

          <p className="muted" style={{ fontSize: '12px', margin: '0 0 6px' }}>
            Drag the signature box, or double-click / click anywhere on the PDF page to set its position.
          </p>

          <div
            ref={pageWrapRef}
            onClick={moveSigToEvent}
            onDoubleClick={moveSigToEvent}
            onMouseMove={(e) => { if (draggingSigRef.current) moveSigToEvent(e); }}
            onMouseUp={() => { draggingSigRef.current = false; }}
            onMouseLeave={() => { draggingSigRef.current = false; }}
            onTouchMove={(e) => { if (draggingSigRef.current) moveSigToEvent(e); }}
            onTouchEnd={() => { draggingSigRef.current = false; }}
            style={{
              position: 'relative',
              width: '100%',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              overflow: 'hidden',
              cursor: 'crosshair',
              background: '#fff',
              marginBottom: '12px',
              userSelect: 'none',
            }}
          >
            {pageImgUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={pageImgUrl} alt={`Page ${pageIndex + 1}`} draggable={false} style={{ display: 'block', width: '100%', height: 'auto' }} />
            )}
            <div
              onMouseDown={(e) => { e.stopPropagation(); draggingSigRef.current = true; }}
              onTouchStart={(e) => { e.stopPropagation(); draggingSigRef.current = true; }}
              style={{
                position: 'absolute',
                left: `${pos.x * 100}%`,
                top: `${pos.y * 100}%`,
                width: `${(sigWidth / pageDims.width) * 100}%`,
                minHeight: '32px',
                transform: 'translate(-50%, -50%)',
                border: '2px dashed #1a73e8',
                background: activeSigUrl ? 'transparent' : 'rgba(26,115,232,0.12)',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 600,
                color: '#1a73e8',
                cursor: 'move',
              }}
            >
              {activeSigUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={activeSigUrl} alt="Signature preview" draggable={false} style={{ width: '100%', height: 'auto', display: 'block' }} />
              ) : (
                'Signature Here'
              )}
            </div>
          </div>
        </>
      )}

      {error && <p className="error">{error}</p>}

      <button type="button" className="btn" disabled={!file || busy} onClick={applySignature}>
        {busy ? 'Signing...' : 'Sign & Download PDF'}
      </button>
    </div>
  );
}
