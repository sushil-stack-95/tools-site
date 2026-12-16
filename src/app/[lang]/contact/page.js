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
    const { frontmatter } = await loadMarkdown(lang, 'contact', 'pages');
    return {
      title: frontmatter.title || dict.footer.contact,
      description: frontmatter.description,
      alternates: {
        canonical: `/${lang}/contact`,
        languages: {
          en: `${process.env.NEXT_PUBLIC_SITE_URL}/en/contact`,
          hi: `${process.env.NEXT_PUBLIC_SITE_URL}/hi/contact`,
          'x-default': `${process.env.NEXT_PUBLIC_SITE_URL}/en/contact`,
        },
      },
      openGraph: {
        locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
        alternateLocale: lang === 'hi' ? 'en_IN' : 'hi_IN',
      },
    };
  } catch {
    return { title: dict.footer.contact };
  }
}

export default async function ContactPage({ params }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  
  let html;
  try {
    ({ html } = await loadMarkdown(lang, 'contact', 'pages'));
  } catch {
    notFound();
  }
  return (
    <>
      <h1>{dict.footer.contact}</h1>
      <div className="guide-content">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}