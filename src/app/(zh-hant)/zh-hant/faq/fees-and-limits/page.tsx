import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import LangSwitch from "@/components/LangSwitch";
import { feesAndLimitsZh as item } from "@/data/zh-hant";
import { BASE_URL, hreflangFor } from "@/lib/zhHant";

const url = `${BASE_URL}/zh-hant/faq/fees-and-limits`;

export const metadata: Metadata = {
  title: item.question,
  description: item.shortAnswer,
  alternates: { canonical: url, languages: hreflangFor(item.enPath) },
  openGraph: { type: "article", url, title: item.question, description: item.shortAnswer, locale: "zh_TW" },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: item.question,
  url,
  inLanguage: "zh-Hant",
  dateModified: item.lastVerified,
  author: { "@type": "Organization", name: "China Pay Guide", url: BASE_URL },
  publisher: { "@type": "Organization", name: "China Pay Guide", url: BASE_URL },
};

export default function FeesAndLimitsZhPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd
        items={[
          { name: "首頁", url: `${BASE_URL}/zh-hant` },
          { name: item.question, url },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <Link href="/zh-hant" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← 返回首頁
      </Link>
      <LangSwitch href={item.enPath} to="en" className="ml-4 text-gray-500" />

      <div className="text-xs text-gray-400 mb-2">
        {item.categoryLabel} · 最後核實：{item.lastVerified}
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">{item.question}</h1>

      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg px-4 py-3 mb-6">
        <p className="text-blue-900 text-sm leading-relaxed">{item.shortAnswer}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xs font-semibold text-gray-500 tracking-wide mb-3">逐步說明</h2>
        <ol className="space-y-3">
          {item.steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <span className="text-gray-700 leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-4 mb-6">
        <h2 className="text-xs font-semibold text-amber-800 tracking-wide mb-2">常見誤會</h2>
        <ul className="space-y-2">
          {item.warnings.map((w, i) => (
            <li key={i} className="text-sm text-amber-900 flex gap-2">
              <span className="text-amber-500 mt-0.5 flex-shrink-0">!</span>
              <span className="leading-relaxed">{w}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-xs text-gray-500 mb-6">
        <span className="font-semibold">來源（英文）：</span>
        {item.sources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && " · "}
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">
              {s.label}
            </a>
          </span>
        ))}
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h2 className="text-xs font-semibold text-gray-500 tracking-wide mb-3">相關問題</h2>
        <div className="space-y-2">
          {item.related.map((r) => (
            <Link key={r.href} href={r.href} hrefLang="en" className="flex items-center gap-3 text-sm text-blue-700 hover:text-blue-900">
              <span>›</span>
              {r.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
