import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOOLS, CATEGORIES, getTool, toolsByCategory } from '@/lib/tools';
import ToolRenderer from '@/components/tools';
import AdSlot from '@/components/layout/AdSlot';
import { loadMarkdown } from '@/lib/markdown';
import { getDictionary } from '@/lib/dictionary';

export async function generateStaticParams() {
  const langs = ['en', 'hi'];
  const params = [];
  for (const lang of langs) {
    for (const tool of TOOLS) {
      params.push({ lang, category: tool.category, slug: tool.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }) {
  const { lang, category, slug } = await params;
  const t = getTool(category, slug);
  
  if (!t) return {};
  
  // Tool registry stores localized fields under the language key.
  const toolData = t[lang] || t.en;
  
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://onlinetooldesk.com').replace(/\/$/, '');
  const canonicalUrl = `${baseUrl}/${lang}/${category}/${slug}`;
  const enUrl = `${baseUrl}/en/${category}/${slug}`;
  const hiUrl = `${baseUrl}/hi/${category}/${slug}`;
  
  return {
    title: toolData.title,
    description: toolData.description,
    keywords: [...(t.keywords || []), t.en?.name, t.hi?.name].filter(Boolean),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: enUrl,
        hi: hiUrl,
        'x-default': enUrl,
      },
    },
    openGraph: {
      title: toolData.title,
      description: toolData.description,
      url: canonicalUrl,
      locale: lang === 'hi' ? 'hi_IN' : 'en_IN',
      alternateLocale: lang === 'hi' ? 'en_IN' : 'hi_IN',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: toolData.title,
      description: toolData.description,
    },
  };
}

export default async function ToolPage({ params }) {
  const { lang, category, slug } = await params;
  const dict = getDictionary(lang);
  const t = getTool(category, slug);

  if (!t) notFound();

  // Render the content for the active language, with English as a safe fallback.
  const toolData = t[lang] || t.en;

  const catData = CATEGORIES[category]?.[lang] || CATEGORIES[category]?.en || { name: category };

  // Load guide content
  let guideHtml = null;
  try {
    const { html } = await loadMarkdown(lang, slug);
    guideHtml = html;
  } catch (error) {
    console.error(`Guide markdown not found for ${lang}/${slug}:`, error.message);
    // Don't silently skip - throw error to see what's happening
    throw new Error(`Missing guide content for ${lang}/${slug}: ${error.message}`);
  }
  
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://onlinetooldesk.com').replace(/\/$/, '');
  const faqs = Array.isArray(toolData.faqs) ? toolData.faqs.filter(([q, a]) => q && a) : [];
  const schemas = [];

  if (faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }

  schemas.push(
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: dict.breadcrumb.home, item: `${baseUrl}/${lang}` },
        { '@type': 'ListItem', position: 2, name: catData.name, item: `${baseUrl}/${lang}/${category}` },
        { '@type': 'ListItem', position: 3, name: toolData.name, item: `${baseUrl}/${lang}/${category}/${slug}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: toolData.name,
      description: toolData.description,
      url: `${baseUrl}/${lang}/${category}/${slug}`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    }
  );
  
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
  const related = toolsByCategory(category).filter((x) => x.slug !== slug);
  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <p className="muted">
        <Link href={`/${lang}`}>{dict.breadcrumb.home}</Link> /{' '}
        <Link href={`/${lang}/${category}`}>{catData.name}</Link>
      </p>
      <div className="page-with-sidebar">
        <div className="page-main">
          <h1>{toolData.name}</h1>
          <p>{toolData.description}</p>
          <ToolRenderer slug={slug} dict={dict} lang={lang} />
          <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_BOTTOM || ''} />
          
          {guideHtml && (
            <section className="guide-content">
              <div dangerouslySetInnerHTML={{ __html: guideHtml }} />
            </section>
          )}
          
          <section>
            <h2>{dict.sections.faq}</h2>
            {(toolData.faqs || []).map(([q, a], i) => (
              <div key={i}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>
          
          {related.length > 0 && (
            <section>
              <h2>{dict.sections.relatedTools}</h2>
              <div className="grid">
                {related.map((r) => {
                  const rName = r[lang]?.name || r.en?.name || r.name || r.slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
                  const rDesc = r[lang]?.description || r.en?.description || r.description || '';
                  return (
                    <Link key={r.slug} href={`/${lang}/${category}/${r.slug}`} className="card tool-card">
                      <div className="card-top">
                        <span className="card-icon" aria-hidden="true">{TOOL_ICONS[r.slug] || '⚡'}</span>
                        <span className="card-cat">{dict.nav?.[category] || category}</span>
                      </div>
                      <strong className="card-title">{rName}</strong>
                      {rDesc && <p className="card-desc">{rDesc}</p>}
                      <span className="card-cta">{dict.homepage?.openTool || 'Open Tool →'}</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
        <aside className="page-sidebar" aria-label="Sidebar">
          <div className="sidebar-sticky">
            <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR || ''} />
          </div>
        </aside>
      </div>
    </>
  );
}