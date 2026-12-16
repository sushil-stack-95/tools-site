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
    const { frontmatter } = await loadMarkdown(lang, 'about', 'pages');
    return {
      title: frontmatter.title || dict.footer.about,
      description: frontmatter.description,
      alternates: {
        canonical: `/${lang}/about`,
        languages: {
          en: `${process.env.NEXT_PUBLIC_SITE_URL}/en/about`,
          hi: `${process.env.NEXT_PUBLIC_SITE_URL}/hi/about`,
          'x-default': `${process.env.NEXT_PUBLIC_SITE_URL}/en/about`,
        },
      },
      openGraph: {
        locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
        alternateLocale: lang === 'hi' ? 'en_IN' : 'hi_IN',
      },
    };
  } catch {
    return { title: dict.footer.about };
  }
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  
  let html;
  try {
    ({ html } = await loadMarkdown(lang, 'about', 'pages'));
  } catch {
    notFound();
  }
  return (
    <>
      <h1>{dict.footer.about}</h1>
      <div className="guide-content">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}