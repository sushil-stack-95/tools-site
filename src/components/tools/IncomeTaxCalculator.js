'use client';
import { useState } from 'react';
import { Field, Result, inr } from './ui';

// NEW REGIME slabs (FY 2025-26 onwards as per Budget 2025).
// IMPORTANT: publish karne se pehle incometax.gov.in se current slabs verify karein.
const SLABS = [[400000, 0], [800000, 0.05], [1200000, 0.1], [1600000, 0.15], [2000000, 0.2], [2400000, 0.25], [Infinity, 0.3]];
const STD_DEDUCTION = 75000;
const REBATE_LIMIT = 1200000;

function calcTax(taxable) {
  let tax = 0, prev = 0;
  for (const [limit, rate] of SLABS) {
    if (taxable > prev) tax += (Math.min(taxable, limit) - prev) * rate;
    prev = limit;
  }
  return tax;
}

export default function IncomeTaxCalculator({ dict }) {
  const [income, setIncome] = useState(1500000);
  const [salaried, setSalaried] = useState(true);
  const taxable = Math.max(0, income - (salaried ? STD_DEDUCTION : 0));
  let tax = calcTax(taxable);
  if (taxable <= REBATE_LIMIT) tax = 0; // Section 87A rebate (marginal relief ignored)
  const cess = tax * 0.04;
  return (
    <div className="tool">
      <Field label={dict.incomeTax?.annualIncome || 'Annual Income (Rs)'} value={income} onChange={setIncome} />
      <label className="field"><span>{dict.incomeTax?.salaried || 'Salaried?'}</span>
        <select value={salaried ? 'y' : 'n'} onChange={(e) => setSalaried(e.target.value === 'y')}>
          <option value="y">{dict.incomeTax?.yesSalaried || 'Yes (Standard Deduction applies)'}</option>
          <option value="n">{dict.incomeTax?.noSalaried || 'No'}</option>
        </select>
      </label>
      <Result rows={[
        [dict.incomeTax?.taxableIncome || 'Taxable Income', 'Rs ' + inr(taxable)],
        [dict.incomeTax?.tax || 'Tax', 'Rs ' + inr(tax)],
        [dict.incomeTax?.cess || 'Cess (4%)', 'Rs ' + inr(cess)],
        [dict.incomeTax?.totalTax || 'Total Tax', 'Rs ' + inr(tax + cess)]
      ]} />
      <p className="muted">{dict.incomeTax?.disclaimer || 'Estimate only. Surcharge and marginal relief not included.'}</p>
    </div>
  );
}