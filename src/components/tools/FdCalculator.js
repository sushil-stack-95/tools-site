'use client';
import { useState } from 'react';
import { Field, Result, inr } from './ui';

export default function FdCalculator({ dict }) {
  const [p, setP] = useState(100000);
  const [r, setR] = useState(7);
  const [y, setY] = useState(5);
  const [freq, setFreq] = useState(4);
  const maturity = p * Math.pow(1 + r / 100 / freq, freq * y);
  return (
    <div className="tool">
      <Field label={dict.fd?.depositAmount || 'Deposit Amount (Rs)'} value={p} onChange={setP} />
      <Field label={dict.fd?.interestRate || 'Interest Rate (% per year)'} value={r} onChange={setR} />
      <Field label={dict.fd?.tenure || 'Tenure (years)'} value={y} onChange={setY} />
      <label className="field"><span>{dict.fd?.compounding || 'Compounding'}</span>
        <select value={freq} onChange={(e) => setFreq(Number(e.target.value))}>
          <option value={12}>{dict.fd?.monthly || 'Monthly'}</option>
          <option value={4}>{dict.fd?.quarterly || 'Quarterly'}</option>
          <option value={2}>{dict.fd?.halfYearly || 'Half-Yearly'}</option>
          <option value={1}>{dict.fd?.yearly || 'Yearly'}</option>
        </select>
      </label>
      <Result rows={[
        [dict.fd?.invested || 'Invested', 'Rs ' + inr(p)],
        [dict.fd?.interestEarned || 'Interest Earned', 'Rs ' + inr(maturity - p)],
        [dict.fd?.maturityAmount || 'Maturity Amount', 'Rs ' + inr(maturity)]
      ]} />
    </div>
  );
}