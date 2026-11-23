// Traditional Chinese pilot (2026-11-23): only these English pages have a
// translated counterpart. Every other /zh-hant/* URL must 404, and English
// pages outside this map get no zh-Hant hreflang.
export const BASE_URL = "https://payinchina.app";

export const ZH_HANT_PAIRS: Record<string, string> = {
  "/": "/zh-hant",
  "/faq/fees-and-limits": "/zh-hant/faq/fees-and-limits",
  "/diagnose/prepaid-unsupported": "/zh-hant/diagnose/prepaid-unsupported",
  "/diagnose/enable-3ds": "/zh-hant/diagnose/enable-3ds",
};

// Date the zh-Hant pages were written. Used for the sitemap lastmod.
export const ZH_HANT_LASTMOD = "2026-11-23";

function absolute(path: string): string {
  return path === "/" ? BASE_URL : `${BASE_URL}${path}`;
}

/** hreflang map for an English path, or undefined if it has no zh-Hant pair. */
export function hreflangFor(enPath: string): Record<string, string> | undefined {
  const zh = ZH_HANT_PAIRS[enPath];
  if (!zh) return undefined;
  return {
    en: absolute(enPath),
    "zh-Hant": absolute(zh),
    "x-default": absolute(enPath),
  };
}
