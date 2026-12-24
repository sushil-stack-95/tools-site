'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORIES } from '@/lib/tools';
import { getDictionary } from '@/lib/dictionary';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

export default function Header({ lang }) {
  const pathname = usePathname();
  const dict = getDictionary(lang);
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'ToolDesk';
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <header className="site">
      <div className="container">
        <Link href={`/${lang}`} className="brand" onClick={() => setMenuOpen(false)}>
          <svg className="brand-logo" width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="16" fill="var(--brand)" />
            <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#ffffff" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="28" letterSpacing="-1">TD</text>
          </svg>
          <strong>{siteName}</strong>
        </Link>
        <div className="header-actions">
          <ThemeToggle />
          <LanguageSwitcher currentLang={lang} pathname={pathname} />
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          {Object.keys(CATEGORIES).map((k) => {
            const isActive = pathname.startsWith(`/${lang}/${k}`);
            return (
              <Link
                key={k}
                href={`/${lang}/${k}`}
                className={isActive ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {dict.nav[k] || k}
              </Link>
            );
          })}
          <Link
            href={`/${lang}/guides`}
            className={pathname.startsWith(`/${lang}/guides`) ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {lang === 'hi' ? 'गाइड्स' : 'Guides'}
          </Link>
          <Link
            href={`/${lang}/particles`}
            className={pathname.startsWith(`/${lang}/particles`) ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {lang === 'hi' ? '3D स्टूडियो' : '3D Studio'}
          </Link>
        </nav>
      </div>
    </header>
  );
}