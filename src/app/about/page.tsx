import Link from "next/link";

export const metadata = {
  title: "About",
  description:
    "About China Pay Guide — an independent tourist-focused reference for using Alipay and WeChat Pay as a foreign visitor in China.",
  alternates: { canonical: "https://payinchina.app/about" },
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">About This Site</h1>
      <p className="text-gray-500 text-sm mb-8">
        An independent guide for foreign visitors paying in China.
      </p>

      {/* Independence */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Independent — not affiliated
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          China Pay Guide is an independently operated reference site. It has no affiliation,
          partnership, or sponsorship with Alipay, WeChat Pay, Tencent, Ant Group, or any payment
          provider. Brand names are used purely for descriptive identification.
        </p>
      </div>

      {/* How content is maintained */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          How content is maintained
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          Pages are reviewed and updated on a monthly cycle. Sources used include the official
          Alipay and WeChat Pay help centres, in-app verification flows tested directly, and
          reports from real users encountered in the feedback widget.
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          Every page shows a "Last verified" date so you can tell how recently the information
          was checked. Payment app policies change without notice — if something looks out of
          date, please email us or file an issue (see below).
        </p>
      </div>

      {/* Project & contact */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Project &amp; contact
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          China Pay Guide is written and maintained by Zixuan Huang (黄紫玄), an independent
          developer based in Guangzhou, China. The source is hosted on GitHub under the account{" "}
          <a
            href="https://github.com/huangzixuan1090"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-900"
          >
            huangzixuan1090
          </a>
          .
        </p>
        <p className="text-sm text-gray-700 leading-relaxed mb-1">
          Email:{" "}
          <a href="mailto:19921836525@163.com" className="underline hover:text-gray-900">
            19921836525@163.com
          </a>
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          You can also report outdated information, suggest missing topics, or flag technical
          problems on the public issue tracker:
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

      {/* Affiliate disclosure */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm text-amber-900">
        <strong>Affiliate link disclosure.</strong> Some pages on this site include links to
        Airalo (an eSIM provider) marked with{" "}
        <code className="bg-amber-100 px-1 rounded text-xs">rel=&quot;sponsored&quot;</code> and
        an inline note. If you purchase through one of those links we may receive a small
        commission at no additional cost to you. Airalo is mentioned because a stable data
        connection matters for mobile payments — not as an endorsement of any specific product.
        Non-affiliate alternatives are not excluded from the content.
      </div>
    </div>
  );
}
