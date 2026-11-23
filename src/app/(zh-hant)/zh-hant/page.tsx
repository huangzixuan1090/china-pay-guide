import Link from "next/link";
import type { Metadata } from "next";
import LangSwitch from "@/components/LangSwitch";
import { zhSources } from "@/data/zh-hant";
import { BASE_URL, hreflangFor } from "@/lib/zhHant";

const url = `${BASE_URL}/zh-hant`;
const title = "在中國內地用支付寶、微信支付付款失敗？診斷與設定指南";
const description =
  "支付寶付款失敗、外國 Visa／Mastercard 綁不上、微信支付設定卡關，都可以在這裡找到做法；港澳台讀者另有錢包與證件說明。所有數字都附英文官方來源。";

export const metadata: Metadata = {
  title: { absolute: `${title} — China Pay Guide` },
  description,
  alternates: { canonical: url, languages: hreflangFor("/") },
  openGraph: { type: "website", url, title, description, locale: "zh_TW" },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url,
  name: title,
  description,
  inLanguage: "zh-Hant",
  isPartOf: { "@type": "WebSite", url: `${BASE_URL}/` },
};

const zhPages = [
  {
    href: "/zh-hant/faq/fees-and-limits",
    icon: "💴",
    label: "外國銀行卡的手續費與限額",
    desc: "單筆 ¥200 以下免手續費，超過就按整筆收 3%；還有單筆與全年限額。",
  },
  {
    href: "/zh-hant/diagnose/prepaid-unsupported",
    icon: "💳",
    label: "支付寶或微信不接受你的卡",
    desc: "哪些卡可以綁定，綁定被拒時該找誰。",
  },
  {
    href: "/zh-hant/diagnose/enable-3ds",
    icon: "🔐",
    label: "先為你的卡開啟 3D Secure",
    desc: "綁卡一直失敗時，先在銀行 App 檢查這個設定。",
  },
];

const tools = [
  { href: "/diagnose", icon: "🔍", label: "診斷工具", desc: "回答 2–3 個問題，找出你的解決方法。", cta: "開始診斷" },
  { href: "/errors", icon: "⚠️", label: "錯誤訊息查詢", desc: "知道錯誤訊息？直接查解法。", cta: "查詢錯誤訊息" },
  { href: "/emergency", icon: "🆘", label: "緊急現金", desc: "App 完全用不了？用其他方法取得現金。", cta: "查看選項" },
];

const steps = [
  { n: "01", title: "下載支付寶", body: "下載內地版支付寶（藍色圖示）。它和 AlipayHK 是兩個不同的 App。" },
  { n: "02", title: "驗證護照", body: "把護照平放在深色桌面上，用間接光源拍攝。護照膠膜反光是常見的被拒原因。" },
  { n: "03", title: "綁定銀行卡", body: "Visa 或 Mastercard。先在銀行為這張卡開啟 3D Secure。" },
  { n: "04", title: "測試一下", body: "先買杯咖啡之類的小額消費，確認整條流程行得通，再在真正需要時使用。" },
];

function SourceLink({ s }: { s: { label: string; url: string } }) {
  return (
    <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">
      {s.label}
    </a>
  );
}

export default function ZhHantHomePage() {
  return (
    <div className="bg-[#f5f5f2]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }} />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 60% 40%, #1a3d2b 0%, #0d1f14 50%, #060f0a 100%)" }}
      >
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-16 lg:pt-20 lg:pb-20 text-white">
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-8"
            style={{ background: "#c8ff0020", color: "#c8ff00", border: "1px solid #c8ff0040" }}
          >
            ✦ 互動式診斷工具
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.15] tracking-tight mb-6">
            在中國內地<br />
            付款不成功？<br />
            <span style={{ color: "#c8ff00" }}>馬上找出解法。</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl leading-relaxed mb-8">
            這裡不只是教學，而是一個診斷工具：回答 2–3 個問題，就能拿到針對你狀況的逐步做法。診斷工具目前只有英文版，常見問題已先翻成繁體中文。
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/diagnose"
              hrefLang="en"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3.5 rounded-full text-sm transition-opacity hover:opacity-90"
              style={{ background: "#c8ff00", color: "#111" }}
            >
              開始診斷（英文）→
            </Link>
            <Link
              href="/guides/setup"
              hrefLang="en"
              className="inline-flex items-center gap-2 font-medium px-6 py-3.5 rounded-full text-sm text-white"
              style={{ border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.06)" }}
            >
              出發前先設定（英文）
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/40">
            <span>✓ 38 條診斷路徑</span>
            <span>✓ 2026 年 10 月更新</span>
            <span>✓ 支付寶與微信支付</span>
            <LangSwitch href="/" to="en" className="text-white/60" />
          </div>
        </div>
      </section>

      {/* ── HK / Macao / Taiwan readers ── */}
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">港澳台讀者先看這裡</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-6">
            <h3 className="font-semibold text-gray-900 mb-2">已經在用 AlipayHK、WeChat Pay HK 或 mPay？</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              國家移民管理局的英文指南列明，AlipayHK、WeChat Pay HK（香港）和 mPay（澳門）的用戶，可以直接用這些錢包在中國內地掃碼付款。AlipayHK
              官方也說明，綁定香港信用卡或銀行戶口，或完成身份驗證後使用餘額，就能在內地多個城市的商戶以港幣付款。
            </p>
            <p className="text-xs text-gray-500">
              來源（英文）：<SourceLink s={zhSources.NIA_GUIDE} /> · <SourceLink s={zhSources.ALIPAYHK_CROSSBORDER} />
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6">
            <h3 className="font-semibold text-gray-900 mb-2">想用內地版微信支付綁定境外銀行卡？</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              微信官方說明列出的可用證件包括：護照、外國人永久居留身份證，以及港澳台居民的來往內地（大陸）通行證或居住證。手機號碼不一定要是內地
              +86 號碼，只要能收短訊驗證碼就可以。
            </p>
            <p className="text-xs text-gray-500">
              來源（英文）：<SourceLink s={zhSources.WECHAT_INTL_CARDS} />
            </p>
          </div>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          下面的設定步驟和英文版一樣，是以「護照＋境外 Visa／Mastercard」為例。
        </p>
      </section>

      {/* ── Translated pages ── */}
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">繁體中文頁面</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {zhPages.map((p) => (
            <Link key={p.href} href={p.href} className="group bg-white rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="text-2xl mb-3">{p.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1">{p.label}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Setup steps ── */}
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <div className="text-xs font-semibold text-gray-400 tracking-widest mb-2">出發前</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">出發前先設定好</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl p-6 bg-white">
              <div
                className="text-xs font-bold mb-4 inline-block px-2 py-0.5 rounded-full"
                style={{ background: "#c8ff00", color: "#111" }}
              >
                {s.n}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── English tools ── */}
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">其他工具（英文）</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} hrefLang="en" className="group rounded-2xl p-6 bg-white hover:shadow-md transition-shadow">
              <div className="text-2xl mb-3">{t.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1">{t.label}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{t.desc}</p>
              <span className="text-xs font-semibold" style={{ color: "#111" }}>{t.cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Bottom tip ── */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div
          className="rounded-2xl px-6 py-5 flex items-start gap-4 text-sm"
          style={{ background: "#fffbe6", border: "1px solid #f5e050" }}
        >
          <span className="text-xl flex-shrink-0">⚡</span>
          <div>
            <strong className="text-gray-900">打開支付寶或微信支付之前，先關掉 VPN。</strong>
            <span className="text-gray-600">
              VPN 是付款失敗和 App 當掉的常見原因。先關掉、付款，之後再開回來。
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
