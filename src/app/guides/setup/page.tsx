import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const BASE_URL = "https://payinchina.app";

export const metadata = {
  // H6: keyword-rich title, ~67 chars with template suffix
  title: "Set Up Alipay & WeChat Pay Before Your China Trip",
  // H7: expanded to ~158 chars
  description:
    "How to set up Alipay and WeChat Pay for your China trip step by step: verify your passport, enable 3D Secure on your card, and do a test payment before you fly.",
  alternates: { canonical: "https://payinchina.app/guides/setup" },
  // H9: page-level OG/Twitter
  openGraph: {
    title: "Set Up Alipay & WeChat Pay Before Your China Trip — China Pay Guide",
    description:
      "How to set up Alipay and WeChat Pay for your China trip step by step: verify your passport, enable 3D Secure on your card, and do a test payment before you fly.",
    url: "https://payinchina.app/guides/setup",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Set Up Alipay & WeChat Pay Before Your China Trip" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Set Up Alipay & WeChat Pay Before Your China Trip — China Pay Guide",
    description:
      "How to set up Alipay and WeChat Pay for your China trip step by step: verify your passport, enable 3D Secure on your card, and do a test payment before you fly.",
    images: ["/og-image.jpg"],
  },
};

// M3: Article schema
const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Set Up Alipay & WeChat Pay Before Your China Trip",
  url: `${BASE_URL}/guides/setup`,
  dateModified: "2026-10-27",
  author: {
    "@type": "Organization",
    name: "China Pay Guide",
    url: BASE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: "China Pay Guide",
    url: BASE_URL,
  },
};

export default function SetupGuidePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* M1: BreadcrumbList JSON-LD */}
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: BASE_URL },
          { name: "Guides", url: `${BASE_URL}/guides/setup` },
          { name: "Set Up Alipay & WeChat Pay Before Your China Trip", url: `${BASE_URL}/guides/setup` },
        ]}
      />
      {/* M3: Article schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      {/* H8: keyword-rich H1 */}
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Set Up Alipay &amp; WeChat Pay Before You Fly</h1>
      {/* M7: visible last-updated date */}
      <p className="text-gray-400 text-xs mb-2">Last updated: October 2026</p>
      <p className="text-gray-500 text-sm mb-8">
        Do this well before your trip so you have time to fix any card or verification issues.
      </p>

      {/* Step 1 */}
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-blue-600 px-5 py-3 flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-white text-blue-700 font-bold text-sm flex items-center justify-center flex-shrink-0">1</span>
            <span className="text-white font-semibold">Download Alipay (mainland version)</span>
          </div>
          <div className="px-5 py-4 text-sm text-gray-700 space-y-2">
            <p>Get the mainland China version — the blue Alipay icon. <strong>Not AlipayHK</strong>, which is Hong Kong-only.</p>
            <ul className="space-y-1 text-gray-600">
              <li className="flex gap-2"><span className="text-gray-400">•</span> iOS: search &quot;Alipay&quot; in the App Store. If it doesn&apos;t appear, temporarily switch your App Store region to China Mainland.</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> Android: search Google Play or download the APK directly from the official Alipay website (alipay.com).</li>
            </ul>
            {/* M11: APK safety disclaimer */}
            <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-red-800 text-xs mt-2">
              <strong>APK safety:</strong> Only download the Alipay APK from the official Alipay website (alipay.com). Never use third-party sites, unofficial app stores, or links from unknown sources — unverified APKs can contain malware that puts your payment credentials at risk.
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-blue-600 px-5 py-3 flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-white text-blue-700 font-bold text-sm flex items-center justify-center flex-shrink-0">2</span>
            <span className="text-white font-semibold">Register with your phone number</span>
          </div>
          <div className="px-5 py-4 text-sm text-gray-700 space-y-2">
            <p>Use your home-country phone number with the correct country code (+1 for US, +44 for UK, etc.).</p>
            <ul className="space-y-1 text-gray-600">
              <li className="flex gap-2"><span className="text-gray-400">•</span> If SMS doesn&apos;t arrive, wait a short while and tap resend. If it keeps failing, switch networks (try mobile data instead of Wi-Fi).</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> Don&apos;t keep retrying repeatedly — repeated failures can block your number temporarily.</li>
            </ul>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-blue-600 px-5 py-3 flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-white text-blue-700 font-bold text-sm flex items-center justify-center flex-shrink-0">3</span>
            <span className="text-white font-semibold">Verify your passport</span>
          </div>
          <div className="px-5 py-4 text-sm text-gray-700 space-y-2">
            <p>You&apos;ll need to upload a photo of your passport&apos;s data page (the one with your photo and details).</p>
            <div className="bg-green-50 border border-green-200 rounded-lg px-3 py-3 text-green-800">
              <strong>The trick:</strong> lay the passport flat on a dark surface, use indirect daylight (near a window, no direct sun). Glare on the laminate is a common reason for rejection.
            </div>
            <ul className="space-y-1 text-gray-600 mt-2">
              <li className="flex gap-2"><span className="text-gray-400">•</span> All four corners of the page must be visible.</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> The name you enter must match your card exactly — middle names count.</li>
            </ul>
          </div>
        </div>

        {/* Step 4 */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-blue-600 px-5 py-3 flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-white text-blue-700 font-bold text-sm flex items-center justify-center flex-shrink-0">4</span>
            <span className="text-white font-semibold">Link your Visa or Mastercard</span>
          </div>
          <div className="px-5 py-4 text-sm text-gray-700 space-y-2">
            <p>Alipay accepts Visa and Mastercard from most major banks. The official visitor guide also lists JCB, Diners Club, and Discover; American Express is not on that list.</p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-amber-800 text-xs">
              Before linking: enable <strong>3D Secure</strong> (Verified by Visa / Mastercard ID Check) on your card via your bank&apos;s app. This is a common cause of card rejection.
            </div>
            <ul className="space-y-1 text-gray-600 mt-2">
              <li className="flex gap-2"><span className="text-gray-400">•</span> Also enable international / online transactions if your bank has that toggle.</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> If your card is rejected, try a different Visa or Mastercard card if you have one.</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> Link a second card if you have one — a backup costs nothing.</li>
            </ul>
          </div>
        </div>

        {/* Step 5 */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-blue-600 px-5 py-3 flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-white text-blue-700 font-bold text-sm flex items-center justify-center flex-shrink-0">5</span>
            <span className="text-white font-semibold">Do a test payment</span>
          </div>
          <div className="px-5 py-4 text-sm text-gray-700 space-y-2">
            <p>Before you rely on it at a busy checkout, make a small real transaction to confirm everything works end to end.</p>
            <ul className="space-y-1 text-gray-600">
              <li className="flex gap-2"><span className="text-gray-400">•</span> Find a merchant with an Alipay QR (coffee chain, convenience store, restaurant).</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> Open Alipay → tap &quot;Scan&quot; → point at their QR → confirm amount → pay.</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> A small purchase is enough to confirm the whole chain works.</li>
            </ul>
          </div>
        </div>

        {/* M5: WeChat Pay setup — paraphrased from the official English WeChat Help Center */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="bg-green-600 px-5 py-3">
            <h2 className="text-white font-semibold">Set up WeChat Pay too</h2>
          </div>
          <div className="px-5 py-4 text-sm text-gray-700 space-y-3">
            <p>WeChat&apos;s official 3-step setup for an international card:</p>
            <ol className="space-y-2 text-gray-600 list-decimal pl-5">
              <li>Download or update WeChat to the latest version, then register with your phone number or sign in.</li>
              <li>Go to <strong>Me → Pay and Services → Wallet</strong>.</li>
              <li>In Wallet, tap <strong>Bank Cards → Add a Bank Card</strong>, read and agree to the Weixin Pay User Service Agreement and Privacy Policy, enter your identity information, tap <strong>Next</strong> to add your card, and follow the remaining instructions.</li>
            </ol>
            <ul className="space-y-1 text-gray-600">
              <li className="flex gap-2"><span className="text-gray-400">•</span> No +86 number needed: an international number works as long as it can receive SMS verification codes.</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> If you verify with a passport, WeChat will send a notification asking you to upload a copy of it.</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> Accepted ID includes a passport (or a mainland Foreign Permanent Resident ID Card / Travel or Residence Permit for Hong Kong, Macau and Taiwan residents).</li>
              <li className="flex gap-2"><span className="text-gray-400">•</span> International cards work for daily purchases in mainland China, but not for red packets or money transfers.</li>
            </ul>
            <p className="text-xs text-gray-400">Source: <a href="https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">WeChat Help Center — How to Set Up International Cards for Weixin Pay</a></p>
          </div>
        </div>

        {/* M5: Alipay vs WeChat Pay comparison — sourced rows only */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
            <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Alipay vs WeChat Pay for foreign cards</h2>
          </div>
          <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-4 py-3 text-left text-xs text-gray-500 font-medium"></th>
                <th className="px-4 py-3 text-left text-xs text-gray-500 font-medium">Alipay</th>
                <th className="px-4 py-3 text-left text-xs text-gray-500 font-medium">WeChat Pay</th>
                <th className="px-4 py-3 text-left text-xs text-gray-500 font-medium">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="px-4 py-3 text-gray-700">Service fee (foreign card)</td>
                <td className="px-4 py-3 text-gray-700">Free up to ¥200; 3% of the full amount above ¥200</td>
                <td className="px-4 py-3 text-gray-700">Same rule</td>
                <td className="px-4 py-3 text-xs text-gray-400"><a href="http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">NIA guide</a></td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-gray-700">Foreign phone number for sign-up</td>
                <td className="px-4 py-3 text-gray-700">Yes</td>
                <td className="px-4 py-3 text-gray-700">Yes (must receive SMS codes)</td>
                <td className="px-4 py-3 text-xs text-gray-400"><a href="http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">NIA guide</a> · <a href="https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">WeChat Help</a></td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-gray-700">Transfers &amp; red packets with a foreign card</td>
                <td className="px-4 py-3 text-gray-700">Not supported</td>
                <td className="px-4 py-3 text-gray-700">Not supported</td>
                <td className="px-4 py-3 text-xs text-gray-400"><a href="https://www.alipayplus.com/pay-in-the-chinese-mainland/" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">Alipay+</a> · <a href="https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">WeChat Help</a></td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-gray-700">Card networks accepted</td>
                <td className="px-4 py-3 text-gray-700">Mastercard, Visa, JCB, Diners Club, Discover</td>
                <td className="px-4 py-3 text-gray-700">Mastercard, Visa, JCB, Diners Club, Discover</td>
                <td className="px-4 py-3 text-xs text-gray-400"><a href="http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">NIA guide</a></td>
              </tr>
            </tbody>
          </table>
          </div>
        </div>

        {/* Checklist box */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-5">
          <h2 className="font-semibold text-gray-800 mb-3 text-sm">Pre-departure checklist</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            {[
              "Alipay (mainland version) downloaded",
              "Account registered with foreign phone number",
              "Passport verification completed",
              "Visa / Mastercard linked",
              "3D Secure enabled on your card",
              "Test payment successful",
              "Some RMB cash as backup",
              "VPN turned OFF when using the app",
            ].map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <span className="w-4 h-4 rounded border border-gray-300 bg-white flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* M10: Airalo affiliate disclosure — wording matches /about */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-4 text-sm text-blue-900">
          <strong>Stable data matters for payments.</strong> Alipay and WeChat Pay require a live internet connection to process. A China eSIM avoids depending on hotel Wi-Fi at checkout.{" "}
          <a
            href="https://www.airalo.com/china"
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="underline hover:text-blue-700"
          >
            Airalo China eSIM
          </a>{" "}
          works well for most devices.{" "}
          <span className="italic">(Affiliate link — we may receive a small commission at no additional cost to you.)</span>
        </div>

        {/* M12: cross-links to relevant FAQ pages */}
        <div className="border-t border-gray-200 pt-6">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Common questions about setup</h2>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/faq/link-foreign-card" className="text-blue-700 hover:text-blue-900">
              › Which foreign cards work with Alipay and WeChat Pay?
            </Link>
            <Link href="/faq/passport-verification-failed" className="text-blue-700 hover:text-blue-900">
              › My passport verification keeps failing — what am I doing wrong?
            </Link>
            <Link href="/faq/card-binding-failed" className="text-blue-700 hover:text-blue-900">
              › My card keeps getting rejected when I try to link it
            </Link>
            <Link href="/faq/vpn-warning" className="text-blue-700 hover:text-blue-900">
              › Should I turn off my VPN when using Alipay or WeChat Pay?
            </Link>
          </div>
        </div>

        {/* M8: CTA at end of guide */}
        <div
          className="rounded-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ background: "#111" }}
        >
          <p className="text-white text-sm">Set up done? The diagnostic tool confirms everything is working.</p>
          <Link
            href="/diagnose"
            className="text-sm font-semibold px-4 py-2 rounded-full flex-shrink-0"
            style={{ background: "#c8ff00", color: "#111" }}
          >
            Set up done? Test your payment →
          </Link>
        </div>
      </div>
    </div>
  );
}
