'use client';
import { useState } from 'react';
import { Field, Result, inr } from './ui';

export default function PpfCalculator({ dict }) {
  const [d, setD] = useState(150000);
  const [r, setR] = useState(7.1);
  const [y, setY] = useState(15);
  let bal = 0;
  for (let k = 0; k < y; k++) bal = (bal + d) * (1 + r / 100);
  const invested = d * y;
  return (
    <div className="tool">
      <Field label={dict.ppf?.yearlyDeposit || 'Yearly Deposit (Rs, max 1,50,000)'} value={d} onChange={setD} max={150000} />
      <Field label={dict.ppf?.interestRate || 'Interest Rate (% per year)'} value={r} onChange={setR} />
      <Field label={dict.ppf?.tenure || 'Tenure (years, min 15)'} value={y} onChange={setY} min={15} />
      <Result rows={[
        [dict.ppf?.totalInvested || 'Total Invested', 'Rs ' + inr(invested)],
        [dict.ppf?.totalInterest || 'Total Interest', 'Rs ' + inr(bal - invested)],
        [dict.ppf?.maturityAmount || 'Maturity Amount', 'Rs ' + inr(bal)]
      ]} />
    </div>
  );
}