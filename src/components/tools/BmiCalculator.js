'use client';
import { useState } from 'react';
import { Field } from './ui';

export default function BmiCalculator({ dict }) {
  const d = dict.bmiCalculator || {};
  const [unit, setUnit] = useState('metric');
  const [weight, setWeight] = useState(70);
  const [heightCm, setHeightCm] = useState(172);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(8);

  const heightM = unit === 'metric'
    ? heightCm / 100
    : ((heightFt * 12) + heightIn) * 0.0254;
  const weightKg = unit === 'metric' ? weight : weight * 0.45359237;
  const bmi = heightM > 0 ? weightKg / (heightM * heightM) : 0;

  let category = 'Normal';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal (Healthy)';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  const minHealthyKg = heightM > 0 ? (18.5 * heightM * heightM).toFixed(1) : '0';
  const maxHealthyKg = heightM > 0 ? (24.9 * heightM * heightM).toFixed(1) : '0';

  return (
    <div className="tool">
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button type="button" className={`tab-btn ${unit === 'metric' ? 'active' : ''}`} onClick={() => setUnit('metric')}>
          Metric (kg / cm)
        </button>
        <button type="button" className={`tab-btn ${unit === 'imperial' ? 'active' : ''}`} onClick={() => setUnit('imperial')}>
          Imperial (lb / ft-in)
        </button>
      </div>

      <Field label={unit === 'metric' ? (d.weightKg || 'Weight (kg)') : (d.weightLb || 'Weight (lb)')} value={weight} onChange={setWeight} />
      {unit === 'metric' ? (
        <Field label={d.heightCm || 'Height (cm)'} value={heightCm} onChange={setHeightCm} />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <Field label={d.feet || 'Feet'} value={heightFt} onChange={setHeightFt} />
          <Field label={d.inches || 'Inches'} value={heightIn} onChange={setHeightIn} />
        </div>
      )}

      <div className="result">
        <div><span>{d.yourBmi || 'Your BMI'}</span><strong>{bmi.toFixed(1)}</strong></div>
        <div><span>{d.category || 'Category'}</span><strong>{category}</strong></div>
        <div><span>{d.healthyRange || 'Healthy Weight Range'}</span><strong>{minHealthyKg} – {maxHealthyKg} kg</strong></div>
      </div>
    </div>
  );
}
