// /<locale>/faq/fees-and-limits. Mirrors the English /faq/[slug] markup.
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import LangSwitch from "@/components/LangSwitch";
import SourceList from "./SourceList";
import { CONTENT } from "@/data/i18n";
import { BASE_URL, absolute, localePath, type TranslatedLocale } from "@/lib/i18n";

export default function LocalizedFaq({ locale }: { locale: TranslatedLocale }) {
  const { fees: item, ui } = CONTENT[locale];
  const home = localePath("/", locale);
  const url = absolute(localePath(item.enPath, locale));
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.question,
    url,
    inLanguage: locale,
    dateModified: item.lastVerified,
    author: { "@type": "Organization", name: "China Pay Guide", url: BASE_URL },
    publisher: { "@type": "Organization", name: "China Pay Guide", url: BASE_URL },
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd
        items={[
          { name: ui.breadcrumbHome, url: absolute(home) },
          { name: item.question, url },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <Link href={home} className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        {ui.back}
      </Link>
      <LangSwitch enPath={item.enPath} current={locale} className="ml-4 text-gray-500" />

      <div className="text-xs text-gray-400 mb-2">
        {item.categoryLabel} · {ui.faqVerified}{item.lastVerified}
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">{item.question}</h1>

      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg px-4 py-3 mb-6">
        <p className="text-blue-900 text-sm leading-relaxed">{item.shortAnswer}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xs font-semibold text-gray-500 tracking-wide mb-3">{ui.faqStepsHeading}</h2>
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
        <h2 className="text-xs font-semibold text-amber-800 tracking-wide mb-2">{ui.faqWarningsHeading}</h2>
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
        <span className="font-semibold">{ui.sourcesLabel}</span>
        <SourceList sources={item.sources} separator=" · " />
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h2 className="text-xs font-semibold text-gray-500 tracking-wide mb-3">{ui.faqRelatedHeading}</h2>
        <div className="space-y-2">
          {item.related.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              hrefLang="en"
              className="flex items-center gap-3 text-sm text-blue-700 hover:text-blue-900"
            >
              <span>›</span>
              {r.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
