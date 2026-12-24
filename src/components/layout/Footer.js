import Link from 'next/link';
import { getDictionary } from '@/lib/dictionary';
import PageViews from './PageViews';

export default function Footer({ lang }) {
  const year = 2026;
  const dict = getDictionary(lang);
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'ToolDesk';
  
  return (
    <footer className="site">
      <div className="container">
        <div className="footer-links">
          <Link href={`/${lang}/guides`}>{lang === 'hi' ? 'PDF गाइड्स' : 'PDF Guides'}</Link>
          <Link href={`/${lang}/particles`}>{lang === 'hi' ? '3D स्टूडियो' : '3D Studio'}</Link>
          <Link href={`/${lang}/about`}>{dict.footer.about}</Link>
          <Link href={`/${lang}/contact`}>{dict.footer.contact}</Link>
          <Link href={`/${lang}/privacy-policy`}>{dict.footer.privacy}</Link>
          <Link href={`/${lang}/terms`}>{dict.footer.terms}</Link>
        </div>
        <p suppressHydrationWarning>{dict.footer.copyright.replace('{year}', year).replace('{siteName}', siteName)}</p>
        <PageViews lang={lang} />
      </div>
    </footer>
  );
}