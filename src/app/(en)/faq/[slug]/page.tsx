import { notFound } from "next/navigation";
import Link from "next/link";
import { faqItems } from "@/data/faq";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import LangSwitch from "@/components/LangSwitch";
import { hreflangFor, isPilotPath } from "@/lib/i18n";

const BASE_URL = "https://payinchina.app";

export function generateStaticParams() {
  return faqItems.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then((p) => {
    const item = faqItems.find((f) => f.slug === p.slug);
    if (!item) return { title: "Not found" };
    const url = `${BASE_URL}/faq/${item.slug}`;
    const description = item.metaDescription ?? item.shortAnswer;
    return {
      title: item.question,
      description,
      alternates: { canonical: url, languages: hreflangFor(`/faq/${item.slug}`) },
      openGraph: {
        type: "article",
        url,
        title: item.question,
        description,
      },
    };
  });
}

export default async function FaqDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = faqItems.find((f) => f.slug === slug);
  if (!item) notFound();

  const related = (item.relatedSlugs || [])
    .map((s) => faqItems.find((f) => f.slug === s))
    .filter(Boolean);
  const relatedLinks = item.relatedLinks ?? [];

  const url = `${BASE_URL}/faq/${item.slug}`;
  const enPath = `/faq/${item.slug}`;

  // M2: Article schema replaces per-question FAQPage on detail pages
  const dateModified = /^\d{4}-\d{2}-\d{2}$/.test(item.lastVerified)
    ? item.lastVerified
    : "2026-10-27";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.question,
    url,
    dateModified,
    author: {
      "@type": "Organization",
      name: "China Pay Guide",
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "China Pay Guide",
      url: BASE_URL,
    },
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* M1: BreadcrumbList JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "FAQ", url: `${BASE_URL}/faq` },
          { name: item.question, url },
        ]}
      />
      {/* M2: Article schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link href="/faq" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← All FAQs
      </Link>
      {isPilotPath(enPath) && <LangSwitch enPath={enPath} current="en" className="ml-4 text-gray-500" />}

      <div className="text-xs text-gray-400 mb-2">
        {item.category.replace("-", " ")} · Last verified: {item.lastVerified}
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">{item.question}</h1>

      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg px-4 py-3 mb-6">
        <p className="text-blue-900 text-sm leading-relaxed">{item.shortAnswer}</p>
      </div>

      {item.steps && item.steps.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Step by step</h2>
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
      )}

      {item.warnings && item.warnings.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-4 mb-6">
          <h2 className="text-xs font-semibold text-amber-800 uppercase tracking-wide mb-2">Common mistakes</h2>
          <ul className="space-y-2">
            {item.warnings.map((w, i) => (
              <li key={i} className="text-sm text-amber-900 flex gap-2">
                <span className="text-amber-500 mt-0.5 flex-shrink-0">!</span>
                <span className="leading-relaxed">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {item.sources && item.sources.length > 0 && (
        <div className="text-xs text-gray-500 mb-6">
          <span className="font-semibold">Sources: </span>
          {item.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && " · "}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">
                {s.label}
              </a>
            </span>
          ))}
        </div>
      )}

      {(related.length > 0 || relatedLinks.length > 0) && (
        <div className="border-t border-gray-200 pt-6">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Related</h2>
          <div className="space-y-2">
            {related.map((r) => (
              <Link
                key={r!.slug}
                href={`/faq/${r!.slug}`}
                className="flex items-center gap-3 text-sm text-blue-700 hover:text-blue-900"
              >
                <span>›</span>
                {r!.question}
              </Link>
            ))}
            {relatedLinks.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="flex items-center gap-3 text-sm text-blue-700 hover:text-blue-900"
              >
                <span>›</span>
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
