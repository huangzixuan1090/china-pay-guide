import Link from "next/link";
import { BASE_URL } from "@/lib/i18n";
import { privacyLastModified } from "@/lib/content-dates";
import { formatIsoDateDayMonthYear } from "@/lib/meta";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for China Pay Guide — what data is collected, how it is used, and your rights.",
  alternates: { canonical: `${BASE_URL}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 mb-4 inline-flex items-center gap-1">
        ← Home
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-gray-500 text-sm mb-8">
        Last updated: {formatIsoDateDayMonthYear(privacyLastModified)}
      </p>

      {/* Analytics */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Pageview analytics (Vercel Analytics)
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          This site uses{" "}
          <a
            href="https://vercel.com/docs/analytics/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-900"
          >
            Vercel Analytics
          </a>
          , a privacy-preserving analytics service. It records aggregate page view counts and
          referrer information. It does not use cookies, does not fingerprint your device, and
          does not collect or store any personally identifiable information (PII). No IP address
          is stored by this service.
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          The legal basis for this processing under GDPR is our legitimate interest in
          understanding which pages are useful to visitors, without tracking individuals.
        </p>
      </div>

      {/* Feedback widget */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Feedback widget
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          Some pages show a &quot;Did this answer your question?&quot; widget. If you interact with it,
          the following is recorded server-side:
        </p>
        <ul className="text-sm text-gray-700 leading-relaxed list-disc list-inside mb-3 space-y-1">
          <li>A page identifier (which page the feedback came from)</li>
          <li>Your thumbs-up / thumbs-down response</li>
          <li>An optional free-text comment, if you choose to type one</li>
          <li>A timestamp</li>
        </ul>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          No name, email address, IP address, or device identifier is collected. The data is
          written to a temporary file on the server. On the Vercel hosting platform the
          filesystem is ephemeral — records do not persist beyond the lifetime of a single
          server function instance and are not stored in any database.
        </p>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          A first-party browser cookie named{" "}
          <code className="bg-gray-100 px-1 rounded text-xs">fb_[page-id]</code> is set after
          you submit feedback. Its only purpose is to show a &quot;thanks&quot; state instead of the
          voting widget on your next visit. It expires after 30 days and contains no personal
          data. No third-party cookie is set by this widget.
        </p>
        <p className="text-sm text-gray-700 leading-relaxed">
          The legal basis for this processing under GDPR is our legitimate interest in
          improving the accuracy and completeness of the guide.
        </p>
      </div>

      {/* Cookies summary */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-5">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Cookies set by this site</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="px-5 py-3 text-left text-xs text-gray-500 font-medium">Name</th>
              <th className="px-5 py-3 text-left text-xs text-gray-500 font-medium">Purpose</th>
              <th className="px-5 py-3 text-left text-xs text-gray-500 font-medium">Expires</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="px-5 py-3 font-mono text-xs text-gray-700">fb_[page-id]</td>
              <td className="px-5 py-3 text-gray-700">Remember feedback vote on a page</td>
              <td className="px-5 py-3 text-gray-600">30 days</td>
            </tr>
          </tbody>
        </table>
        <p className="px-5 py-3 text-xs text-gray-500">
          No advertising, tracking, or third-party cookies are set.
        </p>
      </div>

      {/* Third-party links */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Third-party links
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          Some pages contain links to external sites. When you follow an
          external link you leave this site, and the third party&apos;s own privacy policy applies.
          This site has no control over, and accepts no responsibility for, the content or
          privacy practices of any linked external site.
        </p>
      </div>

      {/* Your rights (GDPR) */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Your rights under GDPR
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-3">
          If you are located in the EU/EEA, you have the following rights regarding any
          personal data we hold:
        </p>
        <ul className="text-sm text-gray-700 leading-relaxed list-disc list-inside space-y-1 mb-3">
          <li>Right of access — to know what data is held about you</li>
          <li>Right to rectification — to correct inaccurate data</li>
          <li>Right to erasure — to request deletion of your data</li>
          <li>Right to restrict processing</li>
          <li>Right to data portability</li>
          <li>Right to object to processing based on legitimate interests</li>
        </ul>
        <p className="text-sm text-gray-700 leading-relaxed">
          In practice, the feedback widget does not collect any identifier that would let us
          link a record back to you. If you submitted free-text feedback and wish to have it
          removed, please email us or open an issue (see Contact below) with the approximate date and page
          URL, and we will delete the record to the extent it is still accessible.
        </p>
      </div>

      {/* Contact */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
          Contact
        </h2>
        <p className="text-sm text-gray-700 leading-relaxed mb-2">
          For any privacy-related questions or requests, please email{" "}
          <a href="mailto:19921836525@163.com" className="underline hover:text-gray-900">
            19921836525@163.com
          </a>{" "}
          or use the public issue tracker:
        </p>
        <a
          href="https://github.com/huangzixuan1090/china-pay-guide/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm underline hover:text-gray-900"
        >
          github.com/huangzixuan1090/china-pay-guide/issues →
        </a>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-sm text-amber-900">
        <strong>Changes to this policy.</strong> If we add new data collection to the site, this
        page will be updated before the change goes live. The &quot;Last updated&quot; date at the top
        reflects when the policy was last revised.
      </div>
    </div>
  );
}
