import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getDictionary, isValidLang } from '@/lib/dictionary';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'hi' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.homepage.title,
    description: dict.homepage.subtitle,
  };
}

export default async function LangLayout({ params, children }) {
  const { lang } = await params;
  
  if (!isValidLang(lang)) {
    notFound();
  }
  
  return (
    <>
      <Header lang={lang} />
      <main className="container">{children}</main>
      <Footer lang={lang} />
    </>
  );
}