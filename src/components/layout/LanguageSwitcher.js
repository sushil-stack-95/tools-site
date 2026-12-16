'use client';
import Link from 'next/link';
import { getSupportedLangs } from '@/lib/dictionary';

export default function LanguageSwitcher({ currentLang, pathname }) {
  const langs = getSupportedLangs();
  
  // Extract the path without the language prefix
  const pathWithoutLang = pathname.replace(/^\/(en|hi)/, '') || '/';
  
  return (
    <nav className="lang-switcher" aria-label="Language switcher">
      {langs.map((lang) => (
        <Link
          key={lang}
          href={`/${lang}${pathWithoutLang}`}
          className={lang === currentLang ? 'active' : ''}
          hrefLang={lang}
          aria-current={lang === currentLang ? 'page' : undefined}
        >
          {lang === 'en' ? 'EN' : 'हिन्दी'}
        </Link>
      ))}
    </nav>
  );
}