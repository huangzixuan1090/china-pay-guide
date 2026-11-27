import type { NextConfig } from "next";

import { CONTENT_REDIRECTS } from "./src/lib/content-redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/setup", destination: "/guides/setup", permanent: true },
      ...CONTENT_REDIRECTS.map((redirect) => ({
        source: redirect.source,
        destination: redirect.destination,
        statusCode: 301,
      })),
    ];
  },
  // H10: security headers for all routes (no CSP per audit recommendation)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    inlineCss: true,
    // Multiple root layouts (English + translated pilot locales) need a global 404.
    globalNotFound: true,
  },
};

export default nextConfig;
