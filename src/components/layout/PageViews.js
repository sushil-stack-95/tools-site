'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function PageViews({ lang }) {
  const pathname = usePathname();
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    if (!pathname) return;
    let cancelled = false;
    fetch('/api/views', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: pathname }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.pageViews === 'number') {
          setCounts(data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  if (!counts) return null;

  const fmt = (n) => n.toLocaleString(lang === 'hi' ? 'en-IN' : 'en-US');

  return (
    <span className="muted" style={{ fontSize: '13px' }}>
      👁️ {fmt(counts.pageViews)} {lang === 'hi' ? 'पेज व्यूज़' : 'page views'} • {fmt(counts.totalViews)} {lang === 'hi' ? 'कुल विज़िट' : 'total visits'}
    </span>
  );
}
