'use client';
import { useState } from 'react';
import { createWorker } from 'tesseract.js';
import { download } from './ui';

export default function OcrScanner() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [ocrLang, setOcrLang] = useState('eng');
  const [text, setText] = useState('');
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const onPick = (f) => {
    setFile(f);
    setText('');
    setError('');
    setProgress(0);
    if (f) setPreviewUrl(URL.createObjectURL(f));
    else setPreviewUrl(null);
  };

  async function runOcr() {
    if (!file) return;
    setBusy(true);
    setError('');
    setProgress(0);
    try {
      const worker = await createWorker(ocrLang, 1, {
        logger: (m) => {
          if (m.status === 'recognizing text' && typeof m.progress === 'number') {
            setProgress(Math.round(m.progress * 100));
          }
        },
      });
      const { data } = await worker.recognize(file);
      await worker.terminate();
      setText(data.text || '');
      if (!data.text?.trim()) setError('No text detected. Try a clearer image.');
    } catch (e) {
      setError(e.message || 'OCR failed. Please try another image.');
    } finally {
      setBusy(false);
    }
  }

  const copyText = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="tool">
      <label className="field">
        <span>Select Image (JPG / PNG / WebP)</span>
        <input type="file" accept="image/*" onChange={(e) => onPick(e.target.files[0])} />
      </label>

      <label className="field">
        <span>Document Language</span>
        <select value={ocrLang} onChange={(e) => setOcrLang(e.target.value)}>
          <option value="eng">English</option>
          <option value="hin">हिन्दी (Hindi)</option>
          <option value="eng+hin">English + हिन्दी (Both)</option>
        </select>
      </label>

      {previewUrl && (
        <div style={{ marginBottom: '12px', textAlign: 'center' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={previewUrl} alt="OCR preview" style={{ maxWidth: '100%', maxHeight: '240px', borderRadius: '8px', border: '1px solid var(--border)' }} />
        </div>
      )}

      <button type="button" className="btn" disabled={!file || busy} onClick={runOcr}>
        {busy ? `Scanning... ${progress}%` : 'Extract Text (OCR)'}
      </button>

      {error && <p className="error" style={{ marginTop: '10px' }}>{error}</p>}

      {text && (
        <div style={{ marginTop: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '8px' }}>
            <span className="muted" style={{ fontSize: '13px' }}>Extracted Text</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button type="button" className="tab-btn" onClick={copyText}>
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                type="button"
                className="tab-btn"
                onClick={() => download(new Blob([text], { type: 'text/plain;charset=utf-8' }), 'extracted-text.txt')}
              >
                Download .TXT
              </button>
            </div>
          </div>
          <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
      )}
    </div>
  );
}
