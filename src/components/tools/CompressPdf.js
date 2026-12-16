'use client';
import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { download } from './ui';

// NOTE: pdf-lib sirf structural optimization karta hai (images re-compress nahi karta).
// Scanned/image-heavy PDFs mein bada reduction chahiye to baad mein pdf.js + canvas
// se pages ko JPEG banakar re-build karne wala "strong compress" mode add karein.
export default function CompressPdf({ dict }) {
  const [file, setFile] = useState(null);
  const [res, setRes] = useState(null);
  const d = dict.compressPdf || {};

  async function run() {
    const src = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
    const bytes = await src.save({ useObjectStreams: true });
    setRes(new Blob([bytes], { type: 'application/pdf' }));
  }
  return (
    <div className="tool">
      <label className="field"><span>{d.selectPdf || 'Select PDF'}</span>
        <input type="file" accept="application/pdf" onChange={(e) => { setFile(e.target.files[0]); setRes(null); }} />
      </label>
      <button className="btn" disabled={!file} onClick={run}>{d.compress || 'Compress'}</button>
      {res && (
        <div className="result">
          <div><span>{d.original || 'Original'}</span><strong>{(file.size / 1024).toFixed(1)} KB</strong></div>
          <div><span>{d.optimized || 'Optimized'}</span><strong>{(res.size / 1024).toFixed(1)} KB</strong></div>
          <button className="btn" onClick={() => download(res, 'compressed-' + file.name)}>{d.download || 'Download'}</button>
        </div>
      )}
    </div>
  );
}