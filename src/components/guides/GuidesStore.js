'use client';
import { useState, useMemo, useEffect } from 'react';

export default function GuidesStore({ lang, categories, guides: initialGuides }) {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const [guides, setGuides] = useState(initialGuides);
  const [activeOffer, setActiveOffer] = useState(null);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [payStatus, setPayStatus] = useState('');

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
              <button
                type="button"
                className="btn"
                style={{ marginTop: '12px', textAlign: 'center', display: 'block', width: '100%' }}
                onClick={() => {
                  setSelectedGuide(g);
                  setPayStatus('');
                }}
              >
                {lang === 'hi' ? `₹${g.price} में खरीदें →` : `Buy PDF (₹${g.price}) →`}
              </button>
            </div>
          );
        })}
      </div>

      {selectedGuide && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedGuide(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 100,
          }}
        >
          <div
            className="card"
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: '440px', padding: '20px', position: 'relative' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <strong style={{ fontSize: '17px' }}>
                {lang === 'hi' ? 'PDF गाइड चेकआउट' : 'PDF Guide Checkout'}
              </strong>
              <button type="button" className="tab-btn" onClick={() => setSelectedGuide(null)} style={{ padding: '4px 10px' }}>✕</button>
            </div>

            <p style={{ margin: '0 0 6px', fontWeight: 600 }}>
              {selectedGuide[lang]?.title || selectedGuide.en.title}
            </p>
            <p className="muted" style={{ margin: '0 0 12px', fontSize: '13px' }}>
              {selectedGuide[lang]?.desc || selectedGuide.en.desc}
            </p>

            <div className="result" style={{ marginTop: 0, marginBottom: '14px' }}>
              <div>
                <span>{lang === 'hi' ? 'कीमत' : 'Price'}</span>
                <strong>
                  {activeOffer && (selectedGuide.mrp || selectedGuide.price * 3) > selectedGuide.price && (
                    <s style={{ color: 'var(--muted)', fontWeight: 400, marginRight: '8px', fontSize: '14px' }}>
                      ₹{selectedGuide.mrp || selectedGuide.price * 3}
                    </s>
                  )}
                  ₹{selectedGuide.price}
                </strong>
              </div>
              {activeOffer && (
                <div>
                  <span>{lang === 'hi' ? 'ऑफर' : 'Offer'}</span>
                  <span style={{ color: 'var(--brand)', fontWeight: 600 }}>{activeOffer.badge || activeOffer.name}</span>
                </div>
              )}
            </div>

            <label className="field">
              <span>{lang === 'hi' ? 'आपका नाम (वैकल्पिक)' : 'Your Name (optional)'}</span>
              <input type="text" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} placeholder="Rahul Sharma" />
            </label>
            <label className="field">
              <span>{lang === 'hi' ? 'ईमेल (PDF रसीद के लिए)' : 'Email (for PDF receipt)'}</span>
              <input type="email" value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} placeholder="you@example.com" />
            </label>

            {payStatus && <p style={{ fontSize: '13px', color: '#16a34a', fontWeight: 600 }}>{payStatus}</p>}

            <button
              type="button"
              className="btn"
              style={{ width: '100%' }}
              onClick={() => {
                const rzpKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_live_U8PsfQBLPdpKI1';
                if (rzpKey && typeof window !== 'undefined' && window.Razorpay) {
                  const rzp = new window.Razorpay({
                    key: rzpKey,
                    amount: selectedGuide.price * 100,
                    currency: 'INR',
                    name: 'ToolDesk',
                    description: selectedGuide.en.title,
                    prefill: { name: buyerName, email: buyerEmail },
                    notes: { guideId: selectedGuide.id, guideTitle: selectedGuide.en.title, category: selectedGuide.cat },
                    handler: () => {
                      setPayStatus(lang === 'hi' ? '✓ भुगतान सफल! आपकी PDF तैयार है।' : '✓ Payment successful! Your PDF is ready.');
                    },
                  });
                  rzp.open();
                } else if (selectedGuide.paymentUrl && !selectedGuide.paymentUrl.includes('tooldesk-')) {
                  window.open(selectedGuide.paymentUrl, 'razorpay_checkout', 'width=520,height=680');
                } else {
                  setPayStatus(
                    lang === 'hi'
                      ? 'कृपया Admin Panel (/admin/guides) में अपना असली Razorpay Payment URL सेट करें।'
                      : 'Please set your live Razorpay Payment URL in Admin Panel (/admin/guides).'
                  );
                }
              }}
            >
              {lang === 'hi' ? `₹${selectedGuide.price} पे करें (UPI / Razorpay) →` : `Pay ₹${selectedGuide.price} (UPI / Razorpay) →`}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
