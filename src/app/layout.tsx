import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "China Pay Guide — Alipay & WeChat Pay for Tourists",
  description:
    "Interactive troubleshooting and setup guides for Alipay and WeChat Pay as a foreign visitor in China. Fix payment failures, verify your passport, and link your card.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-gray-50 font-sans antialiased">
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-200 bg-white mt-16">
          <div className="max-w-3xl mx-auto px-4 py-8 text-sm text-gray-500 flex flex-col sm:flex-row justify-between gap-2">
            <span>China Pay Guide — updated monthly</span>
            <span>Not affiliated with Alipay or WeChat Pay</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
