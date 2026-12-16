'use client';
import { useState } from 'react';
import { Field, Result } from './ui';

export default function AgeCalculator({ dict }) {
  const [dob, setDob] = useState('2000-01-01');
  const birth = new Date(dob), now = new Date();
  let y = now.getFullYear() - birth.getFullYear();
  let m = now.getMonth() - birth.getMonth();
  let d = now.getDate() - birth.getDate();
  if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  const valid = !isNaN(birth) && birth <= now;
  const days = Math.floor((now - birth) / 86400000);
  const dct = dict.ageCalculator || {};
  return (
    <div className="tool">
      <Field label={dct.dateOfBirth || 'Date of Birth'} type="date" value={dob} onChange={setDob} />
      {valid ? <Result rows={[
        [dct.age || 'Age', `${y} saal, ${m} mahine, ${d} din`],
        [dct.totalDays || 'Total Days', days.toLocaleString('en-IN')]
      ]} /> : <p className="error">{dct.error || 'Please enter a valid date.'}</p>}
    </div>
  );
}