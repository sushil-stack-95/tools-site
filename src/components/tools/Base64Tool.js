'use client';
import { useState } from 'react';

export default function Base64Tool({ dict }) {
  const d = dict.base64Tool || {};
  const [input, setInput] = useState('Hello ToolDesk!');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const encode = () => {
    setError('');
    setCopied(false);
    try {
      const bytes = new TextEncoder().encode(input);
      const bin = Array.from(bytes, (b) => String.fromCharCode(b)).join('');
      setOutput(btoa(bin));
    } catch (e) {
      setError(e.message || 'Encode failed');
    }
  };

  const decode = () => {
    setError('');
    setCopied(false);
    try {
      const bin = atob(input.trim());
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      setOutput(new TextDecoder().decode(bytes));
    } catch {
      setError(d.invalidBase64 || 'Invalid Base64 string');
    }
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="tool">
      <label className="field">
        <span>{d.inputLabel || 'Input Text or Base64'}</span>
        <textarea
          rows={5}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ fontFamily: 'monospace', fontSize: '13px' }}
        />
      </label>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
        <button type="button" className="btn" onClick={encode}>{d.encode || 'Encode to Base64'}</button>
        <button type="button" className="tab-btn" onClick={decode}>{d.decode || 'Decode Base64'}</button>
        <button type="button" className="tab-btn" onClick={() => { setInput(''); setOutput(''); setError(''); }}>{d.clear || 'Clear'}</button>
      </div>

      {error && <p className="error" style={{ fontSize: '13px' }}>{error}</p>}

      {output && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span className="muted" style={{ fontSize: '13px' }}>{d.output || 'Output'}</span>
            <button type="button" className="tab-btn" onClick={copy}>{copied ? 'Copied!' : (d.copy || 'Copy')}</button>
          </div>
          <pre style={{ margin: 0, padding: '12px', borderRadius: '8px', background: 'var(--bg)', border: '1px solid var(--border)', overflowX: 'auto', fontSize: '13px' }}>
            <code>{output}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
