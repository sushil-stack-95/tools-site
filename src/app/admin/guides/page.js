'use client';
import { useState, useEffect, useMemo } from 'react';
import { GUIDE_CATEGORIES } from '@/lib/guides';

export default function AdminGuidesPage() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState('pricing'); // 'pricing' | 'sales'
  const [activeOffer, setActiveOffer] = useState('christmas');
  const [offers, setOffers] = useState([]);
  const [guides, setGuides] = useState([]);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Category bulk pricing state
  const [bulkCat, setBulkCat] = useState('all');
  const [bulkMrp, setBulkMrp] = useState(99);
  const [bulkDiscount, setBulkDiscount] = useState(70);

  // Sales history state
  const [sales, setSales] = useState([]);
  const [salesCatFilter, setSalesCatFilter] = useState('all');
  const [salesDateFilter, setSalesDateFilter] = useState('');
  const [todayStr, setTodayStr] = useState('');
  const [newTx, setNewTx] = useState({ guideId: 'ig-1', amount: 29, date: '' });

  useEffect(() => {
    fetch('/api/guides-config')
      .then((r) => r.json())
      .then((data) => {
        const today = new Date().toISOString().slice(0, 10);
        setTodayStr(today);
        setNewTx((prev) => ({ ...prev, date: prev.date || today }));
        setActiveOffer(data.activeOffer || 'christmas');
        setOffers(data.offers || []);
        setGuides(data.guides || []);
      })
      .catch(() => setError('Failed to load guides config'));
  }, []);

  const loadSales = async (pw) => {
    try {
      const res = await fetch(`/api/guides-sales?password=${encodeURIComponent(pw)}`);
      if (res.ok) {
        const data = await res.json();
        setSales(data.sales || []);
      }
    } catch {
      // ignore
    }
  };

  const roundedOfferPrice = Math.max(1, Math.round(bulkMrp * (1 - bulkDiscount / 100)));

  const applyBulkToCategory = () => {
    let count = 0;
    setGuides((prev) =>
      prev.map((g) => {
        if (bulkCat !== 'all' && g.cat !== bulkCat) return g;
        count += 1;
        return { ...g, mrp: Number(bulkMrp), price: roundedOfferPrice };
      })
    );
    setStatus(`Applied MRP ₹${bulkMrp} & Offer ₹${roundedOfferPrice} (${bulkDiscount}% OFF) to ${count} guide(s). Click "Save All Changes" to publish.`);
  };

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
      loadSales(password);
    } catch (err) {
      setError(err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  async function logManualSale(e) {
    e.preventDefault();
    const g = guides.find((x) => x.id === newTx.guideId);
    const res = await fetch('/api/guides-sales', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        password,
        date: newTx.date,
        guideId: newTx.guideId,
        guideTitle: g?.en?.title || newTx.guideId,
        category: g?.cat || 'instagram',
        amount: Number(newTx.amount) || 0,
        offer: activeOffer,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setSales(data.sales || []);
    }
  }

  const filteredSales = useMemo(() => {
    return sales.filter((s) => {
      if (salesCatFilter !== 'all' && s.category !== salesCatFilter) return false;
      if (salesDateFilter && s.date !== salesDateFilter) return false;
      return true;
    });
  }, [sales, salesCatFilter, salesDateFilter]);

  const totalRevenue = filteredSales.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
  const todayRevenue = todayStr ? sales.filter((s) => s.date === todayStr).reduce((sum, s) => sum + (Number(s.amount) || 0), 0) : 0;

  return (
    <main className="container" style={{ padding: '24px 16px' }}>
      <h1>ToolDesk Guides Admin Panel</h1>
      <p className="muted">Manage active offers, category-wise pricing, and daily earnings history.</p>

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
        <>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <button type="button" className={`tab-btn ${activeTab === 'pricing' ? 'active' : ''}`} onClick={() => setActiveTab('pricing')}>
              💰 Offers & Pricing
            </button>
            <button type="button" className={`tab-btn ${activeTab === 'sales' ? 'active' : ''}`} onClick={() => setActiveTab('sales')}>
              📈 Daily Sales & Earnings ({sales.length})
            </button>
          </div>

          {activeTab === 'pricing' ? (
            <form onSubmit={saveAll}>
              {/* Active Offer + Category Bulk Calculator */}
              <div className="tool" style={{ maxWidth: '100%' }}>
                <h3>1. Active Offer (Only 1 Active at a Time)</h3>
                <label className="field">
                  <span>Select Active Offer</span>
                  <select value={activeOffer} onChange={(e) => setActiveOffer(e.target.value)}>
                    {offers.map((o) => (
                      <option key={o.id} value={o.id}>{o.name} {o.badge ? `(${o.badge})` : ''}</option>
                    ))}
                  </select>
                </label>

                <h3 style={{ marginTop: '18px' }}>2. Category-Wise Bulk Pricing</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', alignItems: 'end', marginBottom: '12px' }}>
                  <label className="field" style={{ marginBottom: 0 }}>
                    <span>Category</span>
                    <select value={bulkCat} onChange={(e) => setBulkCat(e.target.value)}>
                      <option value="all">All Categories (50)</option>
                      {Object.entries(GUIDE_CATEGORIES).map(([k, v]) => (
                        <option key={k} value={k}>{v.icon} {v.en}</option>
                      ))}
                    </select>
                  </label>
                  <label className="field" style={{ marginBottom: 0 }}>
                    <span>Original Price (₹)</span>
                    <input type="number" min="1" value={bulkMrp} onChange={(e) => setBulkMrp(Number(e.target.value))} />
                  </label>
                  <label className="field" style={{ marginBottom: 0 }}>
                    <span>Discount (%)</span>
                    <input type="number" min="0" max="95" value={bulkDiscount} onChange={(e) => setBulkDiscount(Number(e.target.value))} />
                  </label>
                  <div style={{ padding: '8px 12px', borderRadius: '8px', background: 'var(--bg)', border: '1px solid var(--border)', fontSize: '13px' }}>
                    Rounded Price: <strong>₹{roundedOfferPrice}</strong>
                  </div>
                  <button type="button" className="tab-btn" onClick={applyBulkToCategory}>
                    Apply to Category
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginTop: '12px' }}>
                  <button type="submit" className="btn" disabled={saving}>
                    {saving ? 'Saving...' : 'Save All Changes'}
                  </button>
                  {status && <span style={{ color: '#16a34a', fontWeight: 600, fontSize: '13px' }}>{status}</span>}
                  {error && <span className="error">{error}</span>}
                </div>
              </div>

              <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '10px', background: 'var(--card)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg)', textAlign: 'left' }}>
                      <th style={{ padding: '10px' }}>ID</th>
                      <th style={{ padding: '10px' }}>Category</th>
                      <th style={{ padding: '10px' }}>Guide Title</th>
                      <th style={{ padding: '10px', width: '90px' }}>MRP (₹)</th>
                      <th style={{ padding: '10px', width: '95px' }}>Offer (₹)</th>
                      <th style={{ padding: '10px', minWidth: '220px' }}>Razorpay Payment URL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guides.map((g) => (
                      <tr key={g.id} style={{ borderTop: '1px solid var(--border)' }}>
                        <td style={{ padding: '8px 10px', color: 'var(--muted)' }}>{g.id}</td>
                        <td style={{ padding: '8px 10px' }}>{GUIDE_CATEGORIES[g.cat]?.en || g.cat}</td>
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
          ) : (
            <div>
              <div className="grid" style={{ marginBottom: '16px' }}>
                <div className="card">
                  <span className="muted" style={{ fontSize: '12px' }}>Today&apos;s Earnings</span>
                  <div style={{ fontSize: '24px', fontWeight: 800 }}>₹{todayRevenue}</div>
                </div>
                <div className="card">
                  <span className="muted" style={{ fontSize: '12px' }}>Filtered Revenue</span>
                  <div style={{ fontSize: '24px', fontWeight: 800 }}>₹{totalRevenue}</div>
                </div>
                <div className="card">
                  <span className="muted" style={{ fontSize: '12px' }}>Filtered Transactions</span>
                  <div style={{ fontSize: '24px', fontWeight: 800 }}>{filteredSales.length}</div>
                </div>
              </div>

              <form onSubmit={logManualSale} className="tool" style={{ maxWidth: '100%' }}>
                <h3>Log Transaction (or connect Razorpay Webhook to /api/guides-sales)</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', alignItems: 'end' }}>
                  <label className="field" style={{ marginBottom: 0 }}>
                    <span>Guide</span>
                    <select value={newTx.guideId} onChange={(e) => setNewTx({ ...newTx, guideId: e.target.value })}>
                      {guides.map((g) => (
                        <option key={g.id} value={g.id}>{g.id} - {g.en?.title}</option>
                      ))}
                    </select>
                  </label>
                  <label className="field" style={{ marginBottom: 0 }}>
                    <span>Amount (₹)</span>
                    <input type="number" min="1" value={newTx.amount} onChange={(e) => setNewTx({ ...newTx, amount: Number(e.target.value) })} />
                  </label>
                  <label className="field" style={{ marginBottom: 0 }}>
                    <span>Date</span>
                    <input type="date" value={newTx.date} onChange={(e) => setNewTx({ ...newTx, date: e.target.value })} />
                  </label>
                  <button type="submit" className="btn">+ Add Sale</button>
                </div>
              </form>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
                <select value={salesCatFilter} onChange={(e) => setSalesCatFilter(e.target.value)} style={{ width: 'auto', padding: '7px 10px' }}>
                  <option value="all">All Categories</option>
                  {Object.entries(GUIDE_CATEGORIES).map(([k, v]) => (
                    <option key={k} value={k}>{v.en}</option>
                  ))}
                </select>
                <input type="date" value={salesDateFilter} onChange={(e) => setSalesDateFilter(e.target.value)} style={{ width: 'auto', padding: '7px 10px' }} />
                {salesDateFilter && (
                  <button type="button" className="tab-btn" onClick={() => setSalesDateFilter('')}>Clear Date</button>
                )}
              </div>

              <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '10px', background: 'var(--card)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg)', textAlign: 'left' }}>
                      <th style={{ padding: '10px' }}>Date</th>
                      <th style={{ padding: '10px' }}>Guide</th>
                      <th style={{ padding: '10px' }}>Category</th>
                      <th style={{ padding: '10px' }}>Offer</th>
                      <th style={{ padding: '10px' }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSales.length === 0 ? (
                      <tr><td colSpan={5} style={{ padding: '16px', textAlign: 'center', color: 'var(--muted)' }}>No transactions yet.</td></tr>
                    ) : (
                      filteredSales.map((s) => (
                        <tr key={s.id} style={{ borderTop: '1px solid var(--border)' }}>
                          <td style={{ padding: '8px 10px' }}>{s.date}</td>
                          <td style={{ padding: '8px 10px' }}>{s.guideTitle}</td>
                          <td style={{ padding: '8px 10px' }}>{s.category}</td>
                          <td style={{ padding: '8px 10px' }}>{s.offer}</td>
                          <td style={{ padding: '8px 10px', fontWeight: 700 }}>₹{s.amount}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </main>
  );
}
