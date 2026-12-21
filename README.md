# China Pay Guide

Source for [payinchina.app](https://payinchina.app), an independent guide for foreign visitors using Alipay and WeChat Pay in mainland China. The site includes an interactive diagnosis tool, error-message lookup, setup guide, fees and limits reference, and a translation pilot for 繁體中文, 日本語, and 한국어.

## Development

```bash
npm ci
npm run dev                 # local development server
npm run lint                # ESLint
npm run validate:diagnosis  # check diagnosis tree targets/reachability/dates
npm run build               # production build (runs validate:diagnosis first)
npm run start               # serve the production build
```

## Project structure

- `src/app/(en)/` — English pages (home, diagnosis tool, FAQ, error lookup, guides, fees, emergency, legal pages).
- `src/app/(zh-hant|ja|ko)/` — translated pilot routes for the four paths listed in `PILOT_PATHS` in `src/lib/i18n.ts`.
- `src/components/` — shared UI components, including translated-page components under `src/components/i18n/`.
- `src/data/` — FAQ/error content, diagnosis decision tree (`diagnosis.json`), and translated copy.
- `src/lib/` — i18n/locale helpers, diagnosis helpers, metadata helpers, content-date derivation (`content-dates.ts`), feedback limits (`feedback.ts`), and redirect definitions.
- `src/app/sitemap.ts`, `src/app/robots.ts`, `next.config.ts` — sitemap, robots, redirects, and security headers.
- `scripts/validate-diagnosis.mjs` — checks that every diagnosis option points to an existing node, every node is reachable from `start`, and every result has a title, cause, steps, and `YYYY-MM-DD` last-modified date.
- `public/` — static assets, `llms.txt`, and `ai-catalog.json`.

## Content and data notes

- Source citations and visible factual copy are kept in the data/page files; factual edits should be verified against official English primary sources. `public/llms.txt` should stay in sync with the pages and data.
- Redirects are defined in `src/lib/content-redirects.ts` and `next.config.ts` (all content redirects and `/setup` return 301). `/diagnose/payment-declined` redirects to `/faq/payment-declined`.
- The diagnosis tool is URL-driven (`/diagnose?path=...`), so navigation works without client-side JavaScript. The decision tree is validated before every build.
- Visible dates, JSON-LD dates, and sitemap lastmod values are derived from `lastVerified`/`lastModified` data via `src/lib/content-dates.ts`; do not add hand-written date fallback maps. Static page dates live in `STATIC_PAGE_DATES` in that module.
- Feedback is best-effort and stored as JSON lines; see `src/app/actions/feedback.ts` and the privacy policy. Comments are capped at 500 characters (client `maxLength` and server validation), and submissions have a simple in-memory per-target rate limit with no extra identifiers collected.
- `/diagnose/test` stays live but `noindex` and excluded from the sitemap.
