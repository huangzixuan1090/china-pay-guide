// Translation pilot (zh-Hant, ja, ko; 2026-11-23): only these English pages
// have translated counterparts. Every other /zh-hant/*, /ja/* or /ko/* URL
// must 404, and English pages outside PILOT_PATHS get no hreflang.
export const BASE_URL = "https://payinchina.app";

export type Locale = "en" | "zh-Hant" | "ja" | "ko";
export type TranslatedLocale = Exclude<Locale, "en">;

export const LOCALE_ORDER: Locale[] = ["en", "zh-Hant", "ja", "ko"];
export const TRANSLATED_LOCALES: TranslatedLocale[] = ["zh-Hant", "ja", "ko"];

export const LOCALE_PREFIX: Record<TranslatedLocale, string> = {
  "zh-Hant": "/zh-hant",
  ja: "/ja",
  ko: "/ko",
};

export const LOCALE_LABEL: Record<Locale, string> = {
  en: "English",
  "zh-Hant": "繁體中文",
  ja: "日本語",
  ko: "한국어",
};

// Date each translation was written. Used for the sitemap lastmod.
export const LOCALE_LASTMOD: Record<TranslatedLocale, string> = {
  "zh-Hant": "2026-11-23",
  ja: "2026-11-23",
  ko: "2026-11-23",
};

export const PILOT_PATHS = [
  "/",
  "/faq/fees-and-limits",
  "/diagnose/prepaid-unsupported",
  "/diagnose/enable-3ds",
] as const;
export type PilotPath = (typeof PILOT_PATHS)[number];

export function isPilotPath(enPath: string): enPath is PilotPath {
  return (PILOT_PATHS as readonly string[]).includes(enPath);
}

/** Site-relative path of a pilot page in the given locale. */
export function localePath(enPath: PilotPath, locale: Locale): string {
  if (locale === "en") return enPath;
  return LOCALE_PREFIX[locale] + (enPath === "/" ? "" : enPath);
}

export function absolute(path: string): string {
  return path === "/" ? BASE_URL : `${BASE_URL}${path}`;
}

/** hreflang map for an English path, or undefined if it is not a pilot page. */
export function hreflangFor(enPath: string): Record<string, string> | undefined {
  if (!isPilotPath(enPath)) return undefined;
  const languages: Record<string, string> = {};
  for (const locale of LOCALE_ORDER) languages[locale] = absolute(localePath(enPath, locale));
  languages["x-default"] = absolute(enPath);
  return languages;
}
