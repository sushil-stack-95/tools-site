'use client';
import { useState } from 'react';

export default function WordCounter({ dict }) {
  const [text, setText] = useState('');
  const d = dict.wordCounter || {};

  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, '').length;
  const sentences = trimmed ? trimmed.split(/[.!?।]+/).filter((s) => s.trim()).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n+/).filter((p) => p.trim()).length : 0;
  const readMins = Math.max(0, Math.ceil(words / 200));

  return (
    <div className="tool">
      <label className="field">
        <span>{d.inputLabel || 'Enter or Paste Text'}</span>
        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={d.placeholder || 'Type or paste your text here...'}
        />
      </label>

      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
        <button type="button" className="tab-btn" onClick={() => setText(text.toUpperCase())}>UPPERCASE</button>
        <button type="button" className="tab-btn" onClick={() => setText(text.toLowerCase())}>lowercase</button>
        <button
          type="button"
          className="tab-btn"
          onClick={() => setText(text.replace(/\b\w/g, (c) => c.toUpperCase()))}
        >
          Title Case
        </button>
        <button type="button" className="tab-btn" onClick={() => setText('')}>{d.clear || 'Clear'}</button>
      </div>

      <div className="result">
        <div><span>{d.words || 'Words'}</span><strong>{words}</strong></div>
        <div><span>{d.chars || 'Characters'}</span><strong>{chars}</strong></div>
        <div><span>{d.charsNoSpace || 'Characters (no spaces)'}</span><strong>{charsNoSpace}</strong></div>
        <div><span>{d.sentences || 'Sentences'}</span><strong>{sentences}</strong></div>
        <div><span>{d.paragraphs || 'Paragraphs'}</span><strong>{paragraphs}</strong></div>
        <div><span>{d.readingTime || 'Reading Time'}</span><strong>~{readMins} min</strong></div>
      </div>
    </div>
  );
}
