import './globals.css';
import DynamicLang from './DynamicLang';
import { Noto_Sans_Devanagari, Outfit, DM_Sans } from 'next/font/google';

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  variable: '--font-noto-devanagari',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://onlinetooldesk.com').replace(/\/$/, '');

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'ToolDesk - Free Online Calculators & Tools', template: '%s | ToolDesk' },
  description: 'Free EMI, SIP, GST calculators and image/PDF tools. All tools run in your browser.',
};

export default function RootLayout({ children }) {
  const ads = process.env.NEXT_PUBLIC_ADSENSE_ID;
  const ga = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html className={`${notoDevanagari.variable} ${outfit.variable} ${dmSans.variable}`} lang="en">
      <head>
        {ads && <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ads}`} crossOrigin="anonymous" />}
        <script src="https://checkout.razorpay.com/v1/checkout.js" defer />
        {ga && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`,
              }}
            />
          </>
        )}
        <DynamicLang />
      </head>
      <body>
        <div className={notoDevanagari.variable}>{children}</div>
      </body>
    </html>
  );
}
