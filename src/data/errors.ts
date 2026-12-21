import type { Source } from "@/data/types";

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
  metaDescription?: string;
  sources?: Source[];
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
      "This message points to your card issuer: the bank declined the transaction. Contact the bank to find out why and ask it to approve the payment.",
    steps: [
      "Call your bank (the number is on the back of your card). Say: 'I'm traveling in China, please approve the Alipay/WeChat transaction.'",
      "If the bank removes the block, try the payment again.",
      "If the bank says it did not block the payment, check that 3D Secure (Verified by Visa / Mastercard ID Check) is turned on for the card, if your bank offers it.",
      "Check the amount against the official limits for international cards: US$5,000 per transaction and US$50,000 per year.",
      "Link a different international card and retry.",
    ],
    relatedSlugs: ["3d-secure-failed", "name-mismatch", "insufficient-funds-foreign"],
    lastVerified: "2026-12-11",
    metaDescription: "\"Payment declined by bank\" on Alipay or WeChat Pay means your card issuer declined it. Call the bank, check official limits, or try another card.",
    sources: [
      { label: "National Immigration Administration visitor guide, 12 Nov 2024", url: "http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" },
      { label: "Shanghai Municipal Government: How to use mobile payments in Shanghai, 20 Sep 2026", url: "https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html" },
    ],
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
      "Retry the payment — when the bank's verification screen pops up (OTP by SMS or in-app approve), complete it promptly.",
      "If your bank's 3D Secure is via a separate authenticator app, make sure that app is installed and logged in before paying.",
      "Cards with weak 3DS implementation (some prepaid, some credit-union cards) may fail repeatedly — switch to a major-bank Visa/Mastercard.",
    ],
    relatedSlugs: ["payment-declined-by-bank", "card-binding-failed", "name-mismatch"],
    lastVerified: "2026-10-27",
  },
  {
    slug: "name-mismatch",
    message: "Name does not match",
    app: "both",
    category: "card-binding",
    cause:
      "The name on your bank card doesn't match the name on your passport exactly. Middle names, name order, and spacing all matter — this is often overlooked.",
    steps: [
      "Compare the card name and passport name character by character, including middle names and spaces.",
      "Alipay/WeChat compare against the passport you uploaded for verification. If your card prints 'JOHN A SMITH' but your passport says 'John Alan Smith', that's a mismatch.",
      "Re-link the card entering the name exactly as printed on the card (including abbreviations).",
      "If the card name can't be made to match (e.g. card uses initials), use a different card whose name matches your passport fully.",
    ],
    relatedSlugs: ["passport-verification-failed", "card-binding-failed", "3d-secure-failed"],
    lastVerified: "2026-10-27",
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
      "Cards that have been reported to miscode: some Capital One, Discover, and certain US credit-union cards. Debit cards and major-bank cards tend to code correctly as purchase.",
      "For amounts over ¥200, the 3% service fee is added — some banks decline the combined amount against a purchase limit. Confirm your card's foreign-spend limit with the bank.",
      "Use a debit card or a different credit card if your bank won't reclassify.",
    ],
    relatedSlugs: ["payment-declined-by-bank", "fees-and-limits"],
    lastVerified: "2026-10-27",
  },
  {
    slug: "verification-needed-relink",
    message: "Verification needed — please re-link your card",
    app: "both",
    category: "verification",
    cause:
      "The app is asking you to re-link your card. We have not found an official English source that explains why this message appears. Re-adding the card follows the standard card-linking steps in the app.",
    steps: [
      "Open Alipay → Me → Bank Cards (or WeChat → Me → Services → Wallet → Bank Cards).",
      "Select the affected card and remove or unlink it.",
      "Add the same card again and follow the on-screen prompts.",
      "If your bank or the app shows a verification prompt (for example a 3D Secure / Verified by Visa / Mastercard ID Check step, if your bank offers 3D Secure), complete it promptly.",
      "If the app also asks you to re-verify your identity, follow that prompt first (see the identity re-verify guide).",
      "Test with a small payment before relying on the card.",
    ],
    relatedSlugs: ["3d-secure-failed", "passport-verification-failed", "account-restricted-verify"],
    lastVerified: "2026-10-27",
  },
  {
    slug: "account-restricted-24h",
    message: "Account restricted — try again in 24 hours",
    app: "both",
    category: "restricted",
    cause:
      "If Alipay or WeChat shows your account is restricted and asks you to try again in 24 hours, or after another period shown in the app, stop retrying payments, read the in-app message, and follow it. We have not found an official English source that explains what triggers this message.",
    steps: [
      "Stop retrying payments and read the banner or notification in the app.",
      "If it tells you to wait — the message may say \"try again in 24 hours\" or show another period — wait the time shown and do not try to pay until the app says you can.",
      "After it lifts, make one small test payment before relying on it.",
      "If it does not lift after the stated period, contact Alipay or WeChat support through the in-app help center.",
    ],
    relatedSlugs: ["account-restricted-sudden", "vpn-payment-fail", "alternatives-to-apps"],
    lastVerified: "2026-12-04",
  },
  {
    slug: "account-restricted-verify",
    message: "Please verify your identity",
    app: "both",
    category: "restricted",
    cause:
      "If Alipay or WeChat asks you to verify your identity, follow the prompt in the app. We have not found an official English source that explains what triggers this request or how long it takes. WeChat's Help Center says that if you use your passport for identity verification when setting up Weixin Pay, you will be asked to upload a copy of it.",
    steps: [
      "Tap the verification prompt in the app and upload what it asks for.",
      "If it asks for your passport, photograph the page it requests so the whole page is visible and the text is readable.",
      "Submit and wait for the result in the app.",
      "Do not try to make payments until the app shows that verification is complete.",
      "If verification keeps failing, contact Alipay or WeChat support through the in-app help center.",
    ],
    relatedSlugs: ["passport-verification-failed", "account-restricted-sudden", "account-restricted-24h"],
    lastVerified: "2026-12-11",
    metaDescription: "\"Please verify your identity\" on Alipay or WeChat Pay? Follow the in-app prompt, wait for the result, and don't pay until verification completes.",
    sources: [
      { label: "WeChat Help Center: How to Set Up International Cards for Weixin Pay", url: "https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay" },
    ],
  },
  {
    slug: "vpn-payment-fail",
    message: "Payment fails only when VPN is on",
    app: "both",
    category: "declined",
    cause:
      "We have not found an official English source that says a VPN causes Alipay or WeChat Pay payments to fail. WeChat's Help Center does ask users to disconnect from any VPN during WeChat registration. If a payment fails only while your VPN is on, turning the VPN off is a reasonable precaution.",
    steps: [
      "Turn the VPN off, then open Alipay or WeChat Pay and retry the payment.",
      "Turn the VPN back on afterward if you need it for other apps.",
      "If the payment still fails with the VPN off, read the error message in the app and follow it.",
      "If the message says your bank declined the payment, contact your card issuer.",
    ],
    relatedSlugs: ["vpn-warning", "account-restricted-24h", "payment-declined-by-bank"],
    lastVerified: "2026-12-11",
    metaDescription: "Payment failing only when your VPN is on? No official source links VPNs to payment failures, but WeChat asks users to disconnect VPNs at sign-up.",
    sources: [
      { label: "WeChat Help Center: How do I sign up for WeChat and assistance registration?", url: "https://cs.help.wechat.com/hc/en-us/articles/11900776953999-How-do-I-sign-up-for-WeChat-and-assistance-registration" },
    ],
  },
  {
    slug: "card-binding-failed",
    message: "Can't link card — rejected",
    app: "both",
    category: "card-binding",
    cause:
      "Linking an international card needs authorization from your issuing bank, and some issuing banks may reject the binding request, according to the National Immigration Administration's visitor guide. Shanghai's official guide adds that whether a card can be linked may also depend on the card network and the issuing bank.",
    steps: [
      "Contact your issuing bank's customer service and ask them to approve the binding request for Alipay or WeChat Pay, as the official visitor guide advises.",
      "If your bank has settings for online or international use, or for 3D Secure (Verified by Visa / Mastercard ID Check), check that they are turned on.",
      "Enter your card details exactly as printed on the card.",
      "Check the card network. Shanghai's official guide lists Visa, Mastercard, American Express, JCB, Discover, and Diners Club International among the international card networks supported by Weixin Pay.",
      "If your main card is rejected, try a different international card if you have one.",
    ],
    relatedSlugs: ["3d-secure-failed", "name-mismatch", "link-foreign-card"],
    lastVerified: "2026-12-11",
    metaDescription: "Card rejected when linking to Alipay or WeChat Pay? Binding needs your issuing bank's authorization, and some banks may reject it. Contact the bank.",
    sources: [
      { label: "National Immigration Administration visitor guide, 12 Nov 2024", url: "http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" },
      { label: "Shanghai Municipal Government: How to use mobile payments in Shanghai, 20 Sep 2026", url: "https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html" },
    ],
  },
];
