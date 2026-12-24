import { GUIDE_CATEGORIES, GUIDES } from '@/lib/guides';
import GuidesStore from '@/components/guides/GuidesStore';

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'hi' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const isHi = lang === 'hi';
  return {
    title: isHi ? 'क्रिएटर और अर्निंग PDF गाइड्स' : 'Creator & Earning PDF Guides',
    description: isHi
      ? 'YouTube, Instagram Reels, AI, फ्रीलांसिंग और फाइनेंस के 50 प्रैक्टिकल PDF गाइड्स।'
      : '50 practical PDF guides for YouTube, Instagram Reels, AI, freelancing, and personal finance.',
    alternates: {
      canonical: `/${lang}/guides`,
      languages: {
        en: `${process.env.NEXT_PUBLIC_SITE_URL}/en/guides`,
        hi: `${process.env.NEXT_PUBLIC_SITE_URL}/hi/guides`,
        'x-default': `${process.env.NEXT_PUBLIC_SITE_URL}/en/guides`,
      },
    },
  };
}

export default async function GuidesPage({ params }) {
  const { lang } = await params;
  return <GuidesStore lang={lang} categories={GUIDE_CATEGORIES} guides={GUIDES} />;
}
