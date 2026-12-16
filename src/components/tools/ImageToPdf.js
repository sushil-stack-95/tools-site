'use client';
import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { download, readImage, canvasToBlob } from './ui';

export default function ImageToPdf({ dict }) {
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const d = dict.imageToPdf || {};

  async function run() {
    setBusy(true);
    const pdf = await PDFDocument.create();
    for (const f of files) {
      const img = await readImage(f);
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      c.getContext('2d').drawImage(img, 0, 0);
      const bytes = new Uint8Array(await (await canvasToBlob(c, 'image/png')).arrayBuffer());
      const emb = await pdf.embedPng(bytes);
      const page = pdf.addPage([emb.width, emb.height]);
      page.drawImage(emb, { x: 0, y: 0, width: emb.width, height: emb.height });
    }
    download(new Blob([await pdf.save()], { type: 'application/pdf' }), 'images.pdf');
    setBusy(false);
  }
  return (
    <div className="tool">
      <label className="field"><span>{d.selectImages || 'Select Images (multiple allowed)'}</span>
        <input type="file" accept="image/*" multiple onChange={(e) => setFiles([...e.target.files])} />
      </label>
      {files.length > 0 && <p className="muted">{d.imagesSelected?.replace('{count}', files.length) || `${files.length} image(s) selected`}</p>}
      <button className="btn" disabled={!files.length || busy} onClick={run}>{busy ? (d.creating || 'Creating...') : (d.createPdf || 'Create PDF')}</button>
    </div>
  );
}