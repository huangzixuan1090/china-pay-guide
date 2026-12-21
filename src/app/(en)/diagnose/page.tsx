import { Suspense } from "react";
import DiagnoseTool from "@/components/DiagnoseTool";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import JsonLd from "@/components/JsonLd";
import { BASE_URL } from "@/lib/i18n";
import { diagnoseIndexLastModified } from "@/lib/content-dates";
import { formatMonthYear } from "@/lib/meta";

// M9: noindex,follow when ?start= or ?path= params are present
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ start?: string; path?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasQueryParams = !!(params.start || params.path);
  return {
    title: "Diagnose Payment Issues",
    description:
      "Answer a few questions and get a specific fix for your Alipay or WeChat Pay problem in China.",
    alternates: { canonical: `${BASE_URL}/diagnose` },
    ...(hasQueryParams ? { robots: { index: false, follow: true } } : {}),
  };
}

// M4: WebApplication schema for the diagnostic tool
const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "China Pay Diagnostic Tool",
  url: `${BASE_URL}/diagnose`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  publisher: {
    "@type": "Organization",
    name: "China Pay Guide",
    url: BASE_URL,
  },
};

// searchParams must be read inside a Suspense boundary so Next.js doesn't
// try to statically prerender this route (which would fail because searchParams
// is dynamic data). `force-dynamic` is the other option but it conflicts with
// nextConfig.cacheComponents, so we use Suspense instead.
async function DiagnoseContent({
  searchParams,
}: {
  searchParams: Promise<{ path?: string; start?: string }>;
}) {
  const params = await searchParams;

  let path: string[];
  if (params.path) {
    path = params.path.split(",").filter(Boolean);
  } else if (params.start) {
    path = [params.start];
  } else {
    path = ["start"];
  }

  return <DiagnoseTool path={path} />;
}

export default function DiagnosePage({
  searchParams,
}: {
  searchParams: Promise<{ path?: string; start?: string }>;
}) {
  return (
    <>
      {/* M4: WebApplication JSON-LD */}
      <JsonLd data={webAppJsonLd} />
      {/* M1: BreadcrumbList JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Diagnose Payment Issues", url: `${BASE_URL}/diagnose` },
        ]}
      />
      {/* M7: last-updated visible to crawlers above the interactive tool */}
      <p className="max-w-2xl mx-auto px-4 pt-6 pb-0 text-gray-400 text-xs">
        Last updated: {formatMonthYear(diagnoseIndexLastModified)}
      </p>
      <Suspense fallback={<DiagnoseSkeleton />}>
        <DiagnoseContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

function DiagnoseSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10 animate-pulse">
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <div className="h-4 bg-gray-100 rounded w-2/3" />
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="px-6 py-4 border-b border-gray-100 last:border-0">
            <div className="h-4 bg-gray-100 rounded w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
