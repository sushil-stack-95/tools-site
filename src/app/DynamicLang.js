'use client';

import { useEffect } from 'react';

export default function DynamicLang() {
  useEffect(() => {
    const lang = window.location.pathname.split('/')[1];
    if (lang === 'en' || lang === 'hi') {
      document.documentElement.lang = lang;
    }
  }, []);

  return null;
}