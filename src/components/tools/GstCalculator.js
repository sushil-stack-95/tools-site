'use client';
import { useState } from 'react';
import { Field, Result, inr } from './ui';

export default function GstCalculator({ dict }) {
  const [amt, setAmt] = useState(1000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState('add');
  const gst = mode === 'add' ? (amt * rate) / 100 : amt - amt * (100 / (100 + rate));
  const base = mode === 'add' ? amt : amt - gst;
  const total = mode === 'add' ? amt + gst : amt;
  return (
    <div className="tool">
      <label className="field"><span>{dict.gst?.mode || 'Mode'}</span>
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="add">{dict.gst?.addGst || 'Add GST (Exclusive)'}</option>
          <option value="remove">{dict.gst?.removeGst || 'Remove GST (Inclusive)'}</option>
        </select>
      </label>
      <Field label={dict.gst?.amount || 'Amount (Rs)'} value={amt} onChange={setAmt} />
      <label className="field"><span>{dict.gst?.gstRate || 'GST Rate'}</span>
        <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
          {[0.25, 3, 5, 12, 18, 28].map((x) => <option key={x} value={x}>{x}%</option>)}
        </select>
      </label>
      <Result rows={[
        [dict.gst?.baseAmount || 'Base Amount', 'Rs ' + base.toFixed(2)],
        [dict.gst?.cgst || 'CGST', 'Rs ' + (gst / 2).toFixed(2)],
        [dict.gst?.sgst || 'SGST', 'Rs ' + (gst / 2).toFixed(2)],
        [dict.gst?.totalGst || 'Total GST', 'Rs ' + gst.toFixed(2)],
        [dict.gst?.finalAmount || 'Final Amount', 'Rs ' + total.toFixed(2)]
      ]} />
    </div>
  );
}