'use client';
import { useState } from 'react';

const SAMPLE_JSON = '{"name":"ToolDesk","version":1,"features":["JSON Formatter","EMI Calculator","Image Tools"],"free":true}';

export default function JsonFormatter({ dict }) {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState(2);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const d = dict.jsonFormatter || {};

  const format = (spaces = indent) => {
    setError('');
    setCopied(false);
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, spaces));
    } catch (e) {
      setError(e.message || 'Invalid JSON');
      setOutput('');
    }
  };

  const minify = () => format(0);

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="tool">
      <label className="field">
        <span>{d.inputLabel || 'Paste JSON'}</span>
        <textarea
          rows={6}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"key": "value"}'
          style={{ fontFamily: 'monospace', fontSize: '13px' }}
        />
      </label>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '12px' }}>
        <button type="button" className="btn" onClick={() => format(indent)}>
          {d.formatBtn || 'Format / Validate'}
        </button>
        <button type="button" className="tab-btn" onClick={minify}>
          {d.minifyBtn || 'Minify'}
        </button>
        <select
          value={indent}
          onChange={(e) => setIndent(Number(e.target.value))}
          style={{ width: 'auto', padding: '7px 10px', fontSize: '13px' }}
          aria-label="Indentation"
        >
          <option value={2}>2 Spaces</option>
          <option value={4}>4 Spaces</option>
        </select>
        <button type="button" className="tab-btn" onClick={() => { setInput(''); setOutput(''); setError(''); }}>
          {d.clearBtn || 'Clear'}
        </button>
      </div>

      {error && <p className="error" style={{ fontSize: '13px', margin: '8px 0' }}>✕ {error}</p>}

      {output && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span className="muted" style={{ fontSize: '13px' }}>✓ Valid JSON</span>
            <button type="button" className="tab-btn" onClick={copy}>
              {copied ? 'Copied!' : (d.copyBtn || 'Copy')}
            </button>
          </div>
          <pre style={{ margin: 0, padding: '12px', borderRadius: '8px', background: 'var(--bg)', border: '1px solid var(--border)', overflowX: 'auto', fontSize: '13px', maxHeight: '320px' }}>
            <code>{output}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
