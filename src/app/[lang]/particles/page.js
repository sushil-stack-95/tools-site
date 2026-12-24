import ParticleStudio from '@/components/particles/ParticleStudio';

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'hi' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const isHi = lang === 'hi';
  return {
    title: isHi ? '3D पार्टिकल स्टूडियो और लाइव वॉलपेपर' : '3D Particle Studio & Live Wallpapers',
    description: isHi
      ? '50+ इंटरैक्टिव 3D पार्टिकल डिज़ाइन, लाइव वॉलपेपर और 4K PNG एक्सपोर्ट।'
      : 'Interactive 3D particle topologies, live wallpapers, and 4K PNG export.',
    alternates: {
      canonical: `/${lang}/particles`,
      languages: {
        en: `${process.env.NEXT_PUBLIC_SITE_URL}/en/particles`,
        hi: `${process.env.NEXT_PUBLIC_SITE_URL}/hi/particles`,
        'x-default': `${process.env.NEXT_PUBLIC_SITE_URL}/en/particles`,
      },
    },
  };
}

export default async function ParticlesPage({ params }) {
  const { lang } = await params;
  return <ParticleStudio lang={lang} />;
}
