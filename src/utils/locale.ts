import { DEFAULT_LOCALE, LOCALES, LOCALE_LABELS, type Locale } from "@/i18n/config";

type LocaleLinks = Partial<Record<Locale, string>>;

const normalizePath = (path: string) => {
  if (!path.startsWith("/")) return `/${path}`;
  return path;
};

const ensureTrailingSlash = (path: string) => {
  if (path === "/") return path;
  return path.endsWith("/") ? path : `${path}/`;
};

export const isLocale = (value: string | undefined): value is Locale =>
  value !== undefined && LOCALES.includes(value as Locale);

export const getLocaleFromPath = (pathname: string): Locale => {
  const [, maybeLocale] = pathname.split("/");
  return isLocale(maybeLocale) ? maybeLocale : DEFAULT_LOCALE;
};

export const stripLocaleFromPath = (pathname: string) => {
  const path = normalizePath(pathname);
  const [, maybeLocale, ...rest] = path.split("/");
  if (!isLocale(maybeLocale)) return path;
  const strippedPath = `/${rest.join("/")}`;
  return strippedPath === "/" ? strippedPath : strippedPath.replace(/\/+$/, "");
};

export const localizePath = (path: string, locale: Locale) => {
  const normalized = ensureTrailingSlash(normalizePath(path));
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  return ensureTrailingSlash(`/${locale}${normalized === "/" ? "" : normalized}`);
};

export const getLocaleLinksForPath = (path: string): Record<Locale, string> =>
  Object.fromEntries(LOCALES.map(locale => [locale, localizePath(path, locale)])) as Record<
    Locale,
    string
  >;

export const getCurrentPageLocaleLinks = (pathname: string): Record<Locale, string> =>
  getLocaleLinksForPath(stripLocaleFromPath(pathname));

export const getLocaleLabel = (locale: Locale) => LOCALE_LABELS[locale];

export type { LocaleLinks };
