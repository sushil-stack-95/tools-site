import enDict from '@/dictionaries/en.json';
import hiDict from '@/dictionaries/hi.json';

const dictionaries = {
  en: enDict,
  hi: hiDict,
};

export function getDictionary(lang) {
  return dictionaries[lang] || dictionaries.en;
}

export function getSupportedLangs() {
  return Object.keys(dictionaries);
}

export function isValidLang(lang) {
  return lang in dictionaries;
}