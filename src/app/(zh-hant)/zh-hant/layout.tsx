// Root layout for the Traditional Chinese pilot pages (/zh-hant/*).
// Separate from the English root layout so <html lang> is correct at build
// time without making every page dynamic.
import Link from "next/link";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "../../globals.css";
import { Analytics } from "@vercel/analytics/next";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://payinchina.app"),
  title: {
    default: "China Pay Guide — 支付寶、微信支付付款指南",
    template: "%s — China Pay Guide",
  },
  authors: [{ name: "China Pay Guide" }],
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "China Pay Guide",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "China Pay Guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
};

const ZH_FONT_STACK =
  'var(--font-geist), "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", -apple-system, sans-serif';

export default function ZhHantLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" className={`${geist.variable} h-full`}>
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ background: "#f5f5f2", fontFamily: ZH_FONT_STACK }}
      >
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
            <Link href="/zh-hant" className="font-bold text-base tracking-tight text-gray-900">
              China<span style={{ color: "#8ab000" }}>Pay</span> Guide
            </Link>
            <Link
              href="/diagnose"
              hrefLang="en"
              className="text-sm font-semibold px-4 py-2 rounded-full"
              style={{ background: "#c8ff00", color: "#111" }}
            >
              診斷問題（英文）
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
              <p className="text-white/40 text-sm">每月更新。與支付寶、微信支付沒有從屬關係。</p>
            </div>
            <div className="flex gap-8 text-sm text-white/50">
              <div className="flex flex-col gap-2">
                <span className="text-white/20 text-xs uppercase tracking-widest mb-1">繁體中文頁面</span>
                <Link href="/zh-hant" className="hover:text-white transition-colors">首頁</Link>
                <Link href="/zh-hant/faq/fees-and-limits" className="hover:text-white transition-colors">手續費與限額</Link>
                <Link href="/zh-hant/diagnose/prepaid-unsupported" className="hover:text-white transition-colors">卡片不被接受</Link>
                <Link href="/zh-hant/diagnose/enable-3ds" className="hover:text-white transition-colors">開啟 3D Secure</Link>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-white/20 text-xs uppercase tracking-widest mb-1">英文頁面</span>
                <Link href="/about" hrefLang="en" className="hover:text-white transition-colors">關於我們</Link>
                <Link href="/contact" hrefLang="en" className="hover:text-white transition-colors">聯絡</Link>
                <Link href="/terms" hrefLang="en" className="hover:text-white transition-colors">使用條款</Link>
                <Link href="/privacy" hrefLang="en" className="hover:text-white transition-colors">隱私權政策</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
