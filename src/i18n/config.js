// Locale configuration shared across the site.
export const DEFAULT_LOCALE = "ja";
export const LOCALES = ["ja", "en", "es", "de", "tr", "pt", "zh"];

export const LOCALE_NAMES = {
  ja: "日本語",
  en: "English",
  es: "Español",
  de: "Deutsch",
  tr: "Türkçe",
  pt: "Português",
  zh: "中文",
};

// BCP-47 tags used for <html lang> and hreflang.
export const HREFLANG = {
  ja: "ja",
  en: "en",
  es: "es",
  de: "de",
  tr: "tr",
  pt: "pt",
  zh: "zh-Hans",
};

export const OG_LOCALE = {
  ja: "ja_JP",
  en: "en_US",
  es: "es_ES",
  de: "de_DE",
  tr: "tr_TR",
  pt: "pt_PT",
  zh: "zh_CN",
};

// Default locale lives at "/", others at "/<locale>/".
export function localePath(locale) {
  return locale === DEFAULT_LOCALE ? "/" : `/${locale}/`;
}
