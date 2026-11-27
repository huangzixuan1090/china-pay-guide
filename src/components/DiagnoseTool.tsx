import Link from "next/link";
import diagnosisData from "@/data/diagnosis.json";
import FeedbackWidget from "./FeedbackWidget";

type DiagnosisNode = {
  id: string;
  question?: string;
  options?: { label: string; next: string }[];
  isResult?: boolean;
  title?: string;
  cause?: string;
  steps?: string[];
  alternatives?: string[];
  canonicalPath?: string;
};

const data = diagnosisData as Record<string, DiagnosisNode>;

// Pure server component — no "use client", no useState.
// Navigation is driven by the URL (?path=a,b,c) via <Link>, so every option
// works as a plain <a> before any JavaScript hydrates. This is what makes the
// tool reliable on slow mobile networks: no hydration race, no silent buttons.
export default function DiagnoseTool({ path }: { path: string[] }) {
  // Keep only node IDs that actually exist; fall back to the start node.
  const validPath = path.filter((id) => data[id]);
  if (validPath.length === 0) validPath.push("start");

  const currentId = validPath[validPath.length - 1];
  const current = data[currentId];
  if (!current) return null;

  // Comma-joined path strings for building navigation URLs.
  const joinedPath = validPath.join(",");
  const parentPath = validPath.slice(0, -1).join(",");

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Diagnose your payment issue</h1>
        <p className="text-gray-500 text-sm">Answer a few questions — get your specific fix.</p>
      </div>

      {/* Breadcrumb progress dots — fully static, derived from the path. */}
      <div className="flex items-center gap-1.5 mb-8 flex-wrap">
        {validPath.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all ${
              i === validPath.length - 1 ? "w-6 bg-blue-600" : "w-2 bg-blue-200"
            }`}
          />
        ))}
      </div>

      {current.isResult ? (
        <>
        {/* Result card */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-green-50 border-b border-green-100 px-6 py-4">
            <div className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-1">Diagnosis complete</div>
            <h2 className="text-xl font-bold text-gray-900">{current.title}</h2>
          </div>

          <div className="px-6 py-5 space-y-6">
            {current.cause && (
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">What&apos;s happening</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{current.cause}</p>
              </div>
            )}

            {current.steps && current.steps.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Steps to fix it</h3>
                <ol className="space-y-3">
                  {current.steps.map((step, i) => (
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

            {current.alternatives && current.alternatives.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-4">
                <h3 className="text-xs font-semibold text-amber-800 uppercase tracking-wide mb-2">Backup options</h3>
                <ul className="space-y-2">
                  {current.alternatives.map((alt, i) => (
                    <li key={i} className="text-sm text-amber-900 flex gap-2">
                      <span className="text-amber-500 mt-0.5 flex-shrink-0">•</span>
                      {alt}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="px-6 pb-6 flex gap-3 flex-wrap">
            <Link
              href="/diagnose"
              className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Diagnose another issue
            </Link>
            <Link
              href={current.canonicalPath ?? `/diagnose/${currentId.replace(/^result_/, "").replace(/_/g, "-")}`}
              className="text-sm border border-gray-200 hover:border-gray-300 text-gray-600 px-4 py-2 rounded-lg transition-colors"
            >
              🔗 Bookmark this fix
            </Link>
            <Link
              href="/errors"
              className="text-sm border border-gray-200 hover:border-gray-300 text-gray-600 px-4 py-2 rounded-lg transition-colors"
            >
              Look up an error message
            </Link>
            <Link
              href="/faq"
              className="text-sm border border-gray-200 hover:border-gray-300 text-gray-600 px-4 py-2 rounded-lg transition-colors"
            >
              Browse all FAQs
            </Link>
          </div>
        </div>

        {/* Feedback — cookie-based, no URL params needed */}
        <FeedbackWidget nodeId={currentId} />
        </>
      ) : (
        /* Question card — options are <Link>s, navigable without JS. */
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100">
            <p className="text-lg font-semibold text-gray-900">{current.question}</p>
          </div>
          <div className="divide-y divide-gray-100">
            {current.options?.map((opt, i) => (
              <Link
                key={i}
                href={`/diagnose?path=${joinedPath},${opt.next}`}
                className="w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-blue-50 transition-colors group"
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full border-2 border-gray-200 group-hover:border-blue-400 text-xs text-gray-400 group-hover:text-blue-600 flex items-center justify-center font-medium transition-colors">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-sm text-gray-700 group-hover:text-gray-900">{opt.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {validPath.length > 1 && (
        <Link
          href={`/diagnose?path=${parentPath}`}
          className="mt-5 text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors"
        >
          <span>←</span> Back
        </Link>
      )}
    </div>
  );
}
