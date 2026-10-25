export interface FaqItem {
  slug: string;
  question: string;
  category: string;
  shortAnswer: string;
  steps?: string[];
  warnings?: string[];
  relatedSlugs?: string[];
  lastVerified: string;
}

export const FAQ_CATEGORIES = [
  { key: "setup", label: "Setup" },
  { key: "verification", label: "Verification" },
  { key: "payment-failed", label: "Payment Failed" },
  { key: "account-restricted", label: "Account Restricted" },
  { key: "fees-limits", label: "Fees & Limits" },
  { key: "alternatives", label: "Alternatives" },
] as const;

export const faqItems: FaqItem[] = [
  {
    slug: "alipay-or-wechat-pay",
    question: "Should I use Alipay or WeChat Pay?",
    category: "setup",
    shortAnswer:
      "Start with Alipay. It has a dedicated tourist mode designed for foreigners with foreign cards, and the setup process is more straightforward. Set up WeChat Pay as a backup once Alipay works.",
    steps: [
      "Download Alipay (blue icon) from the App Store or Google Play. Make sure it's the mainland China version, not AlipayHK.",
      "Register with your foreign phone number and complete passport verification.",
      "Link your Visa or Mastercard — make sure 3D Secure is enabled on the card first.",
      "Test with a small purchase. Once working, optionally set up WeChat Pay as a secondary option.",
    ],
    warnings: [
      "Don't use AlipayHK — it's for Hong Kong only and doesn't work with mainland merchants.",
      "WeChat Pay requires a friend to 'verify' your new account in some regions, which can be a blocker before you arrive.",
    ],
    relatedSlugs: ["link-foreign-card", "passport-verification-failed"],
    lastVerified: "2026-10",
  },
  {
    slug: "link-foreign-card",
    question: "Which foreign cards work with Alipay and WeChat Pay?",
    category: "setup",
    shortAnswer:
      "Visa and Mastercard from most major banks work. American Express, Discover, and most prepaid travel cards do not. The card must have 3D Secure enabled.",
    steps: [
      "Use a Visa or Mastercard from a major bank (Chase, HSBC, Barclays, Citibank, Standard Chartered, etc.).",
      "Before linking: enable 3D Secure (Verified by Visa / Mastercard ID Check) through your bank's app or website.",
      "Also enable international/online transactions if your bank has that setting.",
      "In Alipay: Me → Bank Cards → Add Card. In WeChat: Me → Services → Wallet → Bank Cards → Add Card.",
      "If rejected, try a different Visa/Mastercard — success is often card-specific, not account-specific.",
    ],
    warnings: [
      "American Express is generally not accepted in tourist mode.",
      "Prepaid travel cards (Travelex, airport-issued cards) frequently fail — use a regular debit or credit card.",
      "Wise and Revolut Visa cards work reliably if your primary card fails.",
    ],
    relatedSlugs: ["alipay-or-wechat-pay", "payment-declined"],
    lastVerified: "2026-10",
  },
  {
    slug: "passport-verification-failed",
    question: "My passport verification keeps failing — what am I doing wrong?",
    category: "verification",
    shortAnswer:
      "Almost always a photo quality issue. Glare on the passport laminate is the #1 cause. Take the photo on a dark surface in even, indirect light.",
    steps: [
      "Lay the passport flat (open to the photo/details page) on a dark, non-reflective surface like a table or dark cloth.",
      "Use indirect daylight — near a window but not in direct sunlight. Avoid holding a light directly over the passport.",
      "Make sure all four corners of the page are visible and nothing is cropped.",
      "Keep the camera parallel to the page to avoid distortion.",
      "Ensure the text is sharp — zoom or move closer if needed, but don't get so close that edges crop out.",
      "After uploading, wait a few minutes — OCR verification is usually fast but can queue.",
    ],
    warnings: [
      "Make sure the name on the verification matches your card exactly — middle names count.",
      "Don't attempt verification more than 4–5 times in quick succession. Repeated failures can trigger a temporary lockout.",
      "The photo page is the one with your face and details. Not the visa page, not the back cover.",
    ],
    relatedSlugs: ["account-restricted-verify", "link-foreign-card"],
    lastVerified: "2026-10",
  },
  {
    slug: "payment-declined",
    question: "Payment scan works but gets declined — why?",
    category: "payment-failed",
    shortAnswer:
      "Usually your issuing bank blocking the transaction, not the app. Call your bank before traveling to enable cross-border transactions and 3D Secure.",
    steps: [
      "Read the error message carefully: 'declined by bank' → call your bank. 'Verification needed' → re-link the card. 'Account restricted' → see the restriction guide.",
      "Call your bank's international number and ask them to enable: cross-border transactions, online transactions, 3D Secure.",
      "Turn off VPN — some banks flag VPN-assisted transactions as fraud.",
      "For amounts over ¥200, a ~3% fee applies. Some banks decline if they classify this as a cash advance — confirm transaction type with your bank.",
      "Try linking a second card as backup and test with that.",
    ],
    warnings: [
      "Don't retry the same failed payment more than 2–3 times. Repeated failures can trigger your bank's fraud protection and lock the card temporarily.",
      "American Express often fails — switch to Visa or Mastercard.",
    ],
    relatedSlugs: ["link-foreign-card", "fees-and-limits"],
    lastVerified: "2026-10",
  },
  {
    slug: "account-restricted-sudden",
    question: "Alipay/WeChat suddenly says my account is restricted — what do I do?",
    category: "account-restricted",
    shortAnswer:
      "Stop retrying payments immediately. Look for an in-app verification prompt, complete it if present. If told to wait, wait the full period without attempting any payment.",
    steps: [
      "Stop all payment attempts right now — more failures extend the restriction period.",
      "Open the app and look for a banner or notification. It will usually say either 'verify identity' or 'wait X hours'.",
      "If verification is required: re-upload your passport photo (follow the clean-photo technique — flat surface, no glare).",
      "If a wait is required: wait the full stated period. Do not try to make payments, do not unlink and relink cards.",
      "After the restriction lifts, make one small test payment before relying on it.",
      "If the restriction doesn't lift after 48 hours, contact support via in-app help or via Twitter/X (@AlipayGlobal or @WeChatPay_EN).",
    ],
    warnings: [
      "Repeatedly attempting restricted payments is the #1 way to turn a 24-hour restriction into a 7-day restriction.",
      "Don't unlink and relink your card during a restriction — it looks like fraud.",
    ],
    relatedSlugs: ["account-restricted-verify", "alternatives-to-apps"],
    lastVerified: "2026-10",
  },
  {
    slug: "account-restricted-verify",
    question: "Alipay is asking me to verify my identity again — is this normal?",
    category: "account-restricted",
    shortAnswer:
      "Yes, this is normal for tourist accounts. It's a security check, not a ban. Complete the re-verification with a clean passport photo and you'll be back to normal within minutes to a few hours.",
    steps: [
      "Tap the verification prompt in the app.",
      "Re-upload your passport photo page: flat on dark surface, no glare, all corners visible.",
      "Submit and wait. Verification usually completes in minutes.",
      "Do not attempt payments while verification is pending.",
      "If it fails: try a different lighting setup (indirect daylight is most reliable), and make sure the name matches your linked card exactly.",
    ],
    relatedSlugs: ["passport-verification-failed", "account-restricted-sudden"],
    lastVerified: "2026-10",
  },
  {
    slug: "fees-and-limits",
    question: "What are the fees and limits for foreign cards?",
    category: "fees-limits",
    shortAnswer:
      "Transactions under ¥200 are free. Over ¥200, a ~3% service fee applies. Annual top-up limit is ¥50,000. You cannot transfer money to individuals or send red packets with a foreign card.",
    steps: [
      "For small purchases (food, transport, small shops): no fee if under ¥200 per transaction.",
      "For larger purchases (hotels, experiences): expect a ~3% fee on the amount above ¥200. Budget for it.",
      "Maximum single transaction: ¥5,000 (around $700 USD).",
      "Annual top-up limit: ¥50,000 for tourist accounts.",
      "Cannot do: P2P transfers to individuals, red packets (hongbao), splitting bills with the app's native feature.",
    ],
    warnings: [
      "Fees are charged by Alipay/WeChat, not your bank. Your bank may also add their own foreign transaction fee.",
      "The free-under-¥200 policy has been in effect since late 2023 and may change — check the app for current terms.",
    ],
    relatedSlugs: ["alternatives-to-apps"],
    lastVerified: "2026-10",
  },
  {
    slug: "vpn-warning",
    question: "Should I turn off my VPN when using Alipay or WeChat Pay?",
    category: "payment-failed",
    shortAnswer:
      "Yes. Always turn off your VPN before opening Alipay or WeChat Pay. VPNs cause login failures, app crashes, and payment declines — the apps route through Chinese servers and a VPN creates conflicts.",
    steps: [
      "Turn off VPN before opening the payment app.",
      "Make a payment.",
      "Turn VPN back on after the payment completes if you need it for other apps.",
      "If you have a VPN that runs always-on (like some corporate VPNs), contact your IT department to whitelist Alipay/WeChat.",
    ],
    warnings: [
      "VPN use in China is technically a grey area. The payment apps themselves work fine without one — you don't need a VPN to use them.",
      "If your payment app crashes immediately after opening, VPN is usually the first thing to check.",
    ],
    relatedSlugs: ["payment-declined", "account-restricted-sudden"],
    lastVerified: "2026-10",
  },
  {
    slug: "alternatives-to-apps",
    question: "What if I can't get Alipay or WeChat Pay working?",
    category: "alternatives",
    shortAnswer:
      "Bring ¥500–1000 RMB cash as a backup. Most large hotels and malls accept international cards. Convenience stores and sit-down restaurants almost always accept cash.",
    steps: [
      "Cash: exchange at the airport (rates are worse but convenient) or at a Bank of China branch. ¥500 is enough for 2–3 days of daily expenses.",
      "UnionPay: if your bank card has UnionPay (common outside the US), it's accepted at many POS terminals without a separate app setup.",
      "International card at hotels: most 3-star+ hotels accept Visa/Mastercard directly at the front desk — useful for accommodation.",
      "ATMs: Bank of China, ICBC, and China Construction Bank ATMs accept foreign Visa/Mastercard with a flat fee (~¥20–35 per withdrawal). Withdraw ¥1000–2000 at a time to minimize fees.",
      "Ask your hotel or host: they can often pay for things on your behalf and take cash reimbursement, which is common and accepted practice.",
    ],
    warnings: [
      "Street food stalls, small local restaurants, shared bikes (Meituan, Hellobike), and shared power banks usually only accept mobile payment — cash doesn't work there.",
      "Taxis increasingly prefer mobile payment but will accept cash.",
    ],
    relatedSlugs: ["fees-and-limits"],
    lastVerified: "2026-10",
  },
  {
    slug: "wechat-needs-sponsor",
    question: "WeChat is asking me to have a friend verify my registration — can I skip this?",
    category: "setup",
    shortAnswer:
      "You can't skip it, but you don't need to know someone in China beforehand. Ask your hotel front desk staff, a guide, or post in a travel forum — most people are happy to scan your code.",
    steps: [
      "When WeChat shows the 'invite a friend' screen, tap 'Ask a Friend to Verify'.",
      "You'll get a QR code with a 1-hour expiry.",
      "Ask any WeChat user to scan it — hotel staff are the most reliable option.",
      "The helper needs: a WeChat account with WeChat Pay enabled, account older than 6 months.",
      "After they scan and confirm, your WeChat registration completes and you can set up WeChat Pay.",
    ],
    warnings: [
      "The QR code expires in 1 hour — have someone ready before generating it.",
      "If WeChat asks for a sponsor, Alipay usually doesn't — consider setting up Alipay first.",
    ],
    relatedSlugs: ["alipay-or-wechat-pay", "alternatives-to-apps"],
    lastVerified: "2026-10",
  },
  {
    slug: "personal-vs-merchant-qr",
    question: "What's the difference between a personal QR code and a merchant QR?",
    category: "payment-failed",
    shortAnswer:
      "Merchant codes let anyone pay them (including you with a foreign card). Personal codes are for friends transferring money — you cannot pay a person's personal code with a foreign-card tourist account.",
    steps: [
      "To pay at a shop, stall, or restaurant: open Alipay → tap 'Scan' → point at their QR code.",
      "If you see a QR printed on paper or displayed on a screen at a business, it's usually a merchant code — safe to scan.",
      "If someone shows you their phone screen with a QR saying 'receive money', that's a personal code. You can't pay this with a tourist-mode foreign card.",
      "For person-to-person payments (splitting costs with a friend in China): use cash, or ask them to use a bank transfer app instead.",
    ],
    warnings: [
      "Some small stalls use personal codes for collection — if you scan and it says 'personal account' or shows a person's name, your payment may fail in tourist mode.",
      "Cash is the cleanest option for paying individuals.",
    ],
    relatedSlugs: ["fees-and-limits", "alternatives-to-apps"],
    lastVerified: "2026-10",
  },
];
