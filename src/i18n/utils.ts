export type Lang = 'id' | 'en';

export function getLang(currentLocale?: string): Lang {
  return currentLocale === 'en' ? 'en' : 'id';
}

export function getLocaleHref(lang: Lang): string {
  return lang === 'en' ? '/en/' : '/';
}
