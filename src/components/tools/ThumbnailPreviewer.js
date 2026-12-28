'use client';
import { useState } from 'react';

export default function ThumbnailPreviewer() {
  const [title, setTitle] = useState('How I Built 45 Free Online Tools in 1 Week!');
  const [channel, setChannel] = useState('ToolDesk Official');
  const [imgUrl, setImgUrl] = useState(null);
  const [dark, setDark] = useState(false);

  return (
    <div className="tool">
      <label className="field"><span>Upload Thumbnail (16:9)</span><input type="file" accept="image/*" onChange={(e) => e.target.files[0] && setImgUrl(URL.createObjectURL(e.target.files[0]))} /></label>
      <label className="field"><span>Video Title</span><input type="text" value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      <label className="field"><span>Channel Name</span><input type="text" value={channel} onChange={(e) => setChannel(e.target.value)} /></label>
      <button type="button" className="tab-btn" onClick={() => setDark((d) => !d)} style={{ marginBottom: '12px' }}>
        {dark ? '☀️ Light YouTube Preview' : '🌙 Dark YouTube Preview'}
      </button>

      <div style={{ maxWidth: '340px', padding: '12px', borderRadius: '12px', background: dark ? '#0f0f0f' : '#ffffff', color: dark ? '#ffffff' : '#0f0f0f', border: '1px solid var(--border)' }}>
        <div style={{ aspectRatio: '16/9', background: '#1e293b', borderRadius: '10px', overflow: 'hidden', display: 'grid', placeItems: 'center', marginBottom: '10px', color: '#94a3b8' }}>
          {imgUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imgUrl} alt="Thumbnail preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : '16:9 Thumbnail Preview'}
        </div>
        <div style={{ fontWeight: 600, fontSize: '14px', lineHeight: 1.35, marginBottom: '4px' }}>{title}</div>
        <div style={{ fontSize: '12px', opacity: 0.7 }}>{channel} • 12K views • 2 hours ago</div>
      </div>
    </div>
  );
}
