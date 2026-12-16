'use client';
import { useState } from 'react';
import { Field, Result } from './ui';

export default function PercentageCalculator({ dict }) {
  const [a, setA] = useState(20), [b, setB] = useState(500);
  const [c, setC] = useState(50), [d, setD] = useState(200);
  const [e, setE] = useState(100), [f, setF] = useState(125);
  const dct = dict.percentageCalculator || {};
  return (
    <div>
      <div className="tool">
        <h3>{dct.percentOf?.replace('{percent}', a).replace('{number}', b) || `${a}% of {b} is?`}</h3>
        <Field label={dct.percent || 'Percentage (%)'} value={a} onChange={setA} />
        <Field label={dct.number || 'Number'} value={b} onChange={setB} />
        <Result rows={[['Answer', ((a / 100) * b).toFixed(2)]]} />
      </div>
      <div className="tool">
        <h3>{dct.whatPercent?.replace('{value}', c).replace('{total}', d) || `${c} is what % of {d}?`}</h3>
        <Field label={dct.value || 'Value'} value={c} onChange={setC} />
        <Field label={dct.total || 'Total'} value={d} onChange={setD} />
        <Result rows={[['Answer', d ? ((c / d) * 100).toFixed(2) + '%' : '-']]} />
      </div>
      <div className="tool">
        <h3>{dct.increaseDecrease || 'Percentage Increase / Decrease'}</h3>
        <Field label={dct.oldValue || 'Old Value'} value={e} onChange={setE} />
        <Field label={dct.newValue || 'New Value'} value={f} onChange={setF} />
        <Result rows={[['Change', e ? (((f - e) / e) * 100).toFixed(2) + '%' : '-']]} />
      </div>
    </div>
  );
}