import { MetadataRoute } from "next";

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
    sitemap: "https://payinchina.app/sitemap.xml",
  };
}
