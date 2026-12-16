'use client';
export const inr = (n) => (isFinite(n) ? new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n) : '-');

export function Field({ label, value, onChange, type = 'number', ...rest }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)} {...rest} />
    </label>
  );
}

export function Result({ rows }) {
  return (
    <div className="result">
      {rows.map(([k, v], i) => (
        <div key={i}><span>{k}</span><strong>{v}</strong></div>
      ))}
    </div>
  );
}

export function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export const readImage = (file) =>
  new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = URL.createObjectURL(file);
  });

export const canvasToBlob = (canvas, type, q) => new Promise((res) => canvas.toBlob(res, type, q));