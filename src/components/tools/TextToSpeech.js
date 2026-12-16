'use client';
import { useState } from 'react';

export default function TextToSpeech() {
  const [text, setText] = useState('Welcome to ToolDesk! Type or paste any English or Hindi text to listen.');
  const [lang, setLang] = useState('en-US');
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [speaking, setSpeaking] = useState(false);

  const speak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    u.pitch = pitch;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  };

  const stop = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  return (
    <div className="tool">
      <label className="field">
        <span>Enter Text (English or हिन्दी)</span>
        <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} />
      </label>

      <label className="field">
        <span>Language / Accent</span>
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          <option value="en-US">English (US)</option>
          <option value="en-IN">English (India)</option>
          <option value="en-GB">English (UK)</option>
          <option value="hi-IN">हिन्दी (Hindi - India)</option>
        </select>
      </label>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <label className="field">
          <span>Speed: {rate}x</span>
          <input type="range" min="0.5" max="2" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
        </label>
        <label className="field">
          <span>Pitch: {pitch}</span>
          <input type="range" min="0.5" max="2" step="0.1" value={pitch} onChange={(e) => setPitch(Number(e.target.value))} />
        </label>
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button type="button" className="btn" onClick={speak}>{speaking ? 'Speaking...' : '▶ Speak'}</button>
        <button type="button" className="tab-btn" onClick={stop}>■ Stop</button>
      </div>
    </div>
  );
}
