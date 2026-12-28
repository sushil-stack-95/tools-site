'use client';
import { useState } from 'react';

async function deriveKey(password, salt) {
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export default function TextEncryptor() {
  const [text, setText] = useState('');
  const [password, setPassword] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  async function encrypt() {
    setError('');
    try {
      if (!text || !password) throw new Error('Enter both text and password.');
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(password, salt);
      const enc = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text));
      const combined = new Uint8Array(salt.length + iv.length + enc.byteLength);
      combined.set(salt, 0);
      combined.set(iv, 16);
      combined.set(new Uint8Array(enc), 28);
      setOutput(btoa(String.fromCharCode(...combined)));
    } catch (e) {
      setError(e.message || 'Encryption failed');
    }
  }

  async function decrypt() {
    setError('');
    try {
      if (!text || !password) throw new Error('Paste encrypted text and enter password.');
      const raw = Uint8Array.from(atob(text.trim()), (c) => c.charCodeAt(0));
      const salt = raw.slice(0, 16);
      const iv = raw.slice(16, 28);
      const data = raw.slice(28);
      const key = await deriveKey(password, salt);
      const dec = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
      setOutput(new TextDecoder().decode(dec));
    } catch {
      setError('Decryption failed. Wrong password or corrupted text.');
    }
  }

  return (
    <div className="tool">
      <label className="field"><span>Text or Encrypted String</span><textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} /></label>
      <label className="field"><span>Secret Password</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button type="button" className="btn" onClick={encrypt}>🔒 Encrypt (AES-256)</button>
        <button type="button" className="tab-btn" onClick={decrypt}>🔓 Decrypt</button>
      </div>
      {error && <p className="error">{error}</p>}
      {output && <textarea rows={4} readOnly value={output} />}
    </div>
  );
}
