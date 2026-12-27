import { TOOLS, CATEGORIES } from '@/lib/tools';

export default function sitemap() {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || 'https://onlinetooldesk.com').replace(/\/$/, '');
  const langs = ['en', 'hi'];
  const urls = [];
  
  // Homepage for each language
  for (const lang of langs) {
    urls.push({ url: `${base}/${lang}`, changeFrequency: 'weekly', priority: 1, alternates: { languages: { en: `${base}/en`, hi: `${base}/hi`, 'x-default': `${base}/en` } } });
  }
  
  // Category pages
  for (const lang of langs) {
    for (const cat of Object.keys(CATEGORIES)) {
      urls.push({ url: `${base}/${lang}/${cat}`, priority: 0.8, alternates: { languages: { en: `${base}/en/${cat}`, hi: `${base}/hi/${cat}`, 'x-default': `${base}/en/${cat}` } } });
    }
  }
  
  // Tool pages
  for (const lang of langs) {
    for (const tool of TOOLS) {
      urls.push({ url: `${base}/${lang}/${tool.category}/${tool.slug}`, priority: 0.9, alternates: { languages: { en: `${base}/en/${tool.category}/${tool.slug}`, hi: `${base}/hi/${tool.category}/${tool.slug}`, 'x-default': `${base}/en/${tool.category}/${tool.slug}` } } });
    }
  }
  
  // Static pages
  for (const lang of langs) {
    for (const page of ['about', 'contact', 'privacy-policy', 'terms']) {
      urls.push({ url: `${base}/${lang}/${page}`, priority: 0.3, alternates: { languages: { en: `${base}/en/${page}`, hi: `${base}/hi/${page}`, 'x-default': `${base}/en/${page}` } } });
    }
  }
  
  return urls;
}