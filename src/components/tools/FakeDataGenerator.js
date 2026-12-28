'use client';
import { useState } from 'react';
import { download } from './ui';

const FIRST = ['Aarav', 'Vivaan', 'Aditya', 'Priya', 'Ananya', 'Rohan', 'Neha', 'Sushil', 'Vikram', 'Kavya'];
const LAST = ['Sharma', 'Verma', 'Patel', 'Singh', 'Gupta', 'Kumar', 'Mehta', 'Nair', 'Joshi', 'Reddy'];
const CITIES = ['New Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Pune', 'Jaipur', 'Lucknow', 'Ahmedabad'];

export default function FakeDataGenerator() {
  const [count, setCount] = useState(5);
  const [fmt, setFmt] = useState('json');
  const [output, setOutput] = useState('');

  const generate = () => {
    const rows = Array.from({ length: Math.min(100, Math.max(1, count)) }, (_, i) => {
      const fn = FIRST[Math.floor(Math.random() * FIRST.length)];
      const ln = LAST[Math.floor(Math.random() * LAST.length)];
      const city = CITIES[Math.floor(Math.random() * CITIES.length)];
      return {
        id: i + 1,
        name: `${fn} ${ln}`,
        email: `${fn.toLowerCase()}.${ln.toLowerCase()}${i + 1}@example.com`,
        phone: `+91 98${Math.floor(10000000 + Math.random() * 89999999)}`,
        city,
      };
    });
    if (fmt === 'csv') {
      const header = 'id,name,email,phone,city';
      const body = rows.map((r) => `${r.id},"${r.name}","${r.email}","${r.phone}","${r.city}"`).join('\n');
      setOutput(`${header}\n${body}`);
    } else {
      setOutput(JSON.stringify(rows, null, 2));
    }
  };

  return (
    <div className="tool">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <label className="field"><span>Rows (1–100)</span><input type="number" min="1" max="100" value={count} onChange={(e) => setCount(Number(e.target.value))} /></label>
        <label className="field">
          <span>Format</span>
          <select value={fmt} onChange={(e) => setFmt(e.target.value)}>
            <option value="json">JSON</option>
            <option value="csv">CSV</option>
          </select>
        </label>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button type="button" className="btn" onClick={generate}>Generate Test Data</button>
        {output && (
          <button type="button" className="tab-btn" onClick={() => download(new Blob([output], { type: 'text/plain' }), `fake-data.${fmt}`)}>
            Download .{fmt.toUpperCase()}
          </button>
        )}
      </div>
      {output && <textarea rows={8} readOnly value={output} style={{ fontFamily: 'monospace', fontSize: '12px' }} />}
    </div>
  );
}
