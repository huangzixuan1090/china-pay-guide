import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const BASE_URL = "https://payinchina.app";

export const metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for China Pay Guide — informational purposes, disclaimers, affiliate links, and limitation of liability.",
  alternates: { canonical: `${BASE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Terms of Use", url: `${BASE_URL}/terms` },
        ]}
      />
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Terms of Use</h1>
      <p className="text-gray-500 text-sm mb-8">Last updated: 27 October 2026</p>

      {/* Informational only */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Informational purposes only
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Everything on this site is provided for general informational purposes only. It is not
          financial advice, legal advice, or professional advice of any kind. You should not rely
          solely on anything here when making financial or legal decisions.
        </p>
      </div>

      {/* App rules change */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Payment app rules can change without notice
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Payment app rules, fees, transaction limits, and verification requirements are set by
          Alipay, WeChat Pay, card-issuing banks, and Chinese regulators. They can and do change
          without notice. Always verify current rules and fees inside the app or with your bank
          before relying on them. This site cannot guarantee that a payment will succeed.
        </p>
      </div>

      {/* No affiliation */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Independent site — no affiliation
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          China Pay Guide is an independently operated reference site. It is not affiliated with,
          sponsored by, or endorsed by Alipay, WeChat Pay, Ant Group, Tencent, or any payment
          provider. Brand names are used purely for descriptive identification.
        </p>
      </div>

      {/* Affiliate links */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Affiliate link disclosure
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Some links on this site — for example links to eSIM providers — are affiliate links
          marked with{" "}
          <code className="bg-gray-100 px-1 rounded text-xs">rel=&quot;sponsored&quot;</code> and
          an inline note. If you make a purchase through one of those links, this site may earn a
          small commission at no extra cost to you. Affiliate links do not influence which products
          or services are described in the guides.
        </p>
      </div>

      {/* Limitation of liability */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Limitation of liability
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          To the fullest extent permitted by applicable law, China Pay Guide and its contributors
          accept no liability for any loss, damage, or inconvenience arising from decisions made
          based on content published on this site. Use the information here at your own risk.
        </p>
      </div>

      {/* Third-party links */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Third-party links
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          This site links to external websites that are not under our control. We accept no
          responsibility for the content, privacy practices, or accuracy of any linked third-party
          site.
        </p>
      </div>

      {/* Changes to terms */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Changes to these terms
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          These terms may be updated from time to time. The "Last updated" date at the top of this
          page reflects when they were last revised. Continued use of the site after an update
          constitutes acceptance of the revised terms.
        </p>
      </div>

      {/* Contact */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Contact
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Questions about these terms?{" "}
          <Link href="/contact" className="underline hover:text-gray-900">
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
