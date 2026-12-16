'use client';
import { useEffect } from 'react';

// AdSense approval ke baad NEXT_PUBLIC_ADSENSE_ID set karein aur slot ids daalein.
export default function AdSlot({ slot = '' }) {
  const id = process.env.NEXT_PUBLIC_ADSENSE_ID;
  useEffect(() => {
    if (id && slot) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {}
    }
  }, [id, slot]);

  if (!id || !slot) return null;

  return (
    <div className="ad">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={id}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}