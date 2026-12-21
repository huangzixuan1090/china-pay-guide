import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "../globals.css";
import NavWrapper from "@/components/NavWrapper";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { BASE_URL } from "@/lib/i18n";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "China Pay Guide — Alipay & WeChat Pay for Tourists",
    template: "%s — China Pay Guide",
  },
  description:
    "Interactive troubleshooting and setup guides for Alipay and WeChat Pay as a foreign visitor in China. Fix payment failures, verify your passport, and link your card.",
  authors: [{ name: "China Pay Guide" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "China Pay Guide",
    title: "China Pay Guide — Alipay & WeChat Pay for Tourists",
    description:
      "Fix Alipay and WeChat Pay issues fast. Interactive diagnosis tool, step-by-step setup guides, and emergency alternatives for foreign visitors in China.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "China Pay Guide — Alipay & WeChat Pay for Tourists",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "China Pay Guide — Alipay & WeChat Pay for Tourists",
    description:
      "Fix Alipay and WeChat Pay issues fast. Interactive diagnosis tool for foreign visitors in China.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: BASE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased" style={{ background: "#f5f5f2" }}>
        <NavWrapper />
        <main className="flex-1">{children}</main>
        <Analytics />
        <footer style={{ background: "#111", color: "white" }} className="mt-0">
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-start gap-6">
            <div>
              <div className="font-bold text-base mb-1">
                China<span style={{ color: "#c8ff00" }}>Pay</span> Guide
              </div>
              <p className="text-white/40 text-sm">Updated monthly. Not affiliated with Alipay or WeChat Pay.</p>
            </div>
            <div className="flex gap-8 text-sm text-white/50">
              <div className="flex flex-col gap-2">
                <span className="text-white/20 text-xs uppercase tracking-widest mb-1">Pages</span>
                <Link href="/guides/setup" className="hover:text-white transition-colors">Setup Guide</Link>
                <Link href="/diagnose" className="hover:text-white transition-colors">Diagnose</Link>
                <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
                <Link href="/emergency" className="hover:text-white transition-colors">Emergency</Link>
                <Link href="/fees" className="hover:text-white transition-colors">Fees &amp; Limits</Link>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-white/20 text-xs uppercase tracking-widest mb-1">Site</span>
                <Link href="/about" className="hover:text-white transition-colors">About</Link>
                <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
