import { MetadataRoute } from "next";
import { faqItems } from "@/data/faq";
import { errorEntries } from "@/data/errors";
import diagnosisData from "@/data/diagnosis.json";

const BASE_URL = "https://payinchina.app";

type DiagnosisNode = { id: string; isResult?: boolean; lastModified?: string };
const diagnosis = diagnosisData as Record<string, DiagnosisNode>;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date("2026-10-25"), changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/diagnose`, lastModified: new Date("2026-10-25"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/guides/setup`, lastModified: new Date("2026-10-25"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/faq`, lastModified: new Date("2026-10-25"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/errors`, lastModified: new Date("2026-10-25"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/emergency`, lastModified: new Date("2026-10-25"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/fees`, lastModified: new Date("2026-11-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/about`, lastModified: new Date("2026-10-27"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/privacy`, lastModified: new Date("2026-10-27"), changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE_URL}/contact`, lastModified: new Date("2026-10-27"), changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE_URL}/terms`, lastModified: new Date("2026-10-27"), changeFrequency: "monthly", priority: 0.3 },
  ];

  const faqRoutes: MetadataRoute.Sitemap = faqItems.map((item) => ({
    url: `${BASE_URL}/faq/${item.slug}`,
    lastModified: new Date(item.lastVerified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const errorRoutes: MetadataRoute.Sitemap = errorEntries.map((item) => ({
    url: `${BASE_URL}/errors/${item.slug}`,
    lastModified: new Date(item.lastVerified),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // M9: exclude /diagnose/test from sitemap — "result_test" is the "ready to test
  // your setup" leaf node, not a dev/test route (the page is live and user-facing),
  // but its short slug looks spammy and it is reachable via the interactive tool.
  const diagnoseResultRoutes: MetadataRoute.Sitemap = Object.values(diagnosis)
    .filter((n) => n.isResult && n.id !== "result_test")
    .map((n) => ({
      url: `${BASE_URL}/diagnose/${n.id.replace(/^result_/, "").replace(/_/g, "-")}`,
      lastModified: new Date(n.lastModified ?? "2026-10-25"),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  return [...staticRoutes, ...faqRoutes, ...errorRoutes, ...diagnoseResultRoutes];
}
