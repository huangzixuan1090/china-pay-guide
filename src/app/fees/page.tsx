import Link from "next/link";

export const metadata = {
  // H6: keyword-rich title, ~64 chars with template suffix
  title: "Alipay & WeChat Pay Fees for Tourists in China",
  // H7: expanded to ~150 chars with concrete data points
  description:
    "Alipay & WeChat Pay fees for tourists: transactions under ¥200 are free; over ¥200 charges ~3%. Single limits: ~¥3,000 (Alipay), ~¥6,500 (WeChat Pay).",
  alternates: { canonical: "https://payinchina.app/fees" },
  // H9: page-level OG/Twitter
  openGraph: {
    title: "Alipay & WeChat Pay Fees for Tourists in China — China Pay Guide",
    description:
      "Alipay & WeChat Pay fees for tourists: transactions under ¥200 are free; over ¥200 charges ~3%. Single limits: ~¥3,000 (Alipay), ~¥6,500 (WeChat Pay).",
    url: "https://payinchina.app/fees",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Alipay & WeChat Pay Fees & Limits" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Alipay & WeChat Pay Fees for Tourists in China — China Pay Guide",
    description:
      "Alipay & WeChat Pay fees for tourists: transactions under ¥200 are free; over ¥200 charges ~3%. Single limits: ~¥3,000 (Alipay), ~¥6,500 (WeChat Pay).",
    images: ["/og-image.jpg"],
  },
};

export default function FeesPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      {/* H8: keyword-rich H1 */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Alipay &amp; WeChat Pay Fees &amp; Limits for Foreign Cards</h1>
      <p className="text-gray-500 text-sm mb-8">
        For foreign cards in tourist mode. Last verified October 2026.
      </p>

      {/* Fee table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Service fees</h2>
        </div>
        <table className="w-full text-sm">
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-5 py-3 text-gray-700">Transactions under ¥200</td>
              <td className="px-5 py-3 text-right font-medium text-green-700">Free</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">
                Transactions over ¥200
                <span className="block text-xs text-gray-400 mt-0.5">3% on the <em>entire</em> amount — e.g. ¥250 → ¥7.50 fee</span>
              </td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">~3% of total</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">P2P transfers to individuals</td>
              <td className="px-5 py-3 text-right font-medium text-red-600">Not available</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">Red packets (hongbao)</td>
              <td className="px-5 py-3 text-right font-medium text-red-600">Not available</td>
            </tr>
          </tbody>
        </table>
        {/* H5: source citation for the ¥200 free threshold and ~3% fee */}
        <div className="px-5 py-2.5 border-t border-gray-100 text-xs text-gray-400">
          Source:{" "}
          <a
            href="https://global.alipay.com/platform/site/ihome"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            Alipay help centre
          </a>
          {" "}·{" "}
          <a
            href="https://pay.weixin.qq.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            WeChat Pay official site
          </a>
        </div>
      </div>

      {/* Limits table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Transaction limits (verified accounts)</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-5 py-3 text-left text-xs text-gray-500 font-medium">Limit</th>
              <th className="px-5 py-3 text-center text-xs text-gray-500 font-medium">Alipay</th>
              <th className="px-5 py-3 text-center text-xs text-gray-500 font-medium">WeChat Pay</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-5 py-3 text-gray-700">Single transaction</td>
              <td className="px-5 py-3 text-center font-medium text-gray-900">~¥3,000</td>
              <td className="px-5 py-3 text-center font-medium text-gray-900">~¥6,500</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">Monthly limit</td>
              <td className="px-5 py-3 text-center font-medium text-gray-900">~¥50,000</td>
              <td className="px-5 py-3 text-center font-medium text-gray-900">~¥50,000</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">Annual top-up limit</td>
              <td className="px-5 py-3 text-center font-medium text-gray-900">¥60,000</td>
              <td className="px-5 py-3 text-center font-medium text-gray-900">¥65,000</td>
            </tr>
          </tbody>
        </table>
        {/* H5: source citation for the ~¥3,000/~¥6,500 single-transaction limits */}
        <div className="px-5 py-2.5 border-t border-gray-100 text-xs text-gray-400">
          Source:{" "}
          <a
            href="https://global.alipay.com/platform/site/ihome"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            Alipay help centre
          </a>
          {" "}·{" "}
          <a
            href="https://pay.weixin.qq.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            WeChat Pay official site
          </a>
        </div>
      </div>

      {/* Merchant vs personal */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Merchant QR vs Personal QR</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-5 py-3 text-left text-xs text-gray-500 font-medium"></th>
              <th className="px-5 py-3 text-center text-xs text-gray-500 font-medium">Merchant QR</th>
              <th className="px-5 py-3 text-center text-xs text-gray-500 font-medium">Personal QR</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-5 py-3 text-gray-700">Foreign card (tourist mode)</td>
              <td className="px-5 py-3 text-center text-green-700">✓ Works</td>
              <td className="px-5 py-3 text-center text-red-600">✗ Usually fails</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">Available at</td>
              <td className="px-5 py-3 text-center text-gray-600 text-xs">Shops, restaurants, transit</td>
              <td className="px-5 py-3 text-center text-gray-600 text-xs">Individual people</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm text-amber-900">
        <strong>Note:</strong> Fee policies can change. The free-under-¥200 rule has been in place since late 2023. Always check the Alipay or WeChat app's own fee disclosure for current terms.
      </div>
    </div>
  );
}
