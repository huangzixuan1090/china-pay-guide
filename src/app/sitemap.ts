import { MetadataRoute } from "next";
import { faqItems } from "@/data/faq";
import { errorEntries } from "@/data/errors";
import { diagnosisNodes, nodeIdToSlug } from "@/lib/diagnosis";
import { absolute, PILOT_PATHS, TRANSLATED_LOCALES, LOCALE_LASTMOD, hreflangFor, localePath } from "@/lib/i18n";
import { REDIRECTED_PATHS } from "@/lib/content-redirects";
import {
  aboutLastModified,
  contactLastModified,
  diagnoseIndexLastModified,
  emergencyLastModified,
  errorsIndexLastModified,
  faqIndexLastModified,
  feesLastModified,
  homeLastModified,
  privacyLastModified,
  setupLastModified,
  termsLastModified,
  diagnosisLastModified,
  errorLastVerified,
  faqLastVerified,
} from "@/lib/content-dates";

// Static routes and their priorities. Dates come from the central data-backed
// date module so pages and sitemap lastmod always use the same source.
const STATIC_ROUTES: { path: string; lastModified: string; priority: number }[] = [
  { path: "/", lastModified: homeLastModified, priority: 1.0 },
  { path: "/diagnose", lastModified: diagnoseIndexLastModified, priority: 0.9 },
  { path: "/guides/setup", lastModified: setupLastModified, priority: 0.8 },
  { path: "/faq", lastModified: faqIndexLastModified, priority: 0.8 },
  { path: "/errors", lastModified: errorsIndexLastModified, priority: 0.8 },
  { path: "/emergency", lastModified: emergencyLastModified, priority: 0.7 },
  { path: "/fees", lastModified: feesLastModified, priority: 0.7 },
  { path: "/about", lastModified: aboutLastModified, priority: 0.5 },
  { path: "/privacy", lastModified: privacyLastModified, priority: 0.3 },
  { path: "/contact", lastModified: contactLastModified, priority: 0.3 },
  { path: "/terms", lastModified: termsLastModified, priority: 0.3 },
];

function lastmod(value: string): Date {
  return new Date(value);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, lastModified, priority }) => ({
    url: absolute(path),
    lastModified: lastmod(lastModified),
    changeFrequency: "monthly" as const,
    priority,
  }));

  const faqRoutes: MetadataRoute.Sitemap = faqItems.map((item) => ({
    url: absolute(`/faq/${item.slug}`),
    lastModified: lastmod(faqLastVerified(item.slug)),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const errorRoutes: MetadataRoute.Sitemap = errorEntries.map((item) => ({
    url: absolute(`/errors/${item.slug}`),
    lastModified: lastmod(errorLastVerified(item.slug)),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Exclude /diagnose/test from the sitemap — "result_test" is the "ready to
  // test your setup" leaf node, not a standalone guide. The page stays live
  // and reachable via the interactive tool, but is noindex.
  const diagnoseResultRoutes: MetadataRoute.Sitemap = Object.values(diagnosisNodes)
    .filter((n) => n.isResult && n.id !== "result_test")
    .map((n) => {
      const path = `/diagnose/${nodeIdToSlug(n.id)}`;
      return { path, n };
    })
    .filter(({ path }) => !REDIRECTED_PATHS.has(path))
    .map(({ path, n }) => ({
      url: absolute(path),
      lastModified: lastmod(diagnosisLastModified(n.id)),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  // Translation pilot: only the translated pages, each with its hreflang set.
  const translatedRoutes: MetadataRoute.Sitemap = TRANSLATED_LOCALES.flatMap((locale) =>
    PILOT_PATHS.map((enPath) => ({
      url: absolute(localePath(enPath, locale)),
      lastModified: lastmod(LOCALE_LASTMOD[locale]),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: hreflangFor(enPath) },
    }))
  );

  return [...staticRoutes, ...faqRoutes, ...errorRoutes, ...diagnoseResultRoutes, ...translatedRoutes];
}
