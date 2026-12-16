'use client';
import { useState } from 'react';
import { download } from './ui';
import { getMuPDF } from '@/lib/pdfEditor';

export default function PdfToJpg() {
  const [file, setFile] = useState(null);
  const [scale, setScale] = useState(2);
  const [fmt, setFmt] = useState('image/jpeg');
  const [pages, setPages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function convert() {
    if (!file) return;
    setBusy(true);
    setError('');
    setPages([]);
    try {
      const mupdf = await getMuPDF();
      const bytes = new Uint8Array(await file.arrayBuffer());
      const doc = mupdf.Document.openDocument(bytes, 'application/pdf');
      const count = doc.countPages();
      const out = [];
      for (let i = 0; i < count; i++) {
        const page = doc.loadPage(i);
        const pixmap = page.toPixmap([scale, 0, 0, scale, 0, 0], mupdf.ColorSpace.DeviceRGB, false);
        const raw = fmt === 'image/png' ? pixmap.asPNG() : pixmap.asJPEG(92);
        const blob = new Blob([raw], { type: fmt });
        out.push({ page: i + 1, url: URL.createObjectURL(blob), blob });
      }
      setPages(out);
    } catch (e) {
      setError(e.message || 'Could not convert PDF');
    } finally {
      setBusy(false);
    }
  }

  const ext = fmt === 'image/png' ? 'png' : 'jpg';

  return (
    <div className="tool">
      <label className="field">
        <span>Select PDF File</span>
        <input type="file" accept="application/pdf" onChange={(e) => { setFile(e.target.files[0]); setPages([]); }} />
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <label className="field">
          <span>Format</span>
          <select value={fmt} onChange={(e) => setFmt(e.target.value)}>
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG</option>
          </select>
        </label>
        <label className="field">
          <span>Quality / Scale</span>
          <select value={scale} onChange={(e) => setScale(Number(e.target.value))}>
            <option value={1.5}>Standard (1.5x)</option>
            <option value={2}>HD (2x)</option>
            <option value={3}>Ultra HD (3x)</option>
          </select>
        </label>
      </div>

      <button type="button" className="btn" disabled={!file || busy} onClick={convert}>
        {busy ? 'Converting...' : 'Convert PDF to Images'}
      </button>

      {error && <p className="error">{error}</p>}

      {pages.length > 0 && (
        <div className="grid" style={{ marginTop: '16px' }}>
          {pages.map((p) => (
            <div key={p.page} className="card" style={{ padding: '10px', textAlign: 'center' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt={`Page ${p.page}`} style={{ width: '100%', height: 'auto', borderRadius: '6px', border: '1px solid var(--border)' }} />
              <button
                type="button"
                className="btn"
                style={{ marginTop: '8px', width: '100%' }}
                onClick={() => download(p.blob, `page-${p.page}.${ext}`)}
              >
                Download Page {p.page} (.{ext})
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
