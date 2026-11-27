import { MetadataRoute } from "next";
import { faqItems } from "@/data/faq";
import { errorEntries } from "@/data/errors";
import diagnosisData from "@/data/diagnosis.json";
import { PILOT_PATHS, TRANSLATED_LOCALES, LOCALE_LASTMOD, hreflangFor, localePath } from "@/lib/i18n";
import { REDIRECTED_PATHS } from "@/lib/content-redirects";

const BASE_URL = "https://payinchina.app";

type DiagnosisNode = { id: string; isResult?: boolean; lastModified?: string };
const diagnosis = diagnosisData as Record<string, DiagnosisNode>;

// Last-modified dates derived from git history of the source file or data
// that generates each route. Pages edited in the 2026-11-14 branch use that
// date. Do not invent dates or stamp every URL as today.
const STATIC_LASTMOD: Record<string, string> = {
  "/": "2026-11-27",
  "/diagnose": "2026-10-27",
  "/guides/setup": "2026-10-27",
  "/faq": "2026-11-27",
  "/errors": "2026-11-27",
  "/emergency": "2026-10-27",
  "/fees": "2026-11-07",
  "/about": "2026-10-27",
  "/privacy": "2026-10-27",
  "/contact": "2026-10-27",
  "/terms": "2026-10-27",
};

// Fallback when lastVerified is not a full YYYY-MM-DD date. Edited items
// in faq.ts already have lastVerified: "2026-11-14".
const FAQ_LASTMOD: Record<string, string> = {
  "alipay-or-wechat-pay": "2026-10-25",
  "link-foreign-card": "2026-10-27",
  "passport-verification-failed": "2026-10-27",
  "payment-declined": "2026-10-27",
  "account-restricted-sudden": "2026-10-27",
  "account-restricted-verify": "2026-11-14",
  "fees-and-limits": "2026-11-14",
  "vpn-warning": "2026-11-14",
  "alternatives-to-apps": "2026-10-27",
  "card-binding-failed": "2026-10-27",
  "gdpr-face-scan-blocked": "2026-11-14",
  "sms-code-not-arriving": "2026-10-27",
  "personal-vs-merchant-qr": "2026-10-25",
};

// Title suffix shortened on every error URL in this branch (2026-11-14).
const ERROR_TITLE_SUFFIX_UPDATED = "2026-11-14";

// Fallback when a diagnose result has no lastModified field.
const DIAGNOSE_LASTMOD: Record<string, string> = {
  "result_download": "2026-10-27",
  "result_register": "2026-11-14",
  "result_wechat_register": "2026-11-07",
  "result_passport_verify": "2026-10-27",
  "result_link_card": "2026-10-27",
  "result_app_issue": "2026-10-27",
  "result_payment_declined": "2026-10-27",
  "result_merchant_scan": "2026-10-25",
  "result_wechat_pay_missing": "2026-10-25",
  "result_restricted_sudden": "2026-11-14",
  "result_restricted_verify": "2026-10-27",
  "result_restricted_china_card": "2026-10-25",
  "result_vpn_on": "2026-10-27",
  "result_declined_bank": "2026-10-27",
  "result_declined_cashadvance": "2026-11-14",
  "result_amex_unsupported": "2026-10-27",
  "result_prepaid_unsupported": "2026-11-14",
  "result_enable_3ds": "2026-10-27",
  "result_name_mismatch_bind": "2026-11-14",
  "result_gdpr_face_scan": "2026-11-14",
};

function isIsoDate(value: string | undefined): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function requireIsoDate(value: string | undefined, id: string): string {
  if (!isIsoDate(value)) {
    throw new Error(`Missing YYYY-MM-DD sitemap lastmod for ${id}`);
  }
  return value;
}

function lastmod(value: string): Date {
  return new Date(value);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = Object.entries(STATIC_LASTMOD).map(
    ([path, date]) => ({
      url: path === "/" ? BASE_URL : `${BASE_URL}${path}`,
      lastModified: lastmod(date),
      changeFrequency: "monthly" as const,
      priority:
        path === "/" ? 1.0
        : path === "/diagnose" ? 0.9
        : path === "/guides/setup" || path === "/faq" || path === "/errors" ? 0.8
        : path === "/emergency" || path === "/fees" ? 0.7
        : path === "/about" ? 0.5
        : 0.3,
    })
  );

  const faqRoutes: MetadataRoute.Sitemap = faqItems.map((item) => ({
    url: `${BASE_URL}/faq/${item.slug}`,
    lastModified: lastmod(
      requireIsoDate(
        isIsoDate(item.lastVerified) ? item.lastVerified : FAQ_LASTMOD[item.slug],
        `/faq/${item.slug}`
      )
    ),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const errorRoutes: MetadataRoute.Sitemap = errorEntries.map((item) => ({
    url: `${BASE_URL}/errors/${item.slug}`,
    lastModified: lastmod(
      isIsoDate(item.lastVerified) && item.lastVerified > ERROR_TITLE_SUFFIX_UPDATED
        ? item.lastVerified
        : ERROR_TITLE_SUFFIX_UPDATED
    ),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Exclude /diagnose/test from the sitemap — "result_test" is the "ready to
  // test your setup" leaf node, not a standalone guide. The page stays live
  // and reachable via the interactive tool, but is noindex.
  const diagnoseResultRoutes: MetadataRoute.Sitemap = Object.values(diagnosis)
    .filter((n) => n.isResult && n.id !== "result_test")
    .map((n) => {
      const path = `/diagnose/${n.id.replace(/^result_/, "").replace(/_/g, "-")}`;
      return { path, n };
    })
    .filter(({ path }) => !REDIRECTED_PATHS.has(path))
    .map(({ path, n }) => ({
      url: `${BASE_URL}${path}`,
      lastModified: lastmod(
        requireIsoDate(
          isIsoDate(n.lastModified) ? n.lastModified : DIAGNOSE_LASTMOD[n.id],
          n.id
        )
      ),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  // Translation pilot: only the translated pages, each with its hreflang set.
  const translatedRoutes: MetadataRoute.Sitemap = TRANSLATED_LOCALES.flatMap((locale) =>
    PILOT_PATHS.map((enPath) => ({
      url: `${BASE_URL}${localePath(enPath, locale)}`,
      lastModified: lastmod(LOCALE_LASTMOD[locale]),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: hreflangFor(enPath) },
    }))
  );

  return [...staticRoutes, ...faqRoutes, ...errorRoutes, ...diagnoseResultRoutes, ...translatedRoutes];
}
