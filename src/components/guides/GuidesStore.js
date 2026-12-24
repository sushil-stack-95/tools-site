'use client';
import { useState, useMemo, useEffect } from 'react';

export default function GuidesStore({ lang, categories, guides: initialGuides }) {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const [guides, setGuides] = useState(initialGuides);
  const [activeOffer, setActiveOffer] = useState(null);

  useEffect(() => {
    fetch('/api/guides-config')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.guides)) setGuides(data.guides);
        if (data.activeOffer && data.activeOffer !== 'none' && Array.isArray(data.offers)) {
          const found = data.offers.find((o) => o.id === data.activeOffer);
          if (found) setActiveOffer(found);
        } else {
          setActiveOffer(null);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      if (activeCat !== 'all' && g.cat !== activeCat) return false;
      if (!q) return true;
      const t = (g[lang]?.title || g.en.title).toLowerCase();
      const d = (g[lang]?.desc || g.en.desc).toLowerCase();
      return t.includes(q) || d.includes(q);
    });
  }, [guides, lang, query, activeCat]);

  return (
    <>
      {activeOffer && (
        <div
          style={{
            marginTop: '12px',
            padding: '10px 16px',
            borderRadius: '10px',
            background: 'linear-gradient(90deg, #1a73e8, #7c3aed)',
            color: '#ffffff',
            textAlign: 'center',
            fontWeight: 600,
            fontSize: '14px',
          }}
        >
          {lang === 'hi' ? activeOffer.bannerHi : activeOffer.bannerEn}
        </div>
      )}
      <section className="hero">
        <span className="hero-badge">
          {lang === 'hi' ? 'इंस्टेंट PDF डाउनलोड • UPI / Razorpay' : 'Instant PDF Download • UPI / Razorpay'}
        </span>
        <h1>{lang === 'hi' ? 'क्रिएटर और अर्निंग PDF गाइड्स' : 'Creator & Earning PDF Guides'}</h1>
        <p className="hero-subtitle">
          {lang === 'hi'
            ? 'YouTube, Instagram Reels, AI, फ्रीलांसिंग और फाइनेंस के लिए प्रैक्टिकल स्टेप-बाय-स्टेप गाइड्स।'
            : 'Practical step-by-step PDF guides for YouTube, Instagram Reels, AI, freelancing, and personal finance.'}
        </p>
        <div className="search-wrap">
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'hi' ? 'गाइड खोजें (जैसे Reels, YouTube, ChatGPT)...' : 'Search guides (e.g. Reels, YouTube, ChatGPT)...'}
          />
        </div>
      </section>

      <div className="category-tabs" role="tablist">
        <button
          type="button"
          className={`tab-btn ${activeCat === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCat('all')}
        >
          {lang === 'hi' ? 'सभी गाइड्स' : 'All Guides'} ({guides.length})
        </button>
        {Object.entries(categories).map(([key, c]) => (
          <button
            key={key}
            type="button"
            className={`tab-btn ${activeCat === key ? 'active' : ''}`}
            onClick={() => setActiveCat(key)}
          >
            {c.icon} {c[lang] || c.en}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((g) => {
          const catInfo = categories[g.cat];
          const title = g[lang]?.title || g.en.title;
          const desc = g[lang]?.desc || g.en.desc;
          const mrp = g.mrp || g.price * 3;
          const showOffer = activeOffer && mrp > g.price;
          return (
            <div key={g.id} className="card tool-card" style={{ justifyContent: 'space-between' }}>
              <div>
                <div className="card-top" style={{ marginBottom: '8px' }}>
                  <span className="card-icon" aria-hidden="true">{catInfo?.icon || '📘'}</span>
                  <span className="card-cat" style={{ fontWeight: 700, color: 'var(--brand)' }}>
                    {showOffer && (
                      <s style={{ color: 'var(--muted)', fontWeight: 400, marginRight: '6px' }}>₹{mrp}</s>
                    )}
                    ₹{g.price}
                  </span>
                </div>
                <strong className="card-title" style={{ display: 'block', marginBottom: '6px' }}>{title}</strong>
                <p className="card-desc">{desc}</p>
              </div>
              <a
                href={g.paymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ marginTop: '12px', textAlign: 'center', display: 'block' }}
              >
                {lang === 'hi' ? `₹${g.price} में खरीदें →` : `Buy PDF (₹${g.price}) →`}
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
}
