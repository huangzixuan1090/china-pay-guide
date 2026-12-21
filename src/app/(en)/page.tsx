import Link from "next/link";
import { errorEntries } from "@/data/errors";
import LangSwitch from "@/components/LangSwitch";
import JsonLd from "@/components/JsonLd";
import { BASE_URL, hreflangFor } from "@/lib/i18n";
import { diagnosisNodes } from "@/lib/diagnosis";
import { homeLastModified } from "@/lib/content-dates";
import { formatMonthYear } from "@/lib/meta";

export const metadata = {
  title: "Alipay & WeChat Pay for Tourists in China — China Pay Guide",
  description:
    "Fix Alipay payment failures, link your foreign card, and set up WeChat Pay step by step. Free interactive diagnosis tool for foreign visitors.",
  alternates: { canonical: BASE_URL, languages: hreflangFor("/") },
};

const scenarios = [
  {
    label: "Payment scan works but gets declined",
    icon: "❌",
    start: "app_choice_failed",
  },
  {
    label: "Can't link my foreign card",
    icon: "💳",
    start: "card_bind_vpn",
  },
  {
    label: "Account restricted or locked",
    icon: "🔒",
    start: "restriction_type",
  },
  {
    label: "Setting up Alipay / WeChat Pay",
    icon: "📲",
    start: "app_choice_setup",
  },
];

const tools = [
  {
    href: "/diagnose",
    icon: "🔍",
    label: "Diagnose",
    desc: "Answer 2–3 questions, get your exact fix.",
    cta: "Start diagnosis",
  },
  {
    href: "/errors",
    icon: "⚠️",
    label: "Error Lookup",
    desc: "Know the error message? Find the fix instantly.",
    cta: "Look up error",
  },
  {
    href: "/emergency",
    icon: "🆘",
    label: "Emergency Cash",
    desc: "App won't work at all? Get cash another way.",
    cta: "See options",
  },
];

const steps = [
  { n: "01", title: "Download Alipay", body: "Get the mainland China version (blue icon). Not AlipayHK." },
  { n: "02", title: "Verify passport", body: "Flat on dark surface, indirect light. Glare on the laminate is a common reason for rejection." },
  { n: "03", title: "Link your card", body: "Visa or Mastercard. Enable 3D Secure on the card first." },
  { n: "04", title: "Test & go", body: "A small coffee purchase confirms the whole chain works before you need it." },
];

const quickLinks = [
  { q: "Should I use Alipay or WeChat Pay?", slug: "alipay-or-wechat-pay", icon: "💳" },
  { q: "Which foreign cards work?", slug: "link-foreign-card", icon: "🏦" },
  { q: "Passport verification failed", slug: "passport-verification-failed", icon: "🪪" },
  { q: "Payment scan works but gets declined", slug: "payment-declined", icon: "❌" },
  { q: "Risk control or account restricted", slug: "account-restricted-sudden", icon: "🔒" },
  { q: "Should I turn off my VPN?", slug: "vpn-warning", icon: "📡" },
];

// H3: WebPage schema for the homepage
const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `${BASE_URL}/`,
  name: "China Pay Guide — Alipay & WeChat Pay for Tourists",
  description:
    "Interactive troubleshooting and setup guides for Alipay and WeChat Pay as a foreign visitor in China.",
  inLanguage: "en",
  isPartOf: { "@type": "WebSite", url: `${BASE_URL}/` },
};

// H4: WebSite + Organization schema
const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: `${BASE_URL}/`,
  name: "China Pay Guide",
  description:
    "Independent diagnostic guide for Alipay and WeChat Pay for foreign tourists in China.",
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "China Pay Guide",
    url: `${BASE_URL}/`,
    description: "Not affiliated with Alipay or WeChat Pay.",
  },
};

export default function HomePage() {
  const diagnosticPathCount = Object.values(diagnosisNodes).length;
  const updatedLabel = formatMonthYear(homeLastModified);
  return (
    <div className="bg-[#f5f5f2]">
      <JsonLd data={webPageJsonLd} />
      <JsonLd data={webSiteJsonLd} />

      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 60% 40%, #1a3d2b 0%, #0d1f14 50%, #060f0a 100%)",
          paddingBottom: "80px",
        }}
      >
        {/* mesh blobs */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 80% 20%, #3aff8022 0%, transparent 70%), " +
              "radial-gradient(ellipse 40% 40% at 20% 80%, #00ccff15 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-16 lg:pt-28 lg:pb-24 flex flex-col lg:flex-row items-center gap-10 lg:gap-12">

          {/* Left copy */}
          <div className="flex-1 text-white">
            <div
              className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-8"
              style={{ background: "#c8ff0020", color: "#c8ff00", border: "1px solid #c8ff0040" }}
            >
              ✦ Interactive Diagnostic Tool
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-6">
              Payment not<br />
              working in China?<br />
              <span style={{ color: "#c8ff00" }}>Get the fix now.</span>
            </h1>

            <p className="text-white/60 text-lg max-w-md leading-relaxed mb-8">
              Not a tutorial — a real diagnostic tool. Answer 2–3 questions and get
              step-by-step instructions for your exact issue.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/diagnose"
                className="inline-flex items-center gap-2 font-semibold px-6 py-3.5 rounded-full text-sm transition-opacity hover:opacity-90"
                style={{ background: "#c8ff00", color: "#111" }}
              >
                Start diagnosis →
              </Link>
              <Link
                href="/guides/setup"
                className="inline-flex items-center gap-2 font-medium px-6 py-3.5 rounded-full text-sm text-white"
                style={{ border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.06)" }}
              >
                Setup before you fly
              </Link>
            </div>

            {/* trust bar */}
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/40">
              <span>✓ {diagnosticPathCount} diagnostic paths</span>
              <span>✓ Updated {updatedLabel}</span>
              <span>✓ Alipay &amp; WeChat Pay</span>
              <LangSwitch enPath="/" current="en" className="text-white/60" />
            </div>
          </div>

          {/* Right — quick scenario picker */}
          <div className="flex-shrink-0 w-full max-w-sm">
            <div
              className="rounded-2xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <div className="px-5 pt-5 pb-3">
                <div className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-1">
                  Quick diagnosis
                </div>
                <p className="text-white font-semibold text-base">What&apos;s happening?</p>
              </div>

              <div className="divide-y divide-white/10">
                {scenarios.map((s) => (
                  <Link
                    key={s.start}
                    href={`/diagnose?start=${s.start}`}
                    className="flex items-center gap-4 px-5 py-3.5 text-white/75 hover:bg-[#c8ff00]/10 hover:text-white transition-colors group"
                  >
                    <span className="text-lg flex-shrink-0">{s.icon}</span>
                    <span className="text-sm leading-snug flex-1">{s.label}</span>
                    <span className="text-white/25 group-hover:text-white/60 transition-colors text-xs flex-shrink-0">→</span>
                  </Link>
                ))}
              </div>

              <div className="px-5 py-3.5" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <Link
                  href="/diagnose"
                  className="text-xs font-medium transition-colors"
                  style={{ color: "#c8ff00" }}
                >
                  See all situations →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── Tool strip ── */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-8 text-center">
            Tools on this site
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {tools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="group rounded-2xl p-6 transition-shadow hover:shadow-md"
                style={{ background: "#f5f5f2" }}
              >
                <div className="text-2xl mb-3">{t.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1">{t.label}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{t.desc}</p>
                <span
                  className="text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                  style={{ color: "#111" }}
                >
                  {t.cta} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Setup steps ── */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Before you fly</div>
              <h2 className="text-3xl font-bold text-gray-900">Set up before you fly</h2>
            </div>
            <Link
              href="/guides/setup"
              className="text-sm font-medium text-gray-900 underline underline-offset-4 hover:opacity-70"
            >
              Full guide →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl p-6"
                style={{ background: "#f5f5f2" }}
              >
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
        </div>
      </section>

      {/* M5: most common payment problems — links to existing error pages */}
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Most common payment problems</h2>
        <div className="flex flex-col gap-2 text-sm">
          {["payment-declined-by-bank", "3d-secure-failed", "card-binding-failed", "name-mismatch", "vpn-payment-fail"]
            .map((slug) => errorEntries.find((e) => e.slug === slug))
            .filter((e): e is NonNullable<typeof e> => Boolean(e))
            .map((e) => (
              <Link key={e.slug} href={`/errors/${e.slug}`} className="text-blue-700 hover:text-blue-900">
                › {e.message}
              </Link>
            ))}
          <Link href="/diagnose" className="font-semibold text-gray-900 underline underline-offset-4 mt-2">
            Not listed? Run the payment diagnostic →
          </Link>
        </div>
      </section>

      {/* ── FAQ grid ── */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Common questions</div>
            <h2 className="text-3xl font-bold text-gray-900">Quick answers</h2>
          </div>
          <Link href="/faq" className="text-sm font-medium text-gray-900 underline underline-offset-4 hover:opacity-70">
            View all →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {quickLinks.map((item) => (
            <Link
              key={item.slug}
              href={`/faq/${item.slug}`}
              className="group flex items-start gap-4 bg-white rounded-2xl p-5 hover:shadow-md transition-shadow"
            >
              <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 leading-snug">
                {item.q}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Bottom tip ── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div
          className="rounded-2xl px-6 py-5 flex items-start gap-4 text-sm"
          style={{ background: "#fffbe6", border: "1px solid #f5e050" }}
        >
          <span className="text-xl flex-shrink-0">⚡</span>
          <div>
            <strong className="text-gray-900">Consider turning your VPN off before opening Alipay or WeChat Pay.</strong>
            <span className="text-gray-600">
              {" "}We have not found an official English source that says a VPN causes payment failures, so treat this as a precaution. Turn it off, pay, then turn it back on.
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
