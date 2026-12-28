'use client';
import { useState } from 'react';

export default function DiffChecker() {
  const [left, setLeft] = useState('Hello ToolDesk\nLine 2\nLine 3');
  const [right, setRight] = useState('Hello OnlineToolDesk\nLine 2\nLine 4');

  const lLines = left.split('\n');
  const rLines = right.split('\n');
  const max = Math.max(lLines.length, rLines.length);

  return (
    <div className="tool" style={{ maxWidth: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
        <label className="field" style={{ marginBottom: 0 }}><span>Original Text</span><textarea rows={6} value={left} onChange={(e) => setLeft(e.target.value)} style={{ fontFamily: 'monospace', fontSize: '12px' }} /></label>
        <label className="field" style={{ marginBottom: 0 }}><span>Modified Text</span><textarea rows={6} value={right} onChange={(e) => setRight(e.target.value)} style={{ fontFamily: 'monospace', fontSize: '12px' }} /></label>
      </div>
      <div style={{ border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden', fontFamily: 'monospace', fontSize: '12px' }}>
        {Array.from({ length: max }, (_, i) => {
          const a = lLines[i] ?? '';
          const b = rLines[i] ?? '';
          const same = a === b;
          return (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr 1fr', borderTop: i ? '1px solid var(--border)' : 'none', background: same ? 'transparent' : 'rgba(239,68,68,0.08)' }}>
              <span style={{ padding: '4px 6px', color: 'var(--muted)' }}>{i + 1}</span>
              <span style={{ padding: '4px 8px', borderLeft: '1px solid var(--border)' }}>{a}</span>
              <span style={{ padding: '4px 8px', borderLeft: '1px solid var(--border)', background: same ? 'transparent' : 'rgba(34,197,94,0.08)' }}>{b}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
