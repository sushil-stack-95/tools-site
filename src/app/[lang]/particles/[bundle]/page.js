import { notFound } from 'next/navigation';
import { PARTICLE_BUNDLES, getBundle } from '@/lib/particleBundles';
import BundleDemo from '@/components/particles/BundleDemo';

export async function generateStaticParams() {
  const params = [];
  for (const lang of ['en', 'hi']) {
    for (const b of PARTICLE_BUNDLES) {
      params.push({ lang, bundle: b.id });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const { lang, bundle: bundleId } = await params;
  const b = getBundle(bundleId);
  if (!b) return {};
  return {
    title: `${b.name} - Live 3D Particle Demo`,
    description: b.desc,
    alternates: {
      canonical: `/${lang}/particles/${b.id}`,
    },
  };
}

export default async function BundleDemoPage({ params }) {
  const { lang, bundle: bundleId } = await params;
  const b = getBundle(bundleId);
  if (!b) notFound();
  return <BundleDemo lang={lang} bundle={b} />;
}
