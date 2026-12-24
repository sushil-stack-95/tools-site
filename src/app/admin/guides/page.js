'use client';
import { useState, useEffect } from 'react';

export default function AdminGuidesPage() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [activeOffer, setActiveOffer] = useState('christmas');
  const [offers, setOffers] = useState([]);
  const [guides, setGuides] = useState([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/guides-config')
      .then((r) => r.json())
      .then((data) => {
        setActiveOffer(data.activeOffer || 'christmas');
        setOffers(data.offers || []);
        setGuides(data.guides || []);
      })
      .catch(() => setError('Failed to load guides config'));
  }, []);

  const updateGuide = (id, patch) => {
    setGuides((prev) => prev.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  };

  async function saveAll(e) {
    if (e) e.preventDefault();
    setSaving(true);
    setError('');
    setStatus('');
    try {
      const overrides = {};
      for (const g of guides) {
        overrides[g.id] = {
          mrp: Number(g.mrp) || g.price * 3,
          price: Number(g.price) || 19,
          paymentUrl: g.paymentUrl || '',
        };
      }
      const res = await fetch('/api/guides-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, activeOffer, offers, overrides }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      setUnlocked(true);
      setStatus('✓ Saved! Live prices and active offer updated.');
    } catch (err) {
      setError(err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="container" style={{ padding: '24px 16px' }}>
      <h1>ToolDesk Guides Admin Panel</h1>
      <p className="muted">Manage active offers (Christmas, New Year, Flash Sale) and per-guide MRP, Offer Price, and Razorpay links.</p>

      {!unlocked ? (
        <form onSubmit={saveAll} className="tool" style={{ maxWidth: '420px' }}>
          <label className="field">
            <span>Admin Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter ADMIN_PASSWORD"
              required
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn" disabled={saving}>
            {saving ? 'Checking...' : 'Unlock Admin Panel'}
          </button>
        </form>
      ) : (
        <form onSubmit={saveAll}>
          <div className="tool" style={{ maxWidth: '100%' }}>
            <h3>Active Offer Campaign</h3>
            <label className="field">
              <span>Select Active Offer</span>
              <select value={activeOffer} onChange={(e) => setActiveOffer(e.target.value)}>
                {offers.map((o) => (
                  <option key={o.id} value={o.id}>{o.name} {o.badge ? `(${o.badge})` : ''}</option>
                ))}
              </select>
            </label>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              <button type="submit" className="btn" disabled={saving}>
                {saving ? 'Saving...' : 'Save All Changes'}
              </button>
              {status && <span style={{ color: '#16a34a', fontWeight: 600 }}>{status}</span>}
              {error && <span className="error">{error}</span>}
            </div>
          </div>

          <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '10px', background: 'var(--card)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ background: 'var(--bg)', textAlign: 'left' }}>
                  <th style={{ padding: '10px' }}>ID</th>
                  <th style={{ padding: '10px' }}>Guide Title</th>
                  <th style={{ padding: '10px', width: '90px' }}>MRP (₹)</th>
                  <th style={{ padding: '10px', width: '95px' }}>Offer (₹)</th>
                  <th style={{ padding: '10px', minWidth: '240px' }}>Razorpay Payment URL</th>
                </tr>
              </thead>
              <tbody>
                {guides.map((g) => (
                  <tr key={g.id} style={{ borderTop: '1px solid var(--border)' }}>
                    <td style={{ padding: '8px 10px', color: 'var(--muted)' }}>{g.id}</td>
                    <td style={{ padding: '8px 10px', fontWeight: 500 }}>{g.en?.title}</td>
                    <td style={{ padding: '6px' }}>
                      <input type="number" min="1" value={g.mrp} onChange={(e) => updateGuide(g.id, { mrp: Number(e.target.value) })} style={{ padding: '6px' }} />
                    </td>
                    <td style={{ padding: '6px' }}>
                      <input type="number" min="1" value={g.price} onChange={(e) => updateGuide(g.id, { price: Number(e.target.value) })} style={{ padding: '6px' }} />
                    </td>
                    <td style={{ padding: '6px' }}>
                      <input type="url" value={g.paymentUrl} onChange={(e) => updateGuide(g.id, { paymentUrl: e.target.value })} style={{ padding: '6px' }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </form>
      )}
    </main>
  );
}
