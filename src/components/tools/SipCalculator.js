'use client';
import { useState } from 'react';
import { Field, Result, inr } from './ui';

export default function SipCalculator({ dict }) {
  const [m, setM] = useState(5000);
  const [r, setR] = useState(12);
  const [y, setY] = useState(10);
  const i = r / 12 / 100, n = y * 12;
  const fv = i === 0 ? m * n : m * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  const invested = m * n;
  return (
    <div className="tool">
      <Field label={dict.sip?.monthlyInvestment || 'Monthly Investment (Rs)'} value={m} onChange={setM} />
      <Field label={dict.sip?.expectedReturn || 'Expected Return (% per year)'} value={r} onChange={setR} />
      <Field label={dict.sip?.timePeriod || 'Time Period (years)'} value={y} onChange={setY} />
      <Result rows={[
        [dict.sip?.investedAmount || 'Invested Amount', 'Rs ' + inr(invested)],
        [dict.sip?.estimatedReturns || 'Estimated Returns', 'Rs ' + inr(fv - invested)],
        [dict.sip?.totalValue || 'Total Value', 'Rs ' + inr(fv)]
      ]} />
    </div>
  );
}