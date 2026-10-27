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
      "Visa and Mastercard from most major banks work. The official visitor guide also lists JCB, Diners Club, and Discover; American Express is not on that list. The card must have 3D Secure enabled.",
    steps: [
      "Use a Visa or Mastercard from a major bank (Chase, HSBC, Barclays, Citibank, Standard Chartered, etc.).",
      "Before linking: enable 3D Secure (Verified by Visa / Mastercard ID Check) through your bank's app or website.",
      "Also enable international/online transactions if your bank has that setting.",
      "In Alipay: Me → Bank Cards → Add Card. In WeChat: Me → Services → Wallet → Bank Cards → Add Card.",
      "If rejected, try a different Visa/Mastercard — success is often card-specific, not account-specific.",
    ],
    warnings: [
      "American Express is not on the official visitor guide's supported card list — check in the app before relying on it.",
      "Prepaid travel cards may be rejected — use a regular bank-issued debit or credit card.",
      "If your card is rejected, try a different Visa or Mastercard card if you have one.",
    ],
    relatedSlugs: ["alipay-or-wechat-pay", "payment-declined"],
    lastVerified: "2026-10",
  },
  {
    slug: "passport-verification-failed",
    question: "My passport verification keeps failing — what am I doing wrong?",
    category: "verification",
    shortAnswer:
      "Usually a photo quality issue. Glare on the passport laminate is a common cause. Take the photo on a dark surface in even, indirect light.",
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
      "Avoid repeated verification attempts in quick succession — repeated failures can trigger a temporary lockout.",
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
      "For amounts over ¥200, a 3% fee applies. Some banks decline if they classify this as a cash advance — confirm transaction type with your bank.",
      "Try linking a second card as backup and test with that.",
    ],
    warnings: [
      "Avoid retrying the same failed payment repeatedly — repeated failures can trigger your bank's fraud protection and lock the card temporarily.",
      "American Express is not on the official supported card list — switch to Visa or Mastercard.",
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
      "If the restriction doesn't lift after the stated period, contact support via in-app help or via Twitter/X (@AlipayGlobal or @WeChatPay_EN).",
    ],
    warnings: [
      "Repeatedly attempting restricted payments can extend or deepen the restriction — stop all payment attempts until it lifts.",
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
      "If it fails: try a different lighting setup (indirect daylight works well), and make sure the name matches your linked card exactly.",
    ],
    relatedSlugs: ["passport-verification-failed", "account-restricted-sudden"],
    lastVerified: "2026-10",
  },
  {
    slug: "fees-and-limits",
    question: "What are the fees and limits for foreign cards?",
    category: "fees-limits",
    shortAnswer:
      "Payments of ¥200 or less are free. Over ¥200, a 3% fee applies to the entire transaction amount (not just the excess). For foreign nationals the regulator-set limits are US$5,000 per transaction and US$50,000 per year; the limit shown in your own app can be lower. You cannot transfer money to individuals or send red packets with a foreign card.",
    steps: [
      "For small purchases (food, transport, small shops): no fee if the transaction is ¥200 or less.",
      "For larger purchases: 3% is charged on the full amount, not just the part over ¥200. Example: ¥250 payment → ¥7.50 fee. ¥400 payment → ¥12 fee.",
      "Limits for foreign nationals: US$5,000 per transaction and US$50,000 per year (People's Bank of China, March 2024). The limit shown in your own app depends on how your account is verified.",
      "Cannot do with foreign cards: P2P transfers to individuals, red packets (hongbao), in-app balance top-up.",
    ],
    warnings: [
      "Fees are charged by Alipay/WeChat, not your bank. Your bank may also add their own foreign transaction fee.",
      "Fee rules can change — check the app for current terms.",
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
      "If your payment app crashes immediately after opening, VPN is often the first thing to check.",
    ],
    relatedSlugs: ["payment-declined", "account-restricted-sudden"],
    lastVerified: "2026-10",
  },
  {
    slug: "alternatives-to-apps",
    question: "What if I can't get Alipay or WeChat Pay working?",
    category: "alternatives",
    shortAnswer:
      "Bring some RMB cash as a backup. Most large hotels and malls accept international cards. Convenience stores and sit-down restaurants generally accept cash.",
    steps: [
      "Cash: exchange at the airport (rates are worse but convenient) or at a Bank of China branch.",
      "UnionPay: if your bank card has UnionPay (common outside the US), it's accepted at many POS terminals without a separate app setup.",
      "International card at hotels: most 3-star+ hotels accept Visa/Mastercard directly at the front desk — useful for accommodation.",
      "ATMs: Bank of China, ICBC, and China Construction Bank ATMs accept foreign Visa/Mastercard and the fee is set by your card-issuing bank. Bank of China limits a single foreign-card ATM withdrawal to ¥3,000.",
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
      "Ask any WeChat user to scan it — hotel staff are often willing to help.",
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
    slug: "card-binding-failed",
    question: "My card keeps getting rejected when I try to link it — what's wrong?",
    category: "setup",
    shortAnswer:
      "Usually either 3D Secure isn't enabled, or your bank is blocking international online transactions. Call your bank before you travel and specifically mention Alipay and WeChat Pay.",
    steps: [
      "Enable 3D Secure on your card first. In most banking apps: Security Settings → Verified by Visa / Mastercard ID Check → turn on.",
      "Also enable 'international transactions' and 'online transactions' if your bank has those as separate toggles.",
      "Call your bank and say: 'I'll be using this card on Alipay and WeChat Pay in China — please enable cross-border and online use.'",
      "Try a physical debit or credit card rather than a virtual card — virtual cards (Apple Pay, Google Pay, bank-generated virtual numbers) are often rejected.",
      "If Visa fails, try Mastercard and vice versa — acceptance is sometimes card-network-specific, not just bank-specific.",
      "If your main bank card doesn't work, try a different Visa or Mastercard if you have one.",
    ],
    warnings: [
      "American Express is not on the official visitor guide's supported card list — check in the app before relying on it.",
      "Prepaid travel cards may be rejected — use a regular bank-issued card.",
      "Visa and Mastercard are the most widely supported; the official visitor guide also lists JCB, Diners Club, and Discover.",
      "Name on the card must match your passport name exactly (including middle names). Mismatch = rejection.",
    ],
    relatedSlugs: ["link-foreign-card", "passport-verification-failed", "fees-and-limits"],
    lastVerified: "2026-10",
  },
  {
    slug: "gdpr-face-scan-blocked",
    question: "Alipay won't let me do face verification — it only offers to bind a Chinese bank card",
    category: "verification",
    shortAnswer:
      "This happens in Europe and some other regions where GDPR blocks biometric face scanning. You have a few workarounds: verify after you land in China, temporarily use a non-GDPR network, or contact Alipay support for manual review.",
    steps: [
      "Confirm the issue: if Alipay shows only 'Bind a Chinese bank card' during identity verification and no face-scan option, GDPR blocking is the likely cause.",
      "Option 1 (easiest): Skip verification for now and complete it after arriving in China, where the face-scan option becomes available.",
      "Option 2: Use mobile data instead of Wi-Fi during verification — some carriers' data routing avoids the GDPR block even in Europe.",
      "Option 3: Connect to a VPN set to a non-GDPR country (e.g., Singapore, Japan, South Korea) just for the verification step, then turn it off immediately after. Note: VPN use is your own responsibility.",
      "Option 4: Contact Alipay support via in-app chat and explain the situation. Manual document review is available and sometimes granted.",
      "Once verified, your account works fully — you don't need to repeat this process.",
    ],
    warnings: [
      "Don't leave verification to the last minute — if you land with an unverified account, your spending limit may be restricted.",
      "Verify before your trip if at all possible. The GDPR workaround via VPN is a grey area — use at your own discretion.",
      "WeChat Pay has the same GDPR limitation in Europe. The same workarounds apply.",
    ],
    relatedSlugs: ["passport-verification-failed", "card-binding-failed", "fees-and-limits"],
    lastVerified: "2026-10",
  },
  {
    slug: "sms-code-not-arriving",
    question: "I never receive the SMS verification code — how do I register?",
    category: "setup",
    shortAnswer:
      "Common causes include: your number doesn't support international SMS, you used a VoIP/virtual number, or there's carrier filtering. Switch to your physical SIM on cellular data and retry.",
    steps: [
      "Make sure you're using a real physical SIM card — VoIP numbers (Google Voice, Skype, TextNow, etc.) are blocked by both Alipay and WeChat.",
      "Turn off Wi-Fi and use cellular data instead during registration — some home routers block or delay international SMS-linked flows.",
      "Check that your mobile plan includes international SMS reception. Most do by default, but some MVNOs and budget plans don't.",
      "Wait up to 5 minutes before re-requesting — sending too many OTP requests in quick succession can trigger a cooldown block.",
      "Try a different phone number (a family member's, a friend's) to register, then change the number later from within the app's settings.",
      "If registering WeChat: some regions require you to use a number that hasn't been used on WeChat before. Try a different number if yours was previously registered.",
    ],
    warnings: [
      "Do not use a virtual or VoIP number — accounts registered with them are often later suspended.",
      "eSIM numbers work fine for receiving SMS in most cases, but a few carriers have issues — if yours fails, swap to a physical SIM.",
      "If you're in Europe and your number format includes a country code prefix, make sure you enter it exactly as required (e.g., +44 for UK, not 0044).",
    ],
    relatedSlugs: ["alipay-or-wechat-pay", "wechat-needs-sponsor", "gdpr-face-scan-blocked"],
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
