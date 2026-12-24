import { NextResponse } from 'next/server';

const supportedLangs = ['en', 'hi'];
const defaultLang = 'en';

export function proxy(request) {
  const pathname = request.nextUrl.pathname;
  
  // Check if pathname already has a supported language
  const pathnameHasLang = supportedLangs.some(
    (lang) => pathname.startsWith(`/${lang}/`) || pathname === `/${lang}`
  );
  
  if (pathnameHasLang) {
    return NextResponse.next();
  }
  
  // Redirect root to default language
  if (pathname === '/') {
    return NextResponse.redirect(new URL(`/${defaultLang}`, request.url));
  }
  
  // Redirect other paths to include default language
  return NextResponse.redirect(new URL(`/${defaultLang}${pathname}`, request.url));
}

export const config = {
  matcher: [
    '/((?!api|admin|_next/static|_next/image|favicon.ico|icon.svg|manifest.webmanifest|robots.txt|sitemap.xml|ads.txt|app-ads.txt|images|mupdf).*)',
  ],
};