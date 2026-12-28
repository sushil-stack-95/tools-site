'use client';
import { useState } from 'react';

const MAP = {
  'k': 'ा', 'K': 'ा', 'h': 'ी', 'H': 'ी', 'q': 'ु', 'Q': 'ू', 's': 'े', 'S': 'ै',
  'a': 'ं', 'A': '।', 'd': 'क', 'D': 'क्', 'x': 'ग', 'X': 'ग्', 'p': 'च', 'P': 'च्',
  't': 'ज', 'T': 'ज्', 'r': 'त', 'R': 'त्', 'n': 'द', 'N': 'द्', 'u': 'न', 'U': 'न्',
  'i': 'प', 'I': 'प्', 'c': 'ब', 'C': 'ब्', 'e': 'म', 'E': 'म्', ';': 'य', 'j': 'र',
  'y': 'ल', 'Y': 'ल्', 'o': 'व', 'O': 'व्', 'l': 'स', 'L': 'स्', 'g': 'ह', 'G': 'ह्',
  'v': 'अ', 'b': 'इ', 'm': 'उ', 'w': 'ए', 'f': 'ि', 'z': '्र', '~': '्', ' ': ' ',
};

export default function KrutiDevConverter() {
  const [input, setInput] = useState('jkgqy');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const toUnicode = () => {
    const res = input.split('').map((ch) => MAP[ch] ?? ch).join('');
    setOutput(res);
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="tool">
      <label className="field">
        <span>Paste Kruti Dev Text</span>
        <textarea rows={4} value={input} onChange={(e) => setInput(e.target.value)} placeholder="jkgqy" />
      </label>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button type="button" className="btn" onClick={toUnicode}>Convert to Unicode (हिन्दी)</button>
        <button type="button" className="tab-btn" onClick={() => { setInput(''); setOutput(''); }}>Clear</button>
      </div>
      {output && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span className="muted" style={{ fontSize: '13px' }}>Unicode Hindi</span>
            <button type="button" className="tab-btn" onClick={copy}>{copied ? 'Copied!' : 'Copy'}</button>
          </div>
          <textarea rows={4} value={output} onChange={(e) => setOutput(e.target.value)} />
        </div>
      )}
    </div>
  );
}
