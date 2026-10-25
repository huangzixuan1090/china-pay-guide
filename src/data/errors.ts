export interface ErrorEntry {
  slug: string;
  errorCode?: string;
  message: string;
  app: "alipay" | "wechat" | "both";
  category: string;
  cause: string;
  steps: string[];
  relatedSlugs?: string[];
  lastVerified: string;
}

export const ERROR_CATEGORIES = [
  { key: "declined", label: "Payment Declined" },
  { key: "verification", label: "Verification" },
  { key: "restricted", label: "Account Restricted" },
  { key: "card-binding", label: "Card Binding" },
] as const;

export const errorEntries: ErrorEntry[] = [
  {
    slug: "payment-declined-by-bank",
    message: "Payment declined by bank",
    app: "both",
    category: "declined",
    cause:
      "Your issuing bank blocked the cross-border transaction, not Alipay or WeChat. Banks routinely decline the first foreign-card transaction on Alipay/WeChat as a fraud safeguard — especially the first one from a new country.",
    steps: [
      "Call your bank's fraud line (number is on the back of your card). Say: 'I'm traveling in China, please approve the Alipay/WeChat transaction.'",
      "Most banks lift the block instantly once you confirm it's you. Try the payment again right after.",
      "If the bank confirms they didn't block it, check whether your card has 3D Secure enabled — a failed 3DS check shows the same 'declined' message.",
      "Link a different Visa or Mastercard and retry. Acceptance is often card-specific, not account-specific.",
    ],
    relatedSlugs: ["3d-secure-failed", "name-mismatch", "insufficient-funds-foreign"],
    lastVerified: "2026-10",
  },
  {
    slug: "3d-secure-failed",
    message: "3D Secure verification failed",
    app: "both",
    category: "declined",
    cause:
      "The 3D Secure (Verified by Visa / Mastercard ID Check) step didn't complete. Either it's not enabled on the card, your bank's 3DS server timed out, or you dismissed the bank's OTP/SMS prompt.",
    steps: [
      "Enable 3D Secure in your bank's app: usually Security → Verified by Visa / Mastercard ID Check → turn on.",
      "Retry the payment — when the bank's verification screen pops up (OTP by SMS or in-app approve), complete it within 60 seconds.",
      "If your bank's 3D Secure is via a separate authenticator app, make sure that app is installed and logged in before paying.",
      "Cards with weak 3DS implementation (some prepaid, some credit-union cards) fail repeatedly — switch to a major-bank Visa/Mastercard or Wise/Revolut.",
    ],
    relatedSlugs: ["payment-declined-by-bank", "card-binding-failed", "name-mismatch"],
    lastVerified: "2026-10",
  },
  {
    slug: "name-mismatch",
    message: "Name does not match",
    app: "both",
    category: "card-binding",
    cause:
      "The name on your bank card doesn't match the name on your passport exactly. This is one of the most common and most overlooked failure points — middle names, name order, and spacing all matter.",
    steps: [
      "Compare the card name and passport name character by character, including middle names and spaces.",
      "Alipay/WeChat compare against the passport you uploaded for verification. If your card prints 'JOHN A SMITH' but your passport says 'John Alan Smith', that's a mismatch.",
      "Re-link the card entering the name exactly as printed on the card (including abbreviations).",
      "If the card name can't be made to match (e.g. card uses initials), use a different card whose name matches your passport fully.",
    ],
    relatedSlugs: ["passport-verification-failed", "card-binding-failed", "3d-secure-failed"],
    lastVerified: "2026-10",
  },
  {
    slug: "insufficient-funds-foreign",
    message: "Insufficient funds / cash advance declined",
    app: "both",
    category: "declined",
    cause:
      "Your bank classified the Alipay/WeChat transaction as a cash advance (not a purchase). Cash advances trigger immediate fees, a separate lower limit, and often a hard decline if cash-advance is disabled on your card.",
    steps: [
      "Call your bank and ask how they code Alipay/WeChat foreign-card transactions. If they treat it as cash advance, ask them to reclassify or enable cash advance.",
      "Cards that commonly miscode: some Capital One, Discover, and certain US credit-union cards. Debit cards and Chase/Amex-Visa usually code correctly as purchase.",
      "For amounts over ¥200, the 3% service fee is added — some banks decline the combined amount against a purchase limit. Confirm your card's foreign-spend limit with the bank.",
      "Use a debit card or a different credit card if your bank won't reclassify.",
    ],
    relatedSlugs: ["payment-declined-by-bank", "fees-and-limits"],
    lastVerified: "2026-10",
  },
  {
    slug: "verification-needed-relink",
    message: "Verification needed — please re-link your card",
    app: "both",
    category: "verification",
    cause:
      "The app lost the verified link between your card and your identity — usually after an app update, a card reissue, or a security re-check. You need to re-link the card (which re-runs 3D Secure).",
    steps: [
      "Open Alipay → Me → Bank Cards (or WeChat → Me → Services → Wallet → Bank Cards).",
      "Tap the affected card → Remove / Unlink.",
      "Re-add the same card. The 3D Secure prompt will reappear — complete it.",
      "Make sure your passport verification is still valid. If the app also asks to re-verify identity, do that first (see the identity re-verify guide).",
      "Test with a small payment (under ¥20) before relying on it.",
    ],
    relatedSlugs: ["3d-secure-failed", "passport-verification-failed", "account-restricted-verify"],
    lastVerified: "2026-10",
  },
  {
    slug: "account-restricted-24h",
    message: "Account restricted — try again in 24 hours",
    app: "both",
    category: "restricted",
    cause:
      "Risk control flagged your account — usually from rapid repeated failed payments, VPN use during a transaction, or login from an unusual location. The restriction is temporary and reverses itself if you stop triggering it.",
    steps: [
      "STOP all payment attempts immediately. Every failed retry extends or deepens the restriction.",
      "Turn off your VPN completely — VPN during payment is a top trigger for risk control.",
      "Do not unlink/relink cards or switch cards repeatedly during the restriction — it looks like fraud.",
      "Wait the full stated period (usually 24 hours) without making any payment.",
      "When it lifts, make one small test payment first. If it works, your account is fully back.",
      "If 48 hours pass with no change, contact support via in-app help (China business hours) or message @AlipayGlobal / @WeChatPay on X.",
    ],
    relatedSlugs: ["account-restricted-sudden", "vpn-payment-fail", "alternatives-to-apps"],
    lastVerified: "2026-10",
  },
  {
    slug: "account-restricted-verify",
    message: "Please verify your identity",
    app: "both",
    category: "restricted",
    cause:
      "A routine security check — the app wants a fresh passport upload to confirm you're the account holder. Not a ban. Triggers after a few days of use, a flagged transaction, or login from a new device.",
    steps: [
      "Tap the verification prompt and re-upload your passport photo page.",
      "Use the clean-photo technique: passport flat on a dark matte surface, even indirect light, no glare on the laminate, all four corners visible, sharp text.",
      "Make sure the name matches your linked card exactly.",
      "Submit and wait — usually completes in minutes, occasionally a few hours. Do not make payments while pending.",
      "If it fails repeatedly, change the light angle to kill glare — that's the #1 cause of repeated failures.",
    ],
    relatedSlugs: ["passport-verification-failed", "account-restricted-sudden", "account-restricted-24h"],
    lastVerified: "2026-10",
  },
  {
    slug: "chinese-bank-card-required",
    message: "This requires a Chinese bank card",
    app: "both",
    category: "restricted",
    cause:
      "You tried to do something foreign-card tourist mode can't do: P2P transfer to a person, red packet (hongbao), in-app balance top-up, or paying a personal (non-merchant) QR code. These require a Chinese bank account by design.",
    steps: [
      "Pay the person in cash instead — P2P transfers aren't possible with a foreign card.",
      "If paying a small vendor, ask if they have a merchant/business QR code (most do). Merchant codes work with foreign cards; personal codes don't.",
      "Skip red packets — they're a social feature, not a payment necessity.",
      "For everything else (retail, food, transport, hotels), your foreign card works fine — keep using it.",
    ],
    relatedSlugs: ["personal-vs-merchant-qr", "fees-and-limits", "alternatives-to-apps"],
    lastVerified: "2026-10",
  },
  {
    slug: "vpn-payment-fail",
    message: "Payment fails only when VPN is on",
    app: "both",
    category: "declined",
    cause:
      "Alipay and WeChat route through Chinese servers. A VPN adds a foreign hop that trips risk control, fails location checks, and makes banks flag the transaction as fraud. This is one of the single most common avoidable payment failures.",
    steps: [
      "Turn the VPN completely off before opening Alipay or WeChat Pay.",
      "Make the payment with the VPN off. The apps work fine on Chinese networks without a VPN — the Great Firewall does not block payment apps.",
      "Turn the VPN back on afterward if you need it for other apps.",
      "If you have an always-on corporate VPN, ask IT to whitelist alipay.com / weixin.qq.com, or disconnect during payments.",
      "If the app crashes on open, VPN is the first thing to check.",
    ],
    relatedSlugs: ["vpn-warning", "account-restricted-24h", "payment-declined-by-bank"],
    lastVerified: "2026-10",
  },
  {
    slug: "card-binding-failed",
    message: "Can't link card — rejected",
    app: "both",
    category: "card-binding",
    cause:
      "Card linking rejects the card before you ever get to pay. Most often 3D Secure isn't enabled, the bank blocks international/online use, or the card type isn't supported (Amex, prepaid, virtual cards).",
    steps: [
      "Enable 3D Secure (Verified by Visa / Mastercard ID Check) in your bank app first — this is the #1 hidden cause.",
      "Call your bank: enable 'international transactions' and 'online transactions', and mention you'll use it on Alipay/WeChat in China.",
      "Use a physical Visa or Mastercard, not a virtual card (Apple Pay numbers, Google Pay, bank-generated virtual numbers fail).",
      "American Express, JCB, Discover, and prepaid travel cards (Travelex) frequently fail — switch to Visa/Mastercard.",
      "Wise (Mastercard) and Revolut (Visa/Mastercard) are reliable fallbacks if your main bank card rejects.",
    ],
    relatedSlugs: ["3d-secure-failed", "name-mismatch", "link-foreign-card"],
    lastVerified: "2026-10",
  },
];
