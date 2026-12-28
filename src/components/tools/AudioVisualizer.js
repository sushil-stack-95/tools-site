'use client';
import { useState, useRef } from 'react';

export default function AudioVisualizer() {
  const [file, setFile] = useState(null);
  const [playing, setPlaying] = useState(false);
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const animRef = useRef(0);

  const start = async () => {
    if (!file || !audioRef.current || !canvasRef.current) return;
    const audio = audioRef.current;
    if (!audio.src) audio.src = URL.createObjectURL(file);

    const ctxAudio = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctxAudio.createMediaElementSource(audio);
    const analyser = ctxAudio.createAnalyser();
    analyser.fftSize = 128;
    src.connect(analyser);
    analyser.connect(ctxAudio.destination);

    const data = new Uint8Array(analyser.frequencyBinCount);
    const c = canvasRef.current;
    const ctx = c.getContext('2d');

    const draw = () => {
      analyser.getByteFrequencyData(data);
      ctx.fillStyle = '#050814';
      ctx.fillRect(0, 0, c.width, c.height);
      const barW = c.width / data.length;
      for (let i = 0; i < data.length; i++) {
        const h = (data[i] / 255) * (c.height * 0.85);
        ctx.fillStyle = `hsl(${200 + i * 2}, 90%, 60%)`;
        ctx.fillRect(i * barW, c.height - h, barW - 2, h);
      }
      animRef.current = requestAnimationFrame(draw);
    };

    await audio.play();
    setPlaying(true);
    draw();
  };

  return (
    <div className="tool">
      <label className="field"><span>Select Audio File (MP3 / WAV)</span><input type="file" accept="audio/*" onChange={(e) => setFile(e.target.files[0])} /></label>
      <audio ref={audioRef} controls style={{ width: '100%', marginBottom: '10px' }} onEnded={() => { cancelAnimationFrame(animRef.current); setPlaying(false); }} />
      <canvas ref={canvasRef} width={560} height={220} style={{ width: '100%', borderRadius: '8px', background: '#050814', marginBottom: '10px', display: 'block' }} />
      <button type="button" className="btn" disabled={!file || playing} onClick={start}>
        {playing ? 'Visualizing...' : '▶ Play & Visualize'}
      </button>
    </div>
  );
}
