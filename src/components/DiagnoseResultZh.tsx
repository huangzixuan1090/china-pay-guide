// Renders a zh-Hant diagnose result page. Mirrors the English
// /diagnose/[slug] markup; text comes from src/data/zh-hant.ts.
import Link from "next/link";
import type { DiagnoseZh } from "@/data/zh-hant";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import LangSwitch from "@/components/LangSwitch";
import { BASE_URL, ZH_HANT_PAIRS } from "@/lib/zhHant";

export default function DiagnoseResultZh({ page }: { page: DiagnoseZh }) {
  const zhPath = ZH_HANT_PAIRS[page.enPath];
  const url = `${BASE_URL}${zhPath}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: page.title,
    description: page.cause,
    inLanguage: "zh-Hant",
    step: page.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "首頁", url: `${BASE_URL}/zh-hant` },
          { name: page.title, url },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Link href="/zh-hant" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
          ← 返回首頁
        </Link>
        <LangSwitch href={page.enPath} to="en" className="ml-4 text-gray-500" />

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mt-4 mb-6">
          <div className="bg-green-50 border-b border-green-100 px-6 py-4">
            <div className="text-xs font-semibold text-green-700 tracking-wide mb-1">診斷結果</div>
            <h1 className="text-2xl font-bold text-gray-900">{page.title}</h1>
            <p className="text-gray-400 text-xs mt-1">{page.lastUpdated}</p>
          </div>

          <div className="px-6 py-5 space-y-6">
            <div>
              <h2 className="text-xs font-semibold text-gray-500 tracking-wide mb-2">發生了什麼事</h2>
              <p className="text-gray-700 text-sm leading-relaxed">{page.cause}</p>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-gray-500 tracking-wide mb-3">解決步驟</h2>
              <ol className="space-y-3">
                {page.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span
                      className="flex-shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center mt-0.5"
                      style={{ background: "#c8ff00", color: "#111" }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-gray-700 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {page.alternatives.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-4">
                <h2 className="text-xs font-semibold text-amber-800 tracking-wide mb-2">後備方案</h2>
                <ul className="space-y-2">
                  {page.alternatives.map((alt, i) => (
                    <li key={i} className="text-sm text-amber-900 flex gap-2">
                      <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                      {alt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="text-xs text-gray-500">
              <span className="font-semibold">來源（英文）：</span>
              {page.sources.map((s, i) => (
                <span key={s.url}>
                  {i > 0 && "; "}
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">
                    {s.label}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-6 rounded-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ background: "#111" }}
        >
          <p className="text-white text-sm">不確定是不是這個問題？可以用完整的逐步診斷工具（目前只有英文版）。</p>
          <Link
            href="/diagnose"
            hrefLang="en"
            className="text-sm font-semibold px-4 py-2 rounded-full flex-shrink-0"
            style={{ background: "#c8ff00", color: "#111" }}
          >
            開始診斷（英文）→
          </Link>
        </div>
      </div>
    </>
  );
}
