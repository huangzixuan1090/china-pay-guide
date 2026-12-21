import { notFound } from "next/navigation";
import Link from "next/link";
import { errorEntries } from "@/data/errors";
import { faqItems } from "@/data/faq";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import { BASE_URL } from "@/lib/i18n";
import { errorAppLabel } from "@/lib/errors";
import { errorLastVerified } from "@/lib/content-dates";
import { formatMonthYear } from "@/lib/meta";

export async function generateStaticParams() {
  return errorEntries.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = errorEntries.find((e) => e.slug === slug);
  if (!entry) return {};
  const appLabel = errorAppLabel(entry.app);
  return {
    title: `"${entry.message}"`,
    description:
      entry.metaDescription ??
      `Why you see "${entry.message}" on ${appLabel} and exactly how to fix it. Verified ${formatMonthYear(errorLastVerified(entry.slug))}.`,
    alternates: { canonical: `${BASE_URL}/errors/${slug}` },
    openGraph: {
      type: "article",
      title: `"${entry.message}"`,
      description: entry.cause,
    },
  };
}

export default async function ErrorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = errorEntries.find((e) => e.slug === slug);
  if (!entry) notFound();

  const appLabel = errorAppLabel(entry.app);

  const appColor =
    entry.app === "alipay"
      ? "bg-blue-50 text-blue-700 border-blue-200"
      : entry.app === "wechat"
      ? "bg-green-50 text-green-700 border-green-200"
      : "bg-gray-100 text-gray-600 border-gray-200";

  type RelatedItem = { kind: "faq" | "error"; slug: string; label: string };
  const related = (entry.relatedSlugs ?? []).flatMap((s): RelatedItem[] => {
    const faq = faqItems.find((f) => f.slug === s);
    if (faq) return [{ kind: "faq", slug: faq.slug, label: faq.question }];
    const error = errorEntries.find((e) => e.slug === s);
    if (error) return [{ kind: "error", slug: error.slug, label: error.message }];
    return [];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Why do I see "${entry.message}" on ${appLabel}?`,
        acceptedAnswer: { "@type": "Answer", text: entry.cause },
      },
      {
        "@type": "Question",
        name: `How do I fix "${entry.message}" on ${appLabel}?`,
        acceptedAnswer: { "@type": "Answer", text: entry.steps.join(" ") },
      },
    ],
  };

  return (
    <>
      {/* M1: BreadcrumbList JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Error & Decline Message Lookup", url: `${BASE_URL}/errors` },
          { name: entry.message, url: `${BASE_URL}/errors/${slug}` },
        ]}
      />
      <JsonLd data={jsonLd} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Link href="/errors" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
          ← All errors
        </Link>

        {/* Header */}
        <div className="mb-6">
          <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full border mb-3 ${appColor}`}>
            {appLabel}
          </span>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            &ldquo;{entry.message}&rdquo;
          </h1>
          <p className="text-gray-500 text-sm">Last verified {errorLastVerified(entry.slug)}</p>
        </div>

        {/* Cause */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-4 mb-6">
          <p className="text-sm font-semibold text-blue-800 mb-1">Why this happens</p>
          <p className="text-sm text-blue-900">{entry.cause}</p>
        </div>

        {/* Steps */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
            <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">How to fix it</h2>
          </div>
          <ol className="divide-y divide-gray-100">
            {entry.steps.map((step, i) => (
              <li key={i} className="flex gap-4 px-5 py-4">
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center mt-0.5"
                  style={{ background: "#c8ff00", color: "#111" }}
                >
                  {i + 1}
                </span>
                <p className="text-sm text-gray-700 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {entry.sources && entry.sources.length > 0 && (
          <div className="text-xs text-gray-500 mb-6">
            <span className="font-semibold">Sources: </span>
            <SourceList sources={entry.sources} separator=" · " />
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Related</h2>
            <div className="flex flex-col gap-2">
              {related.map((r) => {
                const href = r.kind === "error" ? `/errors/${r.slug}` : `/faq/${r.slug}`;
                return (
                  <Link
                    key={`${r.kind}:${r.slug}`}
                    href={href}
                    className="text-sm text-gray-700 hover:text-gray-900 bg-white border border-gray-200 rounded-lg px-4 py-3 hover:border-gray-400 transition-colors"
                  >
                    {r.label} →
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* CTA */}
        <div
          className="rounded-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ background: "#111" }}
        >
          <p className="text-white text-sm">Still not fixed? Try the step-by-step diagnosis.</p>
          <Link
            href="/diagnose"
            className="text-sm font-semibold px-4 py-2 rounded-full flex-shrink-0"
            style={{ background: "#c8ff00", color: "#111" }}
          >
            Start diagnosis →
          </Link>
        </div>
      </div>
    </>
  );
}
