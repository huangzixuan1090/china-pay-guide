// Needed because English and each translated locale use separate root layouts, so
// unmatched URLs (including untranslated /zh-hant/*, /ja/*, /ko/* paths) have no single
// layout to render a 404 inside.
import Link from "next/link";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import NavWrapper from "@/components/NavWrapper";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  title: "404: This page could not be found.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased" style={{ background: "#f5f5f2" }}>
        <NavWrapper />
        <main className="flex-1 max-w-2xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">404: This page could not be found.</h1>
          <Link href="/" className="text-sm underline underline-offset-4">Back to China Pay Guide</Link>
        </main>
      </body>
    </html>
  );
}
