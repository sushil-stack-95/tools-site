# ToolsHub - Free Online Calculators & Tools

A bilingual (English/Hindi) Next.js application providing 15+ free online calculators and tools for finance, image processing, PDF manipulation, and utility calculations. All tools run entirely in the browser - no data is ever sent to servers.

## 🌐 Live Demo

- **English**: `https://toolshub.example.com/en`
- **हिन्दी**: `https://toolshub.example.com/hi`

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16.5.1 (App Router, React 19) |
| **Language** | JavaScript (ES Modules), JSDoc type hints |
| **Styling** | Custom CSS (CSS Variables, Light/Dark mode, Mobile-first) |
| **Fonts** | System UI + Noto Sans Devanagari (via `next/font/google`) |
| **i18n** | Segment-based routing (`/en`, `/hi`) with middleware redirect |
| **Markdown** | `gray-matter` + `marked` for content rendering |
| **PDF Processing** | `pdf-lib` (client-side) |
| **Image Compression** | `browser-image-compression` (WebAssembly) |
| **Build Tool** | Turbopack (Next.js default) |
| **Deployment** | Vercel (recommended) / Any Node.js hosting |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18.18+
- npm 9+

### Installation
```bash
# Clone repository
git clone <repository-url>
cd tools-site

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` → automatically redirects to `/en`

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Production build (static export) |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |

---

## 📁 Project Structure

```
tools-site/
├── public/
│   ├── ads.txt                 # AdSense publisher verification
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── [lang]/             # Bilingual routes (en, hi)
│   │   │   ├── layout.js       # Language-specific layout
│   │   │   ├── page.js         # Homepage
│   │   │   ├── [category]/     # Category pages (finance, image, pdf, utility)
│   │   │   │   ├── page.js
│   │   │   │   └── [slug]/     # Tool pages
│   │   │   │       └── page.js
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── privacy-policy/
│   │   │   └── terms/
│   │   ├── globals.css         # Global styles (CSS variables, themes)
│   │   ├── layout.js           # Root layout (fonts, providers)
│   │   ├── proxy.js            # Middleware for i18n redirect
│   │   ├── sitemap.js          # Auto-generated sitemap with hreflang
│   │   └── robots.js           # Robots.txt
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx      # Navigation + Language switcher
│   │   │   ├── Footer.jsx      # Links + copyright
│   │   │   ├── LanguageSwitcher.jsx
│   │   │   └── AdSlot.jsx      # Google AdSense placeholder
│   │   └── tools/              # 15 tool components
│   │       ├── ui.js           # Shared: Field, Result, inr, download
│   │       ├── EmiCalculator.jsx
│   │       ├── SipCalculator.jsx
│   │       ├── GstCalculator.jsx
│   │       ├── IncomeTaxCalculator.jsx
│   │       ├── FdCalculator.jsx
│   │       ├── PpfCalculator.jsx
│   │       ├── ImageCompressor.jsx
│   │       ├── ImageResizer.jsx
│   │       ├── JpgToPng.jsx
│   │       ├── ImageToPdf.jsx
│   │       ├── MergePdf.jsx
│   │       ├── SplitPdf.jsx
│   │       ├── CompressPdf.jsx
│   │       ├── AgeCalculator.jsx
│   │       ├── PercentageCalculator.jsx
│   │       └── index.js        # Dynamic import registry
│   ├── content/
│   │   ├── en/                 # English markdown content
│   │   │   ├── *.md            # 15 tool guides
│   │   │   └── pages/          # 4 static pages
│   │   └── hi/                 # Hindi markdown content
│   │       ├── *.md            # 15 tool guides (to be translated)
│   │       └── pages/          # 4 static pages (to be translated)
│   ├── dictionaries/
│   │   ├── en.json             # English UI strings
│   │   └── hi.json             # Hindi UI strings (Devanagari)
│   ├── lib/
│   │   ├── tools.js            # Central tool registry (bilingual)
│   │   ├── dictionary.js       # getDictionary(lang) helper
│   │   └── markdown.js         # Markdown loader (gray-matter + marked)
│   └── middleware.js           # i18n redirect (root → /en)
├── .env.local                  # Environment variables
├── next.config.mjs
├── package.json
└── README.md
```

---

## 🌍 Internationalization (i18n)

### Supported Languages
| Code | Name | Locale | Status |
|------|------|--------|--------|
| `en` | English | `en_IN` | ✅ Complete |
| `hi` | हिन्दी | `hi_IN` | ⚠️ UI done, content needs translation |

### Routing
- `/` → Redirects to `/en` (via proxy.js)
- `/en/*` - English pages
- `/hi/*` - Hindi pages

### Adding a New Language
1. Add language code to `getSupportedLangs()` in `src/lib/dictionary.js`
2. Create `src/dictionaries/{lang}.json`
3. Create `src/content/{lang}/` with markdown files
4. Add to `generateStaticParams()` in all `[lang]` routes
5. Update `sitemap.js` and `proxy.js`

### Content Translation Workflow
```bash
# Tool guides (15 files)
src/content/en/emi-calculator.md    →  src/content/hi/emi-calculator.md

# Static pages (4 files)
src/content/en/pages/about.md       →  src/content/hi/pages/about.md
```

---

## 🧮 Tools Overview

### Finance Calculators (6)
| Tool | Description | Key Features |
|------|-------------|--------------|
| **EMI Calculator** | Loan EMI, interest, total payment | Home/Car/Personal loans |
| **SIP Calculator** | Mutual Fund SIP returns | Step-up SIP, inflation-adjusted |
| **GST Calculator** | Add/Remove GST with CGST/SGST | All Indian rates (0.25%-28%) |
| **Income Tax Calculator** | New Regime FY 2025-26 | Std deduction ₹75k, 87A rebate |
| **FD Calculator** | Fixed Deposit maturity | Monthly/Quarterly/Half/Yearly compounding |
| **PPF Calculator** | Public Provident Fund | 15+ years, extension blocks |

### Image Tools (4)
| Tool | Description |
|------|-------------|
| **Image Compressor** | Target KB size (5KB+), WebAssembly |
| **Image Resizer** | Width/Height, aspect ratio lock |
| **JPG/PNG/WebP Converter** | Format conversion, transparency handling |
| **Image to PDF** | Multiple images → single PDF |

### PDF Tools (3)
| Tool | Description |
|------|-------------|
| **Merge PDF** | Combine multiple PDFs, order preserved |
| **Split PDF** | Extract pages (range: `1-3,5,8-10`) |
| **Compress PDF** | Structural optimization (text/forms: 10-30%) |

### Utility Calculators (2)
| Tool | Description |
|------|-------------|
| **Age Calculator** | DOB → Years/Months/Days + total days |
| **Percentage Calculator** | 3 modes: X% of Y, X is % of Y, % change |

---

## ⚙️ Configuration

### Environment Variables (`.env.local`)
```bash
# Required
NEXT_PUBLIC_SITE_URL=https://toolshub.example.com
NEXT_PUBLIC_SITE_NAME=ToolsHub

# AdSense (add after approval)
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX
```

### AdSense Setup
1. Get publisher ID from AdSense console
2. Add to `.env.local`
3. Create ad slots for each placement
4. Update `src/components/layout/AdSlot.js` with slot IDs
5. Add real `ads.txt` to `public/`:
   ```
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```

---

## 🏗 Build & Deployment

### Production Build
```bash
npm run build
# Output: .next/ (static files + server)
```

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Deploy to Other Platforms
```bash
# Docker example
docker build -t toolshub .
docker run -p 3000:3000 toolshub

# Static export (if needed)
# Add to next.config.mjs: output: 'export'
npm run build
# Deploy .next/ or out/ to any static host
```

---

## 🧪 Testing

### Manual Testing Checklist
- [ ] All 15 tools functional in both languages
- [ ] Language switcher preserves current page
- [ ] Hindi font loads correctly (Noto Sans Devanagari)
- [ ] AdSense ads display (after approval)
- [ ] Mobile responsive (320px - 1920px)
- [ ] Dark mode works (OS preference)
- [ ] Sitemap.xml generates all 72 URLs
- [ ] Robots.txt accessible
- [ ] Markdown content renders with proper styling

### Automated Testing (Future)
```bash
# Recommended stack
npm install -D jest @testing-library/react playwright
```

---

## 📊 SEO & Metadata

Each page includes:
- **Canonical URL** with language-specific path
- **hreflang** alternates (en, hi, x-default)
- **OpenGraph** tags (locale, alternate locale)
- **FAQPage JSON-LD** structured data
- **Keywords** from tool registry
- **Description** from tool/content metadata

---

## ♿ Accessibility

- Semantic HTML5 structure
- ARIA labels on interactive elements
- Focus management on dynamic content
- Color contrast (WCAG AA target)
- Keyboard navigation support
- Screen reader friendly Hindi content

---

## 🔒 Privacy & Security

- **Zero server-side data collection**
- All processing client-side (WebAssembly, Canvas, PDF-lib)
- No cookies for tracking
- CSP headers via Next.js defaults
- AdSense only third-party (with consent)

---

## 📈 Performance Targets

| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| JS Bundle | < 150KB gzipped |
| Lighthouse Score | > 90 all categories |

---

## 🤝 Contributing

### Development Setup
```bash
# Fork & clone
git clone https://github.com/yourusername/tools-site.git
cd tools-site

# Create feature branch
git checkout -b feature/amazing-feature

# Make changes, test
npm run dev
npm run build
npm run lint

# Commit & push
git commit -m "feat: add amazing feature"
git push origin feature/amazing-feature

# Open Pull Request
```

### Code Style
- ES Modules, functional components
- JSDoc for type hints
- CSS variables for theming
- No external CSS frameworks

### Translation Contributions
1. Check `src/content/hi/` for missing translations
2. Translate markdown files (preserve frontmatter)
3. Update `src/dictionaries/hi.json` for new UI strings
4. Test Hindi layout rendering

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Next.js Team** - App Router, Turbopack, next/font
- **pdf-lib** - Client-side PDF manipulation
- **browser-image-compression** - WebAssembly image compression
- **Google Fonts** - Noto Sans Devanagari
- **Vercel** - Hosting platform

---

## 📞 Support

- **Issues**: GitHub Issues
- **Email**: support@toolshub.example.com
- **Documentation**: This README + inline code comments

---

**Built with ❤️ for India** 🇮🇳

*ToolsHub - Free, Fast, Private Calculators & Tools*
