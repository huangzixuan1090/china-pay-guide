import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const BASE_URL = "https://payinchina.app";

export const metadata = {
  title: "Contact",
  description:
    "Contact China Pay Guide — corrections to payment information, broken links, and partnership questions.",
  alternates: { canonical: `${BASE_URL}/contact` },
};

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Contact", url: `${BASE_URL}/contact` },
        ]}
      />
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Contact</h1>
      <p className="text-gray-500 text-sm mb-8">
        For corrections, questions, and partnership enquiries.
      </p>

      {/* Email */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Email
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-2">
          <a href="mailto:19921836525@163.com" className="underline hover:text-gray-900">
            19921836525@163.com
          </a>
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          You can also open an issue on the public tracker:
        </p>
        <a
          href="https://github.com/huangzixuan1090/china-pay-guide/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm underline hover:text-gray-900"
        >
          github.com/huangzixuan1090/china-pay-guide/issues →
        </a>
      </div>

      {/* What to write about */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          What to write about
        </h2>
        <ul className="text-sm text-gray-700 leading-relaxed list-disc list-inside space-y-2">
          <li>
            <strong>Corrections</strong> — if a payment step, fee, or policy shown on this site is
            out of date, please include a source link so we can verify and update the page.
          </li>
          <li>
            <strong>Broken links</strong> — if an external link on the site leads to a 404 or wrong
            page, note the page and the broken URL.
          </li>
          <li>
            <strong>Partnership questions</strong> — sponsorship or content collaboration enquiries.
          </li>
        </ul>
      </div>

      {/* What we cannot help with */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm text-amber-900">
        <strong>Please note:</strong> China Pay Guide is an independent informational site. We have
        no access to Alipay or WeChat Pay accounts, systems, or support channels, and cannot fix,
        unblock, or investigate any individual account. For account issues please contact{" "}
        <a
          href="https://global.alipay.com/support"
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          Alipay support
        </a>{" "}
        or WeChat Pay support directly.
      </div>
    </div>
  );
}
