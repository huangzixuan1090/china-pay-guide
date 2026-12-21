import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { BASE_URL } from "@/lib/i18n";
import { feesLastModified } from "@/lib/content-dates";
import { formatMonthYear } from "@/lib/meta";

export const metadata = {
  // H6: keyword-rich title, ~64 chars with template suffix
  title: "WeChat Pay & Alipay Fees for Foreign Cards in China",
  // H7: expanded to ~150 chars with concrete data points
  description:
    "Alipay & WeChat Pay fees for tourists: foreign-card payments up to ¥200 are free; above ¥200 a 3% fee applies to the full amount. Limit: US$5,000 per payment.",
  alternates: { canonical: `${BASE_URL}/fees` },
  // H9: page-level OG/Twitter
  openGraph: {
    title: "WeChat Pay & Alipay Fees for Foreign Cards in China — China Pay Guide",
    description:
      "Alipay & WeChat Pay fees for tourists: foreign-card payments up to ¥200 are free; above ¥200 a 3% fee applies to the full amount. Limit: US$5,000 per payment.",
    url: `${BASE_URL}/fees`,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Alipay & WeChat Pay Fees & Limits" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "WeChat Pay & Alipay Fees for Foreign Cards in China — China Pay Guide",
    description:
      "Alipay & WeChat Pay fees for tourists: foreign-card payments up to ¥200 are free; above ¥200 a 3% fee applies to the full amount. Limit: US$5,000 per payment.",
    images: ["/og-image.jpg"],
  },
};

export default function FeesPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* M1: BreadcrumbList JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Fees & Limits", url: `${BASE_URL}/fees` },
        ]}
      />
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      {/* H8: keyword-rich H1 */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Alipay &amp; WeChat Pay Fees &amp; Limits for Foreign Cards</h1>
      <p className="text-gray-500 text-sm mb-8">
        For foreign cards in tourist mode. Last verified {formatMonthYear(feesLastModified)}.
      </p>

      {/* Fee table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Service fees</h2>
        </div>
        <table className="w-full text-sm">
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-5 py-3 text-gray-700">Payments up to ¥200</td>
              <td className="px-5 py-3 text-right font-medium text-green-700">Free</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">
                Payments over ¥200
                <span className="block text-xs text-gray-400 mt-0.5">3% on the <em>entire</em> amount — e.g. ¥250 → ¥7.50 fee</span>
              </td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">3% of total</td>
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
        {/* Sources: ¥200 free threshold and 3% fee */}
        <div className="px-5 py-2.5 border-t border-gray-100 text-xs text-gray-400">
          Sources:{" "}
          <a
            href="https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            WeChat Help Center (English)
          </a>
          {" "}·{" "}
          <a
            href="http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            National Immigration Administration visitor guide, 12 Nov 2024 (covers Alipay and WeChat Pay)
          </a>
        </div>
      </div>

      {/* M5: worked fee examples, computed from the sourced ¥200 / 3% rule */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Fee examples</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-5 py-3 text-left text-xs text-gray-500 font-medium">Payment amount</th>
              <th className="px-5 py-3 text-right text-xs text-gray-500 font-medium">Service fee</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-5 py-3 text-gray-700">¥150</td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">¥0</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">¥200</td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">¥0</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">¥250</td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">¥7.50</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">¥500</td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">¥15</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">¥1,000</td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">¥30</td>
            </tr>
          </tbody>
        </table>
        <div className="px-5 py-2.5 border-t border-gray-100 text-xs text-gray-400 space-y-1">
          <p>
            Calculated from the rule above: no fee up to ¥200; above ¥200, 3% of the whole amount.
            This is the app service fee only — ask your own bank whether it adds any charges for
            foreign-currency transactions. If you get a refund, WeChat Pay says the fee is partially
            reimbursed based on the refunded amount.
          </p>
          <p>
            Sources: 
            <a href="http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">
              National Immigration Administration visitor guide
            </a>
            {" "}·{" "}
            <a href="https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">
              WeChat Help Center (fees &amp; refunds)
            </a>
          </p>
        </div>
      </div>

      {/* Limits table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Transaction limits for foreign nationals</h2>
        </div>
        <table className="w-full text-sm">
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-5 py-3 text-gray-700">Single transaction</td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">US$5,000</td>
            </tr>
            <tr>
              <td className="px-5 py-3 text-gray-700">Annual cumulative</td>
              <td className="px-5 py-3 text-right font-medium text-gray-900">US$50,000</td>
            </tr>
          </tbody>
        </table>
        <div className="px-5 py-2.5 border-t border-gray-100 text-xs text-gray-400">
          Regulator-set limits for Alipay and WeChat Pay. The limit shown in your own app can be lower
          depending on how your account is verified. Sources:{" "}
          <a
            href="https://english.beijing.gov.cn/specials/paymentservices/news/202404/t20240429_3645653.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            Beijing municipal government (Xinhua), 29 Apr 2024
          </a>
          {" "}·{" "}
          <a
            href="http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            National Immigration Administration visitor guide
          </a>
          {" "}·{" "}
          <a
            href="https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            WeChat Help Center (English)
          </a>
        </div>
      </div>

      <p className="text-xs text-gray-400 mb-6 -mt-2">
        Transfers and red packets are not supported with foreign cards. Sources:{" "}
          <a
            href="https://www.alipayplus.com/pay-in-the-chinese-mainland/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            Alipay+
          </a>
        {" "}·{" "}
          <a
            href="https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            WeChat Help Center (English)
          </a>
      </p>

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

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm text-amber-900 mb-8">
        <strong>Note:</strong> Fee policies can change. Always check the Alipay or WeChat app&apos;s own fee disclosure for current terms.
      </div>

      {/* M12: contextual cross-links */}
      <div className="border-t border-gray-200 pt-6 mb-8">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Related</h2>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/faq/fees-and-limits" className="text-blue-700 hover:text-blue-900">
            › FAQ: What are the fees and limits for foreign cards?
          </Link>
          <Link href="/guides/setup" className="text-blue-700 hover:text-blue-900">
            › Setup guide: how to link your card before you travel
          </Link>
        </div>
      </div>

      {/* M8: CTA to emergency page */}
      <div
        className="rounded-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        style={{ background: "#111" }}
      >
        <p className="text-white text-sm">Fees not the issue? Check the emergency backup options.</p>
        <Link
          href="/emergency"
          className="text-sm font-semibold px-4 py-2 rounded-full flex-shrink-0"
          style={{ background: "#c8ff00", color: "#111" }}
        >
          Need emergency alternatives? →
        </Link>
      </div>
    </div>
  );
}
