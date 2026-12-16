'use client';
import { useState } from 'react';

function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return {
    r: parseInt(c.slice(0, 2), 16),
    g: parseInt(c.slice(2, 4), 16),
    b: parseInt(c.slice(4, 6), 16),
  };
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

export default function ColorPicker() {
  const [hex, setHex] = useState('#1a73e8');
  const [copied, setCopied] = useState('');

  const { r, g, b } = hexToRgb(hex);
  const rgbStr = `rgb(${r}, ${g}, ${b})`;
  const hslStr = rgbToHsl(r, g, b);

  const copy = async (val, label) => {
    await navigator.clipboard.writeText(val);
    setCopied(label);
    setTimeout(() => setCopied(''), 1200);
  };

  return (
    <div className="tool">
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
        <input
          type="color"
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          style={{ width: '72px', height: '72px', padding: '4px', cursor: 'pointer' }}
        />
        <div style={{ flex: 1, height: '72px', borderRadius: '10px', background: hex, border: '1px solid var(--border)' }} />
      </div>

      <div className="result">
        {[
          ['HEX', hex.toUpperCase()],
          ['RGB', rgbStr],
          ['HSL', hslStr],
        ].map(([label, val]) => (
          <div key={label} style={{ alignItems: 'center' }}>
            <span><strong>{label}:</strong> <code>{val}</code></span>
            <button type="button" className="tab-btn" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => copy(val, label)}>
              {copied === label ? 'Copied!' : 'Copy'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
