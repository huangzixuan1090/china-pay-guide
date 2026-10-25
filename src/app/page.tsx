import Link from "next/link";
import { faqItems } from "@/data/faq";

const quickLinks = [
  { q: "Should I use Alipay or WeChat Pay?", slug: "alipay-or-wechat-pay" },
  { q: "Which foreign cards work?", slug: "link-foreign-card" },
  { q: "Passport verification failed", slug: "passport-verification-failed" },
  { q: "Payment scan works but gets declined", slug: "payment-declined" },
  { q: "Account suddenly restricted", slug: "account-restricted-sudden" },
  { q: "Turn off VPN first!", slug: "vpn-warning" },
];

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full mb-4">
          Last verified: October 2026
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
          Payments in China for Foreigners
        </h1>
        <p className="text-gray-600 text-lg max-w-xl mx-auto">
          Interactive guides for Alipay &amp; WeChat Pay — from first setup to fixing failures on the ground.
        </p>
      </div>

      {/* Two main CTAs */}
      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        <Link
          href="/guides/setup"
          className="group flex flex-col gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 transition-colors"
        >
          <span className="text-2xl">✈️</span>
          <span className="font-semibold text-lg">Set up before you fly</span>
          <span className="text-blue-200 text-sm">
            Step-by-step: download, register, verify, link card, test
          </span>
        </Link>
        <Link
          href="/diagnose"
          className="group flex flex-col gap-2 bg-red-50 hover:bg-red-100 border border-red-200 text-red-900 rounded-xl p-6 transition-colors"
        >
          <span className="text-2xl">🔧</span>
          <span className="font-semibold text-lg">Payment not working</span>
          <span className="text-red-600 text-sm">
            Answer 2–3 questions, get your specific fix
          </span>
        </Link>
      </div>

      {/* Quick FAQ links */}
      <div className="mb-12">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
          Common questions
        </h2>
        <div className="grid sm:grid-cols-2 gap-2">
          {quickLinks.map((item) => (
            <Link
              key={item.slug}
              href={`/faq/${item.slug}`}
              className="flex items-start gap-3 bg-white border border-gray-200 hover:border-blue-300 rounded-lg px-4 py-3 text-sm text-gray-700 hover:text-blue-700 transition-colors"
            >
              <span className="text-gray-300 mt-0.5">›</span>
              {item.q}
            </Link>
          ))}
        </div>
      </div>

      {/* Info strip */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-900">
        <strong>Quick tip:</strong> Turn off your VPN before opening Alipay or WeChat Pay. VPNs cause the most common payment failures and app crashes.
      </div>
    </div>
  );
}
