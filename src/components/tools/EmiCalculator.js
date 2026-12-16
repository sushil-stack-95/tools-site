'use client';
import { useState } from 'react';
import { Field, Result, inr } from './ui';

export default function EmiCalculator({ dict }) {
  const [p, setP] = useState(1000000);
  const [r, setR] = useState(8.5);
  const [y, setY] = useState(20);
  const i = r / 12 / 100, n = y * 12;
  const emi = i === 0 ? p / n : (p * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
  const total = emi * n;
  return (
    <div className="tool">
      <Field label={dict.emi?.loanAmount || 'Loan Amount (Rs)'} value={p} onChange={setP} />
      <Field label={dict.emi?.interestRate || 'Interest Rate (% per year)'} value={r} onChange={setR} />
      <Field label={dict.emi?.tenure || 'Tenure (years)'} value={y} onChange={setY} />
      <Result rows={[
        [dict.emi?.monthlyEmi || 'Monthly EMI', 'Rs ' + inr(emi)],
        [dict.emi?.totalInterest || 'Total Interest', 'Rs ' + inr(total - p)],
        [dict.emi?.totalPayment || 'Total Payment', 'Rs ' + inr(total)]
      ]} />
    </div>
  );
}