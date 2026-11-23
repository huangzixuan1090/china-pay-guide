// Metadata helpers for the translated pilot pages.
import type { Metadata } from "next";
import { CONTENT } from "@/data/i18n";
import { absolute, hreflangFor, localePath, type PilotPath, type TranslatedLocale } from "@/lib/i18n";

export const OG_LOCALE: Record<TranslatedLocale, string> = {
  "zh-Hant": "zh_TW",
  ja: "ja_JP",
  ko: "ko_KR",
};

const DEFAULT_TITLE: Record<TranslatedLocale, string> = {
  "zh-Hant": "China Pay Guide — 支付寶、微信支付付款指南",
  ja: "China Pay Guide — Alipay・WeChat Pay 支払いガイド",
  ko: "China Pay Guide — 알리페이·위챗페이 결제 가이드",
};

export function layoutMetadata(locale: TranslatedLocale): Metadata {
  return {
    metadataBase: new URL("https://payinchina.app"),
    title: { default: DEFAULT_TITLE[locale], template: "%s — China Pay Guide" },
    authors: [{ name: "China Pay Guide" }],
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      siteName: "China Pay Guide",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "China Pay Guide" }],
    },
    twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
    },
  };
}

function pageMetadata(
  locale: TranslatedLocale,
  enPath: PilotPath,
  title: Metadata["title"],
  ogTitle: string,
  description: string,
  type: "website" | "article"
): Metadata {
  const url = absolute(localePath(enPath, locale));
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangFor(enPath) },
    openGraph: { type, url, title: ogTitle, description, locale: OG_LOCALE[locale] },
  };
}

export function homeMetadata(locale: TranslatedLocale): Metadata {
  const { title, description } = CONTENT[locale].home;
  return pageMetadata(locale, "/", { absolute: `${title} — China Pay Guide` }, title, description, "website");
}

export function feesMetadata(locale: TranslatedLocale): Metadata {
  const c = CONTENT[locale].fees;
  return pageMetadata(locale, c.enPath, c.question, c.question, c.shortAnswer, "article");
}

export function diagnoseMetadata(locale: TranslatedLocale, key: "prepaid" | "enable3ds"): Metadata {
  const c = CONTENT[locale][key];
  return pageMetadata(locale, c.enPath, c.title, c.title, c.description, "article");
}
