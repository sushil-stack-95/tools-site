'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

const CATEGORY_ICONS = {
  finance: '₹',
  image: '🖼️',
  pdf: '📄',
  utility: '🧮',
};

const TOOL_ICONS = {
  'emi-calculator': '🏦',
  'sip-calculator': '📈',
  'gst-calculator': '🧾',
  'income-tax-calculator': '💼',
  'fd-calculator': '🏛️',
  'ppf-calculator': '🪙',
  'image-compressor': '🗜️',
  'image-resizer': '📐',
  'jpg-to-png': '🔄',
  'image-to-pdf': '📑',
  'merge-pdf': '🔗',
  'split-pdf': '✂️',
  'compress-pdf': '📦',
  'edit-pdf': '✏️',
  'age-calculator': '🎂',
  'percentage-calculator': '💯',
  'json-formatter': '{}',
  'word-counter': '📝',
  'password-generator': '🔐',
  'base64-encoder': '🧬',
  'bmi-calculator': '⚖️',
  'unit-converter': '📏',
  'pdf-to-jpg': '🖼️',
  'text-to-speech': '🔊',
  'color-picker': '🎨',
  'qr-code-generator': '📱',
  'sign-pdf': '✍️',
  'remove-background': '🪄',
  'excel-editor': '📊',
  'ocr-scanner': '🔍',
  'drone-show': '🛸',
  'exam-photo-maker': '🪪',
  'passport-photo-sheet': '🖼️',
  'krutidev-to-unicode': '🔤',
  'upi-qr-generator': '💸',
  'exif-remover': '🛡️',
  'text-encryptor': '🔒',
  'fake-data-generator': '🧪',
  'audio-visualizer': '🎵',
  'screen-recorder': '🎥',
  'instagram-grid-splitter': '▦',
  'thumbnail-previewer': '▶️',
  'salary-calculator': '💵',
  'rent-receipt-generator': '🏠',
  'diff-checker': '⚖️',
  'app-icon-generator': '📲',
};

export default function ToolDirectory({ lang, dict, categories, tools, products = [] }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      if (activeCategory !== 'all' && t.category !== activeCategory) return false;
      if (!q) return true;
      const name = (t[lang]?.name || t.en?.name || t.slug).toLowerCase();
      const desc = (t[lang]?.description || t.en?.description || '').toLowerCase();
      const kw = (t.keywords || []).join(' ').toLowerCase();
      return name.includes(q) || desc.includes(q) || t.slug.includes(q) || kw.includes(q);
    });
  }, [tools, lang, query, activeCategory]);

  return (
    <>
      <section className="hero">
        <span className="hero-badge">{dict.homepage.badge}</span>
        <h1>{dict.homepage.title}</h1>
        <p className="hero-subtitle">{dict.homepage.subtitle}</p>
        <div className="hero-features">
          <span>✓ {dict.homepage.features.browserBased}</span>
          <span>✓ {dict.homepage.features.noSignup}</span>
          <span>✓ {dict.homepage.features.fastPrivate}</span>
        </div>
        <div className="search-wrap">
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.homepage.searchPlaceholder}
            aria-label={dict.homepage.searchPlaceholder}
          />
        </div>
      </section>

      <div className="category-tabs" role="tablist" aria-label="Tool categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          className={`tab-btn ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          {dict.homepage.allTools} ({tools.length})
        </button>
        {Object.entries(categories).map(([key, cat]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeCategory === key}
            className={`tab-btn ${activeCategory === key ? 'active' : ''}`}
            onClick={() => setActiveCategory(key)}
          >
            <span aria-hidden="true">{CATEGORY_ICONS[key] || '•'}</span>{' '}
            {dict.nav[key] || cat[lang]?.name || key}
          </button>
        ))}
      </div>

      {filteredTools.length === 0 ? (
        <div className="empty-state">
          <p className="muted">{dict.homepage.noResults}</p>
        </div>
      ) : (
        <div className="grid">
          {filteredTools.map((t) => {
            const catName = dict.nav[t.category] || t.category;
            return (
              <Link key={t.slug} href={`/${lang}/${t.category}/${t.slug}`} className="card tool-card" data-cat={t.category}>
                <div className="card-top">
                  <span className="card-icon" aria-hidden="true">
                    {TOOL_ICONS[t.slug] || CATEGORY_ICONS[t.category] || '⚡'}
                  </span>
                  <span className="card-cat">{catName}</span>
                </div>
                <strong className="card-title">{t[lang]?.name || t.en?.name || t.name || t.slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</strong>
                <p className="card-desc">{t[lang]?.description || t.en?.description || ''}</p>
                <span className="card-cta">{dict.homepage.openTool}</span>
              </Link>
            );
          })}
        </div>
      )}

      {products.length > 0 && (
        <section style={{ marginTop: '44px', paddingTop: '28px', borderTop: '1px solid var(--border)' }}>
          <h2 style={{ margin: '0 0 6px' }}>{dict.homepage.ourProductsTitle || 'Our Other Software & Products'}</h2>
          <p className="muted" style={{ margin: '0 0 18px', fontSize: '14px' }}>
            {dict.homepage.ourProductsSubtitle || 'Explore more apps and software built by our team.'}
          </p>
          <div className="grid">
            {products.map((p) => {
              const pName = p[lang]?.name || p.en?.name || p.id;
              const pDesc = p[lang]?.description || p.en?.description || '';
              return (
                <a
                  key={p.id}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card tool-card"
                >
                  <div className="card-top">
                    <span className="card-icon" aria-hidden="true">{p.icon}</span>
                    <span className="card-cat">{p.tag}</span>
                  </div>
                  <strong className="card-title">{pName}</strong>
                  <p className="card-desc">{pDesc}</p>
                  <span className="card-cta">{dict.homepage.visitProduct || 'Visit Website ↗'}</span>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}
