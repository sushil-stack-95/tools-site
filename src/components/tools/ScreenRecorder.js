'use client';
import { useState, useRef } from 'react';
import { download } from './ui';

export default function ScreenRecorder() {
  const [recording, setRecording] = useState(false);
  const [videoUrl, setVideoUrl] = useState(null);
  const [error, setError] = useState('');
  const recRef = useRef(null);
  const chunksRef = useRef([]);

  async function startRec() {
    setError('');
    setVideoUrl(null);
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setVideoUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
        setRecording(false);
      };
      mr.start();
      recRef.current = mr;
      setRecording(true);
    } catch (e) {
      setError(e.message || 'Screen recording permission denied.');
    }
  }

  const stopRec = () => recRef.current?.stop();

  return (
    <div className="tool">
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button type="button" className="btn" disabled={recording} onClick={startRec}>● Start Screen Recording</button>
        <button type="button" className="tab-btn" disabled={!recording} onClick={stopRec}>■ Stop</button>
      </div>
      {error && <p className="error">{error}</p>}
      {videoUrl && (
        <div>
          <video src={videoUrl} controls style={{ width: '100%', borderRadius: '8px', marginBottom: '10px' }} />
          <button type="button" className="btn" onClick={() => fetch(videoUrl).then((r) => r.blob()).then((b) => download(b, 'recording.webm'))}>
            Download Recording (.webm)
          </button>
        </div>
      )}
    </div>
  );
}
