import { notFound } from 'next/navigation';
import { loadMarkdown } from '@/lib/markdown';
import { getDictionary } from '@/lib/dictionary';

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'hi' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  try {
    const { frontmatter } = await loadMarkdown(lang, 'terms', 'pages');
    return {
      title: frontmatter.title || dict.footer.terms,
      description: frontmatter.description,
      alternates: {
        canonical: `/${lang}/terms`,
        languages: {
          en: `${process.env.NEXT_PUBLIC_SITE_URL}/en/terms`,
          hi: `${process.env.NEXT_PUBLIC_SITE_URL}/hi/terms`,
          'x-default': `${process.env.NEXT_PUBLIC_SITE_URL}/en/terms`,
        },
      },
      openGraph: {
        locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
        alternateLocale: lang === 'hi' ? 'en_IN' : 'hi_IN',
      },
    };
  } catch {
    return { title: dict.footer.terms };
  }
}

export default async function TermsPage({ params }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  
  let html;
  try {
    ({ html } = await loadMarkdown(lang, 'terms', 'pages'));
  } catch {
    notFound();
  }
  return (
    <>
      <h1>{dict.footer.terms}</h1>
      <div className="guide-content">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}