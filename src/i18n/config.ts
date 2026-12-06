// src/i18n/config.ts

export type Locale = 'sv' | 'en';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: readonly Locale[] = ['en'] as const;
export const LANG_STORAGE_KEY = '1upcustomsandrepairs_lang';

/**
 * Routes that intentionally stay outside the global routing helpers.
 * - /affiliate/ has its own country/language switcher in src/pages/affiliate.astro
 * - /tracker/ is an internal noindex utility
 * - /admin/ is an internal noindex product admin utility
 */
export const EXCLUDED_PREFIXES = ['/affiliate', '/tracker', '/admin'] as const;

export function isExcludedFromI18n(pathname: string): boolean {
  const clean = stripLocalePrefix(pathname);
  return EXCLUDED_PREFIXES.some(
    (prefix) => clean === prefix || clean.startsWith(`${prefix}/`)
  );
}

export function getLangFromUrl(_url: URL): Locale {
  return 'en';
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === '/en' || pathname === '/en/') {
    return '/';
  }
  if (pathname.startsWith('/en/')) {
    return pathname.slice(3);
  }
  return pathname || '/';
}

export function ensureTrailingSlash(path: string): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;

  const queryIndex = withoutHash.indexOf('?');
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : '';
  let pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;

  if (!pathname) pathname = '/';

  const lastSegment = pathname.split('/').pop() || '';
  if (!pathname.endsWith('/') && !lastSegment.includes('.')) {
    pathname = `${pathname}/`;
  }

  return `${pathname}${query}${hash}`;
}

export function hasEnglishPage(_pathname: string): boolean {
  return false;
}

export function getLocalizedPath(path: string, _lang: Locale = 'en'): string {
  if (
    !path ||
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('sms:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const withoutHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;

  const queryIndex = withoutHash.indexOf('?');
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : '';
  const rawPathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;

  const cleanPathname = stripLocalePrefix(rawPathname.startsWith('/') ? rawPathname : `/${rawPathname}`);

  return ensureTrailingSlash(`${cleanPathname}${query}${hash}`);
}

export function getAlternatePath(pathname: string, _targetLang: Locale): string {
  return getLocalizedPath(pathname, 'en');
}
