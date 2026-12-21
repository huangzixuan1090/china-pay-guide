# China Pay Guide

Source for [payinchina.app](https://payinchina.app), an independent guide for foreign visitors using Alipay and WeChat Pay in mainland China. The site includes an interactive diagnosis tool, error-message lookup, setup guide, fees and limits reference, and a translation pilot for 繁體中文, 日本語, and 한국어.

## Development

```bash
npm ci
npm run dev      # local development server
npm run lint     # ESLint
npm run build    # production build
npm run start    # serve the production build
```

## Project structure

- `src/app/(en)/` — English pages (home, diagnosis tool, FAQ, error lookup, guides, fees, emergency, legal pages).
- `src/app/(zh-hant|ja|ko)/` — translated pilot routes for the four paths listed in `PILOT_PATHS` in `src/lib/i18n.ts`.
- `src/components/` — shared UI components, including translated-page components under `src/components/i18n/`.
- `src/data/` — FAQ/error content, diagnosis decision tree (`diagnosis.json`), and translated copy.
- `src/lib/` — i18n/locale helpers, diagnosis helpers, metadata helpers, and redirect definitions.
- `src/app/sitemap.ts`, `src/app/robots.ts`, `next.config.ts` — sitemap, robots, redirects, and security headers.
- `public/` — static assets, `llms.txt`, and `ai-catalog.json`.

## Content and data notes

- Source citations and visible factual copy are kept in the data/page files; factual edits should be verified against official English sources.
- Redirects are defined in `src/lib/content-redirects.ts` and `next.config.ts`.
- The diagnosis tool is URL-driven (`/diagnose?path=...`), so navigation works without client-side JavaScript.
- Feedback is best-effort and stored as JSON lines; see `src/app/actions/feedback.ts` and the privacy policy.
