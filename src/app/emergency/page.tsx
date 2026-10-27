import Link from "next/link";

export const metadata = {
  // H6: standalone absolute title (no template suffix) — 63 chars
  title: { absolute: "Alipay & WeChat Pay Not Working? Emergency Options for Tourists" },
  // H7: expanded to ~159 chars
  description:
    "Alipay and WeChat Pay not working? Six emergency options for tourists: cash from ATMs (¥20–35 fee), card payments at hotels, and more backup methods explained.",
  alternates: { canonical: "https://payinchina.app/emergency" },
  // H9: page-level OG/Twitter
  openGraph: {
    title: "Alipay & WeChat Pay Not Working? Emergency Options for Tourists",
    description:
      "Alipay and WeChat Pay not working? Six emergency options for tourists: cash from ATMs (¥20–35 fee), card payments at hotels, and more backup methods explained.",
    url: "https://payinchina.app/emergency",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Emergency payment options in China" }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Alipay & WeChat Pay Not Working? Emergency Options for Tourists",
    description:
      "Alipay and WeChat Pay not working? Six emergency options for tourists: cash from ATMs (¥20–35 fee), card payments at hotels, and more backup methods explained.",
    images: ["/og-image.jpg"],
  },
};

export default function EmergencyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      {/* H8: keyword-rich H1 */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Not Working in China? Emergency Alternatives</h1>
      <p className="text-gray-500 text-sm mb-8">
        If both apps are down or restricted, here's how to get through the day.
      </p>

      <div className="space-y-4">

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">💴</span>
            <div>
              <h2 className="font-semibold text-gray-900">Cash (RMB)</h2>
              <p className="text-xs text-gray-500">Most reliable backup, always works</p>
            </div>
          </div>
          <ul className="text-sm text-gray-700 space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-300">•</span> Carry ¥500–1000 (about $70–140 USD) for the first few days.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> Exchange at the airport on arrival (worse rate but convenient), or at Bank of China / ICBC branches in the city.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> Works at: restaurants, taxis, large stores, convenience stores, and most hotels.</li>
            <li className="flex gap-2"><span className="text-gray-300 text-amber-500">!</span> <span className="text-amber-800">Doesn't work for: shared bikes, shared power banks, some small street stalls that went fully cashless.</span></li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">🏧</span>
            <div>
              <h2 className="font-semibold text-gray-900">ATMs</h2>
              <p className="text-xs text-gray-500">Withdraw cash with your foreign card</p>
            </div>
          </div>
          <ul className="text-sm text-gray-700 space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-300">•</span> Bank of China, ICBC, China Construction Bank ATMs accept Visa and Mastercard.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> Fee: roughly ¥20–35 per withdrawal. Withdraw ¥1000–2000 at a time to minimize fee-per-yuan.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> Look for the Visa/Mastercard logos on the ATM before inserting your card.</li>
            <li className="flex gap-2"><span className="text-gray-300 text-amber-500">!</span> <span className="text-amber-800">Your home bank may also charge a foreign ATM fee on top. Check before your trip.</span></li>
          </ul>
          {/* H5: source citation for the ¥20–35 ATM fee estimate */}
          <p className="text-xs text-gray-400 mt-2">
            ATM fee estimate.{" "}
            <a
              href="https://global.alipay.com/platform/site/ihome"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-600"
            >
              See the official help centre
            </a>{" "}
            for current Alipay guidance, and verify ATM fees with your bank before travel.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">🏨</span>
            <div>
              <h2 className="font-semibold text-gray-900">Ask your hotel front desk</h2>
              <p className="text-xs text-gray-500">Surprisingly effective</p>
            </div>
          </div>
          <ul className="text-sm text-gray-700 space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-300">•</span> Most hotel staff are familiar with helping foreign guests with payments. Ask them to pay on your behalf and reimburse them in cash.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> They can also help you with bookings on platforms that require a Chinese account (tickets, restaurants).</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> 3-star+ hotels in cities almost always accept Visa/Mastercard directly at the front desk for accommodation costs.</li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">💳</span>
            <div>
              <h2 className="font-semibold text-gray-900">International card at POS terminals</h2>
              <p className="text-xs text-gray-500">Works in more places than you'd expect</p>
            </div>
          </div>
          <ul className="text-sm text-gray-700 space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-300">•</span> International hotels, large mall chains, and upscale restaurants accept Visa/Mastercard directly.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> If your card has UnionPay (common outside the US), it's even more widely accepted at Chinese POS terminals.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> Apple Pay / Google Pay work wherever contactless terminals exist, using your linked Visa/Mastercard.</li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">📱</span>
            <div>
              <h2 className="font-semibold text-gray-900">Switch to the other app</h2>
              <p className="text-xs text-gray-500">If Alipay is down, try WeChat Pay and vice versa</p>
            </div>
          </div>
          <ul className="text-sm text-gray-700 space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-300">•</span> Always have both apps set up if possible — they're independent systems with separate restriction logic.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> If one account gets restricted, the other usually still works.</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> Most merchants with a QR code display both — look for the second QR on the same device/stand.</li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h2 className="font-semibold text-gray-900">Things that always need a Chinese phone number</h2>
              <p className="text-xs text-gray-500">No workaround exists for these</p>
            </div>
          </div>
          <ul className="text-sm text-gray-700 space-y-1.5">
            <li className="flex gap-2"><span className="text-gray-300">•</span> Shared bikes (Meituan, Hellobike, DiDi bikes)</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> Shared power banks</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> Most food delivery apps (Meituan, Eleme)</li>
            <li className="flex gap-2"><span className="text-gray-300">•</span> For these, rely on hotel concierge, a local friend, or a tour guide.</li>
          </ul>
        </div>

        {/* eSIM natural placement */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-4 text-sm text-blue-900">
          <strong>A note on connectivity:</strong> Many payment failures happen when you're on weak hotel Wi-Fi. A China eSIM keeps you on a reliable 4G/5G connection everywhere.{" "}
          <a
            href="https://www.airalo.com/china"
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="underline hover:text-blue-700"
          >
            Airalo China eSIM
          </a>{" "}
          is a simple option. (Affiliate link.)
        </div>
      </div>
    </div>
  );
}
