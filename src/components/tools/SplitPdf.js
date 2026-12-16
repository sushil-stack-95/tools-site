'use client';
import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Field, download } from './ui';

function parseRange(str, total) {
  const set = new Set();
  str.split(',').forEach((part) => {
    const [a, b] = part.trim().split('-').map(Number);
    if (!a) return;
    for (let i = a; i <= (b || a); i++) if (i >= 1 && i <= total) set.add(i - 1);
  });
  return [...set].sort((x, y) => x - y);
}

export default function SplitPdf({ dict }) {
  const [file, setFile] = useState(null);
  const [range, setRange] = useState('1-2');
  const [err, setErr] = useState('');
  const d = dict.splitPdf || {};

  async function run() {
    setErr('');
    try {
      const src = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
      const idx = parseRange(range, src.getPageCount());
      if (!idx.length) return setErr(d.error + ' ' + src.getPageCount() || 'Invalid page range. Total pages: ' + src.getPageCount());
      const out = await PDFDocument.create();
      (await out.copyPages(src, idx)).forEach((p) => out.addPage(p));
      download(new Blob([await out.save()], { type: 'application/pdf' }), 'split.pdf');
    } catch (e) { setErr(d.error || 'Split failed.'); }
  }
  return (
    <div className="tool">
      <label className="field"><span>{d.selectPdf || 'Select PDF'}</span>
        <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
      </label>
      <Field label={d.pageRange || 'Pages (e.g., 1-3,5,8-10)'} type="text" value={range} onChange={setRange} />
      <button className="btn" disabled={!file} onClick={run}>{d.extractPages || 'Extract Pages'}</button>
      {err && <p className="error">{err}</p>}
    </div>
  );
}