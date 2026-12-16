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
    const { frontmatter } = await loadMarkdown(lang, 'privacy-policy', 'pages');
    return {
      title: frontmatter.title || dict.footer.privacy,
      description: frontmatter.description,
      alternates: {
        canonical: `/${lang}/privacy-policy`,
        languages: {
          en: `${process.env.NEXT_PUBLIC_SITE_URL}/en/privacy-policy`,
          hi: `${process.env.NEXT_PUBLIC_SITE_URL}/hi/privacy-policy`,
          'x-default': `${process.env.NEXT_PUBLIC_SITE_URL}/en/privacy-policy`,
        },
      },
      openGraph: {
        locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
        alternateLocale: lang === 'hi' ? 'en_IN' : 'hi_IN',
      },
    };
  } catch {
    return { title: dict.footer.privacy };
  }
}

export default async function PrivacyPage({ params }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  
  let html;
  try {
    ({ html } = await loadMarkdown(lang, 'privacy-policy', 'pages'));
  } catch {
    notFound();
  }
  return (
    <>
      <h1>{dict.footer.privacy}</h1>
      <div className="guide-content">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}