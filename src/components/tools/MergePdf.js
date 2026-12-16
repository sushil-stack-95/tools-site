'use client';
import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { download } from './ui';

export default function MergePdf({ dict }) {
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const d = dict.mergePdf || {};

  async function run() {
    setBusy(true); setErr('');
    try {
      const out = await PDFDocument.create();
      for (const f of files) {
        const src = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
        (await out.copyPages(src, src.getPageIndices())).forEach((p) => out.addPage(p));
      }
      download(new Blob([await out.save()], { type: 'application/pdf' }), 'merged.pdf');
    } catch (e) { setErr(d.error || 'Merge failed. Password-protected or corrupt PDF.'); }
    setBusy(false);
  }
  return (
    <div className="tool">
      <label className="field"><span>{d.selectPdfs || 'Select PDF files (order preserved)'}</span>
        <input type="file" accept="application/pdf" multiple onChange={(e) => setFiles([...e.target.files])} />
      </label>
      {files.map((f, i) => <div key={i} className="muted">{d.fileList?.replace('{index}', i + 1).replace('{name}', f.name) || `${i + 1}. ${f.name}`}</div>)}
      <button className="btn" disabled={files.length < 2 || busy} onClick={run}>{busy ? (d.merging || 'Merging...') : (d.merge || 'Merge')}</button>
      {err && <p className="error">{err}</p>}
    </div>
  );
}