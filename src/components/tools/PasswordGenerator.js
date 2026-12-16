'use client';
import { useState } from 'react';

const SETS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  num: '0123456789',
  sym: '!@#$%^&*()-_=+[]{}|;:,.<>?',
};

function generatePassword(length, opts) {
  let pool = '';
  if (opts.upper) pool += SETS.upper;
  if (opts.lower) pool += SETS.lower;
  if (opts.num) pool += SETS.num;
  if (opts.sym) pool += SETS.sym;
  if (!pool) pool = SETS.lower;

  const arr = new Uint32Array(length);
  crypto.getRandomValues(arr);
  return Array.from(arr, (n) => pool[n % pool.length]).join('');
}

export default function PasswordGenerator({ dict }) {
  const d = dict.passwordGenerator || {};
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({ upper: true, lower: true, num: true, sym: true });
  const [password, setPassword] = useState(() => 'Tr7!kP9@mX2#vL5$');
  const [copied, setCopied] = useState(false);

  const regen = (nextLen = length, nextOpts = opts) => {
    setPassword(generatePassword(nextLen, nextOpts));
    setCopied(false);
  };

  const toggle = (k) => {
    const next = { ...opts, [k]: !opts[k] };
    setOpts(next);
    regen(length, next);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const strength = length >= 16 && opts.sym && opts.num ? 'Strong' : length >= 12 ? 'Good' : 'Weak';

  return (
    <div className="tool">
      <div className="result" style={{ marginTop: 0, marginBottom: '12px' }}>
        <div style={{ alignItems: 'center', gap: '8px' }}>
          <code style={{ fontSize: '16px', wordBreak: 'break-all', fontWeight: 600 }}>{password}</code>
          <button type="button" className="btn" onClick={copy} style={{ whiteSpace: 'nowrap' }}>
            {copied ? 'Copied!' : (d.copy || 'Copy')}
          </button>
        </div>
        <div>
          <span>{d.strength || 'Strength'}</span>
          <strong>{strength}</strong>
        </div>
      </div>

      <label className="field">
        <span>{d.length || 'Length'}: {length}</span>
        <input
          type="range"
          min="6"
          max="64"
          value={length}
          onChange={(e) => {
            const v = Number(e.target.value);
            setLength(v);
            regen(v, opts);
          }}
        />
      </label>

      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '14px', fontSize: '14px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <input type="checkbox" checked={opts.upper} onChange={() => toggle('upper')} style={{ width: 'auto' }} /> A-Z
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <input type="checkbox" checked={opts.lower} onChange={() => toggle('lower')} style={{ width: 'auto' }} /> a-z
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <input type="checkbox" checked={opts.num} onChange={() => toggle('num')} style={{ width: 'auto' }} /> 0-9
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <input type="checkbox" checked={opts.sym} onChange={() => toggle('sym')} style={{ width: 'auto' }} /> !@#$
        </label>
      </div>

      <button type="button" className="btn" onClick={() => regen()}>
        {d.generate || 'Generate New Password'}
      </button>
    </div>
  );
}
