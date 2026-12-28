'use client';
import { useState } from 'react';
import { Field, inr } from './ui';

export default function SalaryCalculator() {
  const [ctc, setCtc] = useState(1200000);
  const [bonusPct, setBonusPct] = useState(10);
  const [pfMonthly, setPfMonthly] = useState(1800);
  const [profTax, setProfTax] = useState(200);

  const annualBonus = (ctc * bonusPct) / 100;
  const fixedAnnual = Math.max(0, ctc - annualBonus);
  const monthlyGross = fixedAnnual / 12;
  const monthlyInHand = Math.max(0, monthlyGross - pfMonthly - profTax);

  return (
    <div className="tool">
      <Field label="Annual CTC (₹)" value={ctc} onChange={setCtc} />
      <Field label="Variable / Bonus (%)" value={bonusPct} onChange={setBonusPct} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <Field label="Monthly PF (₹)" value={pfMonthly} onChange={setPfMonthly} />
        <Field label="Professional Tax (₹/mo)" value={profTax} onChange={setProfTax} />
      </div>
      <div className="result">
        <div><span>Monthly In-Hand (approx.)</span><strong>{inr(monthlyInHand)}</strong></div>
        <div><span>Monthly Gross</span><strong>{inr(monthlyGross)}</strong></div>
        <div><span>Annual Bonus</span><strong>{inr(annualBonus)}</strong></div>
      </div>
    </div>
  );
}
