import { faqItems } from "@/data/faq";
import { errorEntries } from "@/data/errors";
import { diagnosisNodes } from "@/lib/diagnosis";
import { assertIsoDate } from "@/lib/meta";

// Dates for static pages whose content is not generated from FAQ, error, or
// diagnosis data. Every page and the sitemap read the same values below, so
// the visible date and structured-data lastmod cannot drift apart.
export const STATIC_PAGE_DATES = {
  setup: "2026-12-11",
  emergency: "2026-12-11",
  about: "2026-10-27",
  privacy: "2026-10-27",
  contact: "2026-10-27",
  terms: "2026-10-27",
} as const;

function latestDate(values: string[], label: string): string {
  if (values.length === 0) throw new Error(`No dates available for ${label}`);
  let latest = assertIsoDate(values[0], label);
  for (const value of values.slice(1)) {
    const date = assertIsoDate(value, label);
    if (date > latest) latest = date;
  }
  return latest;
}

export function faqLastVerified(slug: string): string {
  const item = faqItems.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Unknown FAQ slug: ${slug}`);
  return assertIsoDate(item.lastVerified, `/faq/${slug}`);
}

export function errorLastVerified(slug: string): string {
  const entry = errorEntries.find((item) => item.slug === slug);
  if (!entry) throw new Error(`Unknown error slug: ${slug}`);
  return assertIsoDate(entry.lastVerified, `/errors/${slug}`);
}

export function diagnosisLastModified(nodeId: string): string {
  const node = diagnosisNodes[nodeId];
  if (!node) throw new Error(`Unknown diagnosis node: ${nodeId}`);
  return assertIsoDate(node.lastModified, `/diagnose/${nodeId}`);
}

export const setupLastModified = assertIsoDate(STATIC_PAGE_DATES.setup, "/guides/setup");
export const emergencyLastModified = assertIsoDate(STATIC_PAGE_DATES.emergency, "/emergency");
export const aboutLastModified = assertIsoDate(STATIC_PAGE_DATES.about, "/about");
export const privacyLastModified = assertIsoDate(STATIC_PAGE_DATES.privacy, "/privacy");
export const contactLastModified = assertIsoDate(STATIC_PAGE_DATES.contact, "/contact");
export const termsLastModified = assertIsoDate(STATIC_PAGE_DATES.terms, "/terms");

export const faqIndexLastModified = latestDate(
  faqItems.map((item) => item.lastVerified),
  "/faq"
);

export const errorsIndexLastModified = latestDate(
  errorEntries.map((entry) => entry.lastVerified),
  "/errors"
);

export const diagnoseIndexLastModified = latestDate(
  Object.values(diagnosisNodes)
    .filter((node) => node.isResult)
    .map((node) => node.lastModified ?? ""),
  "/diagnose"
);

/** The fees page mirrors the sourced fees-and-limits FAQ entry. */
export const feesLastModified = faqLastVerified("fees-and-limits");

export const homeLastModified = latestDate(
  [
    faqIndexLastModified,
    errorsIndexLastModified,
    diagnoseIndexLastModified,
    feesLastModified,
    setupLastModified,
    emergencyLastModified,
    aboutLastModified,
    privacyLastModified,
    contactLastModified,
    termsLastModified,
  ],
  "/"
);
