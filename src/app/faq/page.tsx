import Link from "next/link";
import { faqItems, FAQ_CATEGORIES } from "@/data/faq";

export const metadata = {
  // H6: title without duplicate suffix (template appends " — China Pay Guide")
  title: "Alipay & WeChat Pay FAQ for China Tourists",
  // H7: expanded to 150-160 chars
  description:
    "All Alipay and WeChat Pay questions for tourists in China, by topic: card linking, account restrictions, fees, setup steps, and common payment failures.",
  alternates: { canonical: "https://payinchina.app/faq" },
  // H9: page-level OG/Twitter
  openGraph: {
    title: "Alipay & WeChat Pay FAQ for China Tourists — China Pay Guide",
    description:
      "All Alipay and WeChat Pay questions for tourists in China, by topic: card linking, account restrictions, fees, setup steps, and common payment failures.",
    url: "https://payinchina.app/faq",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "China Pay Guide FAQ" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Alipay & WeChat Pay FAQ for China Tourists — China Pay Guide",
    description:
      "All Alipay and WeChat Pay questions for tourists in China, by topic: card linking, account restrictions, fees, setup steps, and common payment failures.",
    images: ["/og-image.jpg"],
  },
};

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.shortAnswer,
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
      />
      {/* H8: keyword-rich H1 */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Alipay &amp; WeChat Pay FAQ for Tourists in China</h1>
      <p className="text-gray-500 text-sm mb-10">All {faqItems.length} questions, organized by topic.</p>

      <div className="space-y-10">
        {FAQ_CATEGORIES.map((cat) => {
          const items = faqItems.filter((f) => f.category === cat.key);
          if (items.length === 0) return null;
          return (
            <div key={cat.key}>
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 border-b border-gray-200 pb-2">
                {cat.label}
              </h2>
              <div className="space-y-2">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/faq/${item.slug}`}
                    className="flex items-start gap-3 bg-white border border-gray-200 hover:border-blue-300 rounded-lg px-4 py-3 group transition-colors"
                  >
                    <span className="text-gray-300 group-hover:text-blue-400 mt-0.5 transition-colors">›</span>
                    <div>
                      <p className="text-sm font-medium text-gray-800 group-hover:text-blue-700 transition-colors">
                        {item.question}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{item.shortAnswer}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
