import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CATEGORIES, toolsByCategory } from '@/lib/tools';
import { getDictionary } from '@/lib/dictionary';

export async function generateStaticParams() {
  const langs = ['en', 'hi'];
  const categories = Object.keys(CATEGORIES);
  const params = [];
  for (const lang of langs) {
    for (const category of categories) {
      params.push({ lang, category });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const { lang, category } = await params;
  const dict = getDictionary(lang);
  const cat = CATEGORIES[category];
  if (!cat) return {};
  
  const catName = cat[lang]?.name || cat?.en?.name || category;
  const catDesc = cat[lang]?.desc || cat?.en?.desc || '';
  
  return {
    title: catName,
    description: catDesc,
    alternates: {
      canonical: `/${lang}/${category}`,
      languages: {
        en: `${process.env.NEXT_PUBLIC_SITE_URL}/en/${category}`,
        hi: `${process.env.NEXT_PUBLIC_SITE_URL}/hi/${category}`,
        'x-default': `${process.env.NEXT_PUBLIC_SITE_URL}/en/${category}`,
      },
    },
    openGraph: {
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
      alternateLocale: lang === 'hi' ? 'en_IN' : 'hi_IN',
    },
  };
}

const CATEGORY_ICONS = {
  finance: '₹',
  image: '🖼️',
  pdf: '📄',
  utility: '🧮',
};

const TOOL_ICONS = {
  'emi-calculator': '🏦',
  'sip-calculator': '📈',
  'gst-calculator': '🧾',
  'income-tax-calculator': '💼',
  'fd-calculator': '🏛️',
  'ppf-calculator': '🪙',
  'image-compressor': '🗜️',
  'image-resizer': '📐',
  'jpg-to-png': '🔄',
  'image-to-pdf': '📑',
  'merge-pdf': '🔗',
  'split-pdf': '✂️',
  'compress-pdf': '📦',
  'edit-pdf': '✏️',
  'age-calculator': '🎂',
  'percentage-calculator': '💯',
  'json-formatter': '{}',
  'word-counter': '📝',
  'password-generator': '🔐',
  'base64-encoder': '🧬',
  'bmi-calculator': '⚖️',
  'unit-converter': '📏',
  'pdf-to-jpg': '🖼️',
  'text-to-speech': '🔊',
  'color-picker': '🎨',
  'qr-code-generator': '📱',
  'sign-pdf': '✍️',
  'remove-background': '🪄',
  'excel-editor': '📊',
  'ocr-scanner': '🔍',
  'drone-show': '🛸',
  'exam-photo-maker': '🪪',
  'passport-photo-sheet': '🖼️',
  'krutidev-to-unicode': '🔤',
  'upi-qr-generator': '💸',
  'exif-remover': '🛡️',
  'text-encryptor': '🔒',
  'fake-data-generator': '🧪',
  'audio-visualizer': '🎵',
  'screen-recorder': '🎥',
  'instagram-grid-splitter': '▦',
  'thumbnail-previewer': '▶️',
  'salary-calculator': '💵',
  'rent-receipt-generator': '🏠',
  'diff-checker': '⚖️',
  'app-icon-generator': '📲',
};

function formatSlug(slug) {
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default async function CategoryPage({ params }) {
  const { lang, category } = await params;
  const dict = getDictionary(lang);
  const cat = CATEGORIES[category];
  
  if (!cat) notFound();
  
  const catName = dict.homepage?.categories?.[category]?.name || cat[lang]?.name || cat?.en?.name || formatSlug(category);
  const catDesc = dict.homepage?.categories?.[category]?.desc || cat[lang]?.desc || cat?.en?.desc || '';
  const navName = dict.nav?.[category] || catName;
  const icon = CATEGORY_ICONS[category] || '⚡';
  
  return (
    <>
      <div className="category-header">
        <h1><span aria-hidden="true">{icon}</span> {catName}</h1>
        <p className="muted">{catDesc}</p>
      </div>
      <div className="grid">
        {toolsByCategory(category).map((t) => (
          <Link key={t.slug} href={`/${lang}/${category}/${t.slug}`} className="card tool-card">
            <div className="card-top">
              <span className="card-icon" aria-hidden="true">{TOOL_ICONS[t.slug] || icon}</span>
              <span className="card-cat">{navName}</span>
            </div>
            <strong className="card-title">{t[lang]?.name || t.en?.name || t.name || formatSlug(t.slug)}</strong>
            <p className="card-desc">{t[lang]?.description || t.en?.description || t.description || ''}</p>
            <span className="card-cta">{dict.homepage?.openTool || 'Open Tool →'}</span>
          </Link>
        ))}
      </div>
    </>
  );
}