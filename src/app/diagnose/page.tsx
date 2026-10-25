import { Suspense } from "react";
import DiagnoseTool from "@/components/DiagnoseTool";

export const metadata = {
  title: "Diagnose Payment Issues",
  description:
    "Answer a few questions and get a specific fix for your Alipay or WeChat Pay problem in China.",
  alternates: { canonical: "https://chinapayguide.com/diagnose" },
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
    <Suspense fallback={<DiagnoseSkeleton />}>
      <DiagnoseContent searchParams={searchParams} />
    </Suspense>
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
