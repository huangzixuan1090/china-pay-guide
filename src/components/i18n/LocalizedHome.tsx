// Homepage for a translated pilot locale (/zh-hant, /ja, /ko). A condensed
// adaptation of the English homepage: only translated pages get local links;
// everything else links to the English site and is labelled as such.
import Link from "next/link";
import LangSwitch from "@/components/LangSwitch";
import SourceList from "./SourceList";
import { CONTENT } from "@/data/i18n";
import { BASE_URL, absolute, localePath, type TranslatedLocale } from "@/lib/i18n";

export default function LocalizedHome({ locale }: { locale: TranslatedLocale }) {
  const { home: c, ui } = CONTENT[locale];
  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: absolute(localePath("/", locale)),
    name: c.title,
    description: c.description,
    inLanguage: locale,
    isPartOf: { "@type": "WebSite", url: `${BASE_URL}/` },
  };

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
            {c.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-[1.15] tracking-tight mb-6">
            {c.h1[0]}<br />
            {c.h1[1]}<br />
            <span style={{ color: "#c8ff00" }}>{c.h1[2]}</span>
          </h1>
          <p className="text-white/60 text-lg max-w-xl leading-relaxed mb-8">{c.intro}</p>
          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/diagnose"
              hrefLang="en"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3.5 rounded-full text-sm transition-opacity hover:opacity-90"
              style={{ background: "#c8ff00", color: "#111" }}
            >
              {c.ctaDiagnose}
            </Link>
            <Link
              href="/guides/setup"
              hrefLang="en"
              className="inline-flex items-center gap-2 font-medium px-6 py-3.5 rounded-full text-sm text-white"
              style={{ border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.06)" }}
            >
              {c.ctaSetup}
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/40">
            {c.trust.map((t) => (
              <span key={t}>{t}</span>
            ))}
            <LangSwitch enPath="/" current={locale} className="text-white/60" />
          </div>
        </div>
      </section>

      {/* ── Notes for readers of this language ── */}
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{c.notes.heading}</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {c.notes.cards.map((card) => (
            <div key={card.title} className="bg-white rounded-2xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">{card.body}</p>
              <p className="text-xs text-gray-500">
                {ui.sourcesLabel}
                <SourceList sources={card.sources} separator=" · " />
              </p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-4">{c.notes.footnote}</p>
      </section>

      {/* ── Translated pages ── */}
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{c.pagesHeading}</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {c.pages.map((p) => (
            <Link
              key={p.enPath}
              href={localePath(p.enPath, locale)}
              className="group bg-white rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="text-2xl mb-3">{p.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1">{p.label}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Setup steps ── */}
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <div className="text-xs font-semibold text-gray-400 tracking-widest mb-2">{c.stepsEyebrow}</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{c.stepsHeading}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {c.steps.map((s) => (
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
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{c.toolsHeading}</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {c.tools.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              hrefLang="en"
              className="group rounded-2xl p-6 bg-white hover:shadow-md transition-shadow"
            >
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
            <strong className="text-gray-900">{c.vpnStrong}</strong>
            <span className="text-gray-600">{c.vpnRest}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
