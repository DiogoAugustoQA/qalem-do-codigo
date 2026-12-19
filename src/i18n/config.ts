export const LOCALES = ["pt", "en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export const LOCALE_META: Record<
  Locale,
  {
    code: string;
    label: string;
    nativeLabel: string;
    htmlLang: string;
    ogLocale: string;
  }
> = {
  pt: {
    code: "PT",
    label: "Português",
    nativeLabel: "Português (BR)",
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
  },
  en: {
    code: "EN",
    label: "English",
    nativeLabel: "English",
    htmlLang: "en",
    ogLocale: "en_US",
  },
  es: {
    code: "ES",
    label: "Español",
    nativeLabel: "Español",
    htmlLang: "es",
    ogLocale: "es_ES",
  },
};

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  if (normalized === "/") {
    return `/${locale}`;
  }
  return `/${locale}${normalized}`;
}

export function stripLocaleFromPathname(pathname: string): string {
  if (!pathname) return "/";
  for (const loc of LOCALES) {
    if (pathname === `/${loc}`) return "/";
    if (pathname.startsWith(`/${loc}/`)) {
      return pathname.slice(loc.length + 1) || "/";
    }
  }
  return pathname;
}
