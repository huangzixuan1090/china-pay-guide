export interface FaqItem {
  slug: string;
  question: string;
  category: string;
  shortAnswer: string;
  steps?: string[];
  warnings?: string[];
  relatedSlugs?: string[];
  lastVerified: string;
  sources?: { label: string; url: string }[];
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
    question: "Alipay keeps asking you to verify your identity — what to do",
    category: "account-restricted",
    shortAnswer:
      "When the app asks you to verify your identity, re-upload your passport as prompted, wait for the result in the app, and do not try to pay until verification completes.",
    steps: [
      "Tap the verification prompt in the app.",
      "Re-upload your passport photo page: flat on dark surface, no glare, all corners visible.",
      "Submit and wait for the result in the app.",
      "Do not attempt payments while verification is pending.",
      "If it fails: try a different lighting setup (indirect daylight works well), and make sure the name matches your linked card exactly.",
    ],
    relatedSlugs: ["passport-verification-failed", "account-restricted-sudden"],
    lastVerified: "2026-11-14",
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
      "Limits for foreign nationals: US$5,000 per transaction and US$50,000 per year. The limit shown in your own app can be lower depending on how your account is verified.",
      "Cannot do with foreign cards: P2P transfers to individuals, red packets (hongbao), in-app balance top-up.",
    ],
    warnings: [
      "Fees are charged by Alipay/WeChat, not your bank. Your bank may also add their own foreign transaction fee.",
      "Fee rules can change — check the app for current terms.",
    ],
    relatedSlugs: ["alternatives-to-apps"],
    lastVerified: "2026-11-14",
    sources: [
      {
        label: "Beijing municipal government (Xinhua), 29 Apr 2024",
        url: "https://english.beijing.gov.cn/specials/paymentservices/news/202404/t20240429_3645653.html",
      },
      {
        label: "National Immigration Administration visitor guide, 12 Nov 2024",
        url: "http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html",
      },
      {
        label: "WeChat Help Center: How to Set Up International Cards for Weixin Pay",
        url: "https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay",
      },
      {
        label: "Alipay+ (transfers and red packets)",
        url: "https://www.alipayplus.com/pay-in-the-chinese-mainland/",
      },
    ],
  },
  {
    slug: "vpn-warning",
    question: "Should I turn off my VPN when using Alipay or WeChat Pay?",
    category: "payment-failed",
    shortAnswer:
      "Consider turning your VPN off before you open Alipay or WeChat Pay. We have not found an official English source that explains how these apps behave when a VPN is on, so treat this as a precaution rather than a proven cause of failures.",
    steps: [
      "If a VPN is running, turn it off before opening the payment app.",
      "Make the payment, then turn the VPN back on afterward if you still need it for other apps.",
      "If you use an always-on VPN (for example a work VPN) and cannot turn it off, check with the provider whether the payment apps can be excluded.",
    ],
    warnings: [
      "This is a precaution. It is not a claim that a VPN will cause a login failure, a crash, or a declined payment.",
    ],
    relatedSlugs: ["payment-declined", "account-restricted-sudden"],
    lastVerified: "2026-11-14",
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
      "Asking a nearby friend or another WeChat user to scan a QR code is one official option, not the only one. If no one is available to assist, WeChat also lets you verify with a bank card or by activating WeChat Pay.",
    steps: [
      "If prompted, invite a nearby friend or another WeChat user to scan your registration QR code with their WeChat.",
      "WeChat says assistance results can vary by the invited user's country or region, so follow the on-screen prompts if a helper's scan doesn't work.",
      "If no WeChat user is available to assist, tap 'Verify via Payment Card', follow the on-screen instructions, and complete any authentication to finish registration.",
      "Alternatively, tap 'Verify and Activate WeChat Pay', follow the on-screen instructions, complete any authentication, and set a payment password to finish registration.",
      "Use only the official WeChat app, disconnect from any VPN during registration, and note that each mobile number can create only one WeChat account.",
      "If security verification blocks sign-up, use the sign-up failure form in the WeChat Help Center; WeChat says it will follow up within three working days.",
    ],
    warnings: [
      "Use only the official WeChat app and disconnect from any VPN during registration.",
    ],
    relatedSlugs: ["alipay-or-wechat-pay", "alternatives-to-apps"],
    lastVerified: "2026-11-21",
    sources: [
      {
        label: "WeChat Help Center: How do I sign up for WeChat and assistance registration?",
        url: "https://cs.help.wechat.com/hc/en-us/articles/11900776953999-How-do-I-sign-up-for-WeChat-and-assistance-registration",
      },
    ],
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
    question: "Verification only shows \"Bind a Chinese bank card\"? No face-scan option",
    category: "verification",
    shortAnswer:
      "During identity verification, Alipay may show only an option to bind a Chinese bank card, with no face-scan option on the screen. If you do not have a Chinese bank card, you cannot complete that option. Use in-app help to ask about other methods, and follow the on-screen prompts.",
    steps: [
      "Look at the verification screen and note every option it actually offers.",
      "If the only option is to bind a Chinese bank card and you do not have one, you cannot finish verification through that path.",
      "Open the in-app Help Center or Contact Us and ask whether another verification method is available. Follow the on-screen prompts.",
      "Do not try to make payments until verification is complete, if the app requires it.",
    ],
    relatedSlugs: ["passport-verification-failed", "card-binding-failed", "fees-and-limits"],
    lastVerified: "2026-11-14",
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
