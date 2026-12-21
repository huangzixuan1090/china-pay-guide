import Link from "next/link";
import { errorEntries, ERROR_CATEGORIES } from "@/data/errors";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { BASE_URL } from "@/lib/i18n";
import { errorAppShortLabel } from "@/lib/errors";
import { errorsIndexLastModified } from "@/lib/content-dates";
import { formatMonthYear } from "@/lib/meta";

export const metadata: Metadata = {
  title: "Error & Decline Message Lookup",
  description:
    "Every Alipay and WeChat Pay error message foreigners see — what it means and the exact fix. Search by the message shown on your screen.",
  alternates: { canonical: `${BASE_URL}/errors` },
};

export default function ErrorsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* M1: BreadcrumbList JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Error & Decline Message Lookup", url: `${BASE_URL}/errors` },
        ]}
      />
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Error &amp; Decline Message Lookup</h1>
      {/* M7: subtitle date is derived from the error entries' lastVerified dates */}
      <p className="text-gray-500 text-sm mb-8">
        See a message on Alipay or WeChat Pay? Find it below for the cause and fix. Verified {formatMonthYear(errorsIndexLastModified)}.
      </p>

      {/* Search hint */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-3 mb-8 text-sm text-amber-900">
        Tip: use Ctrl/Cmd+F to search this page for the exact message on your screen.
      </div>

      {ERROR_CATEGORIES.map((cat) => {
        const items = errorEntries.filter((e) => e.category === cat.key);
        if (items.length === 0) return null;
        return (
          <div key={cat.key} className="mb-8">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">{cat.label}</h2>
            <div className="flex flex-col gap-2">
              {items.map((e) => {
                const appLabel = errorAppShortLabel(e.app);
                return (
                  <Link
                    key={e.slug}
                    href={`/errors/${e.slug}`}
                    className="flex items-center justify-between gap-4 bg-white border border-gray-200 rounded-lg px-4 py-3 hover:border-gray-400 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        &ldquo;{e.message}&rdquo;
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">{appLabel}</p>
                    </div>
                    <span className="text-gray-300 text-sm flex-shrink-0">→</span>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* CTA */}
      <div
        className="rounded-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        style={{ background: "#111" }}
      >
        <p className="text-white text-sm">Not sure which error you have? Run the diagnosis.</p>
        <Link
          href="/diagnose"
          className="text-sm font-semibold px-4 py-2 rounded-full flex-shrink-0"
          style={{ background: "#c8ff00", color: "#111" }}
        >
          Start diagnosis →
        </Link>
      </div>
    </div>
  );
}
