import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/i18n";

export default function robots(): MetadataRoute.Robots {
  // M6: explicit Allow for major AI/search bots so their directives are unambiguous
  const aiBots = [
    "GPTBot",
    "ClaudeBot",
    "Claude-SearchBot",
    "OAI-SearchBot",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiBots.map((bot) => ({ userAgent: bot, allow: "/" })),
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
