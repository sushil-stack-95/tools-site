import { CATEGORIES, TOOLS } from '@/lib/tools';
import { OUR_PRODUCTS } from '@/lib/products';
import { getDictionary } from '@/lib/dictionary';
import ToolDirectory from '@/components/tools/ToolDirectory';
import AdSlot from '@/components/layout/AdSlot';

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'hi' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  return {
    title: dict.homepage.title,
    description: dict.homepage.subtitle,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: `${process.env.NEXT_PUBLIC_SITE_URL}/en`,
        hi: `${process.env.NEXT_PUBLIC_SITE_URL}/hi`,
        'x-default': `${process.env.NEXT_PUBLIC_SITE_URL}/en`,
      },
    },
    openGraph: {
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
      alternateLocale: lang === 'hi' ? 'en_IN' : 'hi_IN',
    },
  };
}

export default async function Home({ params }) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  
  return (
    <div className="home-with-side-ads">
      <aside className="home-side-ad" aria-label="Left advertisement">
        <div className="sidebar-sticky">
          <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_HOME_LEFT || ''} />
        </div>
      </aside>
      <div className="home-center">
        <ToolDirectory
          lang={lang}
          dict={dict}
          categories={CATEGORIES}
          tools={TOOLS}
          products={OUR_PRODUCTS}
        />
        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_HOME || ''} />
      </div>
      <aside className="home-side-ad" aria-label="Right advertisement">
        <div className="sidebar-sticky">
          <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_HOME_RIGHT || ''} />
        </div>
      </aside>
    </div>
  );
}