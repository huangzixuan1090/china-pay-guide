// Shared <html> shell for the translated pilot root layouts (/zh-hant, /ja,
// /ko). Each locale has its own root layout so <html lang> is correct in the
// static HTML without making every page dynamic.
import Link from "next/link";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CONTENT } from "@/data/i18n";
import { PILOT_PATHS, localePath, type TranslatedLocale } from "@/lib/i18n";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

// System CJK fonts only (no web font download); Geist covers Latin text.
const FONT_STACK: Record<TranslatedLocale, string> = {
  "zh-Hant":
    'var(--font-geist), "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", -apple-system, sans-serif',
  ja: 'var(--font-geist), "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Yu Gothic", Meiryo, -apple-system, sans-serif',
  ko: 'var(--font-geist), "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", -apple-system, sans-serif',
};

export default function LocaleRoot({
  locale,
  children,
}: {
  locale: TranslatedLocale;
  children: React.ReactNode;
}) {
  const ui = CONTENT[locale].ui;
  const home = localePath("/", locale);
  return (
    <html lang={locale} className={`${geist.variable} h-full`}>
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ background: "#f5f5f2", fontFamily: FONT_STACK[locale] }}
      >
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
            <Link href={home} className="font-bold text-base tracking-tight text-gray-900">
              China<span style={{ color: "#8ab000" }}>Pay</span> Guide
            </Link>
            <Link
              href="/diagnose"
              hrefLang="en"
              className="text-sm font-semibold px-4 py-2 rounded-full"
              style={{ background: "#c8ff00", color: "#111" }}
            >
              {ui.headerCta}
            </Link>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <Analytics />
        <footer style={{ background: "#111", color: "white" }}>
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-start gap-6">
            <div>
              <div className="font-bold text-base mb-1">
                China<span style={{ color: "#c8ff00" }}>Pay</span> Guide
              </div>
              <p className="text-white/40 text-sm">{ui.footerTagline}</p>
            </div>
            <div className="flex gap-8 text-sm text-white/50">
              <div className="flex flex-col gap-2">
                <span className="text-white/20 text-xs uppercase tracking-widest mb-1">{ui.footerLocalHeading}</span>
                {PILOT_PATHS.map((p, i) => (
                  <Link key={p} href={localePath(p, locale)} className="hover:text-white transition-colors">
                    {ui.footerLocalLinks[i]}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-white/20 text-xs uppercase tracking-widest mb-1">{ui.footerEnHeading}</span>
                <Link href="/about" hrefLang="en" className="hover:text-white transition-colors">{ui.footerEnLinks.about}</Link>
                <Link href="/contact" hrefLang="en" className="hover:text-white transition-colors">{ui.footerEnLinks.contact}</Link>
                <Link href="/terms" hrefLang="en" className="hover:text-white transition-colors">{ui.footerEnLinks.terms}</Link>
                <Link href="/privacy" hrefLang="en" className="hover:text-white transition-colors">{ui.footerEnLinks.privacy}</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
