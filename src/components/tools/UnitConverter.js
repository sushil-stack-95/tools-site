'use client';
import { useState } from 'react';

const GROUPS = {
  length: {
    label: 'Length',
    units: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254 },
  },
  weight: {
    label: 'Weight',
    units: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.45359237, oz: 0.0283495, ton: 1000 },
  },
  data: {
    label: 'Data Storage',
    units: { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3, TB: 1024 ** 4 },
  },
  speed: {
    label: 'Speed',
    units: { 'km/h': 1 / 3.6, 'm/s': 1, mph: 0.44704, knot: 0.514444 },
  },
  temperature: {
    label: 'Temperature',
    units: { C: 1, F: 1, K: 1 },
  },
};

function convertTemp(val, from, to) {
  let c = val;
  if (from === 'F') c = (val - 32) * (5 / 9);
  else if (from === 'K') c = val - 273.15;
  if (to === 'F') return c * (9 / 5) + 32;
  if (to === 'K') return c + 273.15;
  return c;
}

export default function UnitConverter() {
  const [group, setGroup] = useState('length');
  const [from, setFrom] = useState('km');
  const [to, setTo] = useState('mi');
  const [val, setVal] = useState(1);

  const unitKeys = Object.keys(GROUPS[group].units);

  const onGroupChange = (g) => {
    setGroup(g);
    const keys = Object.keys(GROUPS[g].units);
    setFrom(keys[0]);
    setTo(keys[1] || keys[0]);
  };

  const result = group === 'temperature'
    ? convertTemp(val, from, to)
    : (val * GROUPS[group].units[from]) / GROUPS[group].units[to];

  return (
    <div className="tool">
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {Object.entries(GROUPS).map(([k, v]) => (
          <button key={k} type="button" className={`tab-btn ${group === k ? 'active' : ''}`} onClick={() => onGroupChange(k)}>
            {v.label}
          </button>
        ))}
      </div>

      <label className="field">
        <span>Value</span>
        <input type="number" value={val} onChange={(e) => setVal(Number(e.target.value))} />
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <label className="field">
          <span>From</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            {unitKeys.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </label>
        <label className="field">
          <span>To</span>
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            {unitKeys.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </label>
      </div>

      <div className="result">
        <div>
          <span>{val} {from} =</span>
          <strong>{Number.isFinite(result) ? Number(result.toFixed(6)) : '—'} {to}</strong>
        </div>
      </div>
    </div>
  );
}
