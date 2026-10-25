import { MetadataRoute } from "next";
import { faqItems } from "@/data/faq";
import { errorEntries } from "@/data/errors";

const BASE_URL = "https://chinapayguide.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1.0 },
    { url: `${BASE_URL}/diagnose`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/guides/setup`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/faq`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/errors`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/emergency`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/fees`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const faqRoutes: MetadataRoute.Sitemap = faqItems.map((item) => ({
    url: `${BASE_URL}/faq/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const errorRoutes: MetadataRoute.Sitemap = errorEntries.map((item) => ({
    url: `${BASE_URL}/errors/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...faqRoutes, ...errorRoutes];
}
