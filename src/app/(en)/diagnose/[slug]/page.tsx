import { notFound } from "next/navigation";
import Link from "next/link";
import diagnosisData from "@/data/diagnosis.json";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import LangSwitch from "@/components/LangSwitch";
import { hreflangFor, isPilotPath } from "@/lib/i18n";
import { REDIRECTED_PATHS } from "@/lib/content-redirects";
import { formatIsoDate, truncateAtWord } from "@/lib/meta";

const BASE_URL = "https://payinchina.app";

type DiagnosisNode = {
  id: string;
  isResult?: boolean;
  title?: string;
  cause?: string;
  metaDescription?: string;
  steps?: string[];
  alternatives?: string[];
  sources?: { label: string; url: string }[];
  related?: { href: string; label: string }[];
  lastModified?: string;
  canonicalPath?: string;
};

const data = diagnosisData as Record<string, DiagnosisNode>;

function nodeIdToSlug(id: string): string {
  return id.replace(/^result_/, "").replace(/_/g, "-");
}

function slugToNodeId(slug: string): string {
  return "result_" + slug.replace(/-/g, "_");
}

export function generateStaticParams() {
  return Object.values(data)
    .filter((n) => n.isResult)
    .map((n) => ({ slug: nodeIdToSlug(n.id) }))
    .filter(({ slug }) => !REDIRECTED_PATHS.has(`/diagnose/${slug}`));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const node = data[slugToNodeId(slug)];
  if (!node) return {};
  const url = `${BASE_URL}/diagnose/${slug}`;
  const desc = node.metaDescription
    ? node.metaDescription
    : truncateAtWord(
        node.cause ?? `How to fix "${node.title}" on Alipay or WeChat Pay in China.`
      );
  // Mid-flow status page in the diagnose tool — keep it reachable, but do not index it.
  const robots = slug === "test" ? { index: false, follow: true, googleBot: { index: false, follow: true } } : undefined;
  return {
    title: node.title,
    description: desc,
    alternates: { canonical: url, languages: hreflangFor(`/diagnose/${slug}`) },
    robots,
    openGraph: {
      type: "article",
      url,
      title: node.title,
      description: desc,
    },
  };
}

export default async function DiagnoseSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const node = data[slugToNodeId(slug)];
  if (!node || !node.isResult) notFound();
  const enPath = `/diagnose/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: node.title,
    description: node.cause,
    step: (node.steps ?? []).map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: s,
    })),
  };

  return (
    <>
      {/* M1: BreadcrumbList JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Diagnose Payment Issues", url: `${BASE_URL}/diagnose` },
          { name: node.title ?? slug, url: `${BASE_URL}/diagnose/${slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Link
          href="/diagnose"
          className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1"
        >
          ← Back to diagnosis
        </Link>
        {isPilotPath(enPath) && <LangSwitch enPath={enPath} current="en" className="ml-4 text-gray-500" />}

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mt-4 mb-6">
          <div className="bg-green-50 border-b border-green-100 px-6 py-4">
            <div className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-1">
              Diagnosis result
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{node.title}</h1>
            {/* M7: last-updated date */}
            <p className="text-gray-400 text-xs mt-1">
              Last updated: {node.lastModified && formatIsoDate(node.lastModified) ? formatIsoDate(node.lastModified) : "October 2026"}
            </p>
          </div>

          <div className="px-6 py-5 space-y-6">
            {node.cause && (
              <div>
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  What&apos;s happening
                </h2>
                <p className="text-gray-700 text-sm leading-relaxed">{node.cause}</p>
              </div>
            )}

            {node.steps && node.steps.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Steps to fix it
                </h2>
                <ol className="space-y-3">
                  {node.steps.map((step, i) => (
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
            )}

            {node.alternatives && node.alternatives.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-4">
                <h2 className="text-xs font-semibold text-amber-800 uppercase tracking-wide mb-2">
                  Backup options
                </h2>
                <ul className="space-y-2">
                  {node.alternatives.map((alt, i) => (
                    <li key={i} className="text-sm text-amber-900 flex gap-2">
                      <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                      {alt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {node.sources && node.sources.length > 0 && (
              <div className="text-xs text-gray-500">
                <span className="font-semibold">Source: </span>
                {node.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && "; "}
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">
                      {s.label}
                    </a>
                  </span>
                ))}
              </div>
            )}

            {node.related && node.related.length > 0 && (
              <div className="border-t border-gray-100 pt-4">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Related</h2>
                <div className="space-y-2">
                  {node.related.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-3 text-sm text-blue-700 hover:text-blue-900"
                    >
                      <span>›</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className="mt-6 rounded-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ background: "#111" }}
        >
          <p className="text-white text-sm">
            Not sure this is your issue? Run the full step-by-step diagnosis.
          </p>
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
