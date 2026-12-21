import type { Source } from "@/data/types";

export interface FaqItem {
  slug: string;
  question: string;
  category: string;
  shortAnswer: string;
  steps?: string[];
  warnings?: string[];
  relatedSlugs?: string[];
  relatedLinks?: { href: string; label: string }[];
  metaDescription?: string;
  lastVerified: string;
  sources?: Source[];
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
    lastVerified: "2026-10-25",
  },
  {
    slug: "link-foreign-card",
    question: "Which foreign cards work with Alipay and WeChat Pay?",
    category: "setup",
    shortAnswer:
      "Shanghai's official English guide lists Visa, Mastercard, American Express, JCB, Discover, and Diners Club International among the international card networks supported by Weixin Pay. For Alipay, it says to add an eligible international bank card, and that whether a card can be linked may also depend on the card network and the issuing bank.",
    steps: [
      "In Alipay: Me → Bank Cards, then follow the instructions to add an international card. In WeChat: Me → Services → Wallet → Bank Cards, then follow the prompts to enter your card information.",
      "Alipay+ describes international bank cards as credit or debit cards of major international card networks, issued outside the Chinese mainland.",
      "Linking needs authorization from your issuing bank, according to the National Immigration Administration's visitor guide. If the request is rejected, contact the bank's customer service.",
      "If your bank has settings for online or international use, or for 3D Secure (Verified by Visa / Mastercard ID Check), check that they are turned on.",
      "If one card is rejected, try a different international card if you have one.",
    ],
    relatedSlugs: ["alipay-or-wechat-pay", "payment-declined"],
    metaDescription:
      "Shanghai's official guide lists Visa, Mastercard, Amex, JCB, Discover and Diners Club for Weixin Pay. For Alipay, linking depends on network and bank.",
    lastVerified: "2026-12-11",
    sources: [
      { label: "Shanghai Municipal Government: How to use mobile payments in Shanghai, 20 Sep 2026", url: "https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html" },
      { label: "Alipay+: Pay in the Chinese mainland", url: "https://www.alipayplus.com/pay-in-the-chinese-mainland/" },
      { label: "National Immigration Administration visitor guide, 12 Nov 2024", url: "http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" },
    ],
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
      "After uploading, wait for the result in the app.",
    ],
    warnings: [
      "Make sure the name on the verification matches your card exactly — middle names count.",
      "The photo page is the one with your face and details. Not the visa page, not the back cover.",
    ],
    relatedSlugs: ["account-restricted-verify", "link-foreign-card"],
    lastVerified: "2026-12-11",
  },
  {
    slug: "payment-declined",
    question: "Payment scan works but gets declined — why?",
    category: "payment-failed",
    shortAnswer:
      "Read the error message in the app first. If it says your bank declined the payment, contact your card issuer. Also check the official limits for international cards and the 3% fee on payments above ¥200.",
    steps: [
      "Read the error message carefully: 'declined by bank' → contact your bank. 'Verification needed' → re-link the card. 'Account restricted' → see the restriction guide.",
      "Ask your bank whether it blocked the transaction, and whether online and cross-border payments are enabled on the card.",
      "Check the amount: the official limits for international cards are US$5,000 per transaction and US$50,000 per year.",
      "Payments of ¥200 or less have no service fee; above ¥200, a 3% fee applies.",
      "Try linking a second card as backup and test with that.",
    ],
    warnings: [
      "Fee terms can change. WeChat's Help Center says to refer to the payment page for details.",
    ],
    relatedSlugs: ["link-foreign-card", "fees-and-limits"],
    metaDescription:
      "Payment declined after scanning? Read the in-app error, ask your card issuer, and check the US$5,000 per-payment limit and the 3% fee above ¥200.",
    lastVerified: "2026-12-11",
    sources: [
      { label: "National Immigration Administration visitor guide, 12 Nov 2024", url: "http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" },
      { label: "Shanghai Municipal Government: How to use mobile payments in Shanghai, 20 Sep 2026", url: "https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html" },
      { label: "WeChat Help Center: How to Set Up International Cards for Weixin Pay", url: "https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay" },
    ],
  },
  {
    slug: "account-restricted-sudden",
    question: "Alipay Risk Control Triggered or Account Restricted? What to Do",
    category: "account-restricted",
    shortAnswer:
      "If Alipay or WeChat shows your account is restricted or mentions risk control, stop retrying, read the in-app message, and follow it.",
    steps: [
      "Stop retrying payments and read the banner or notification in the app.",
      "If it asks you to verify your identity, follow the in-app prompt. For a passport photo, see the passport-verification guide.",
      "If it tells you to wait, wait the time shown and do not try to pay until the app says you can.",
      "After it lifts, make one small test payment before relying on it.",
      "If it does not lift after the stated period, contact Alipay or WeChat support through the in-app help center.",
    ],
    warnings: [
      "Follow the in-app instructions and wait until the app says you can try again.",
    ],
    relatedSlugs: ["account-restricted-verify", "alternatives-to-apps"],
    lastVerified: "2026-11-27",
  },
  {
    slug: "account-restricted-verify",
    question: "Alipay keeps asking you to verify your identity — what to do",
    category: "account-restricted",
    shortAnswer:
      "When the app asks you to verify your identity, follow the in-app prompt, wait for the result in the app, and do not try to pay until verification completes. We have not found an official English source that explains why the request appears or how long it takes.",
    steps: [
      "Tap the verification prompt in the app.",
      "Upload what the prompt asks for. WeChat's Help Center says that if you use your passport for identity verification when setting up Weixin Pay, you will be asked to upload a copy of it.",
      "Submit and wait for the result in the app.",
      "Do not attempt payments while verification is pending.",
      "If it fails, read the reason shown in the app and follow it, or contact Alipay or WeChat support through the in-app help center.",
    ],
    relatedSlugs: ["passport-verification-failed", "account-restricted-sudden"],
    metaDescription:
      "Asked to verify your identity again? Follow the in-app prompt, wait for the result, and don't pay until it's done. If it fails, ask in-app support.",
    lastVerified: "2026-12-11",
    sources: [
      { label: "WeChat Help Center: How to Set Up International Cards for Weixin Pay", url: "https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay" },
    ],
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
      "Cannot do with foreign cards: P2P transfers to individuals, and red packets (hongbao).",
    ],
    warnings: [
      "Fees are charged by Alipay/WeChat, not your bank. Your bank may also add their own foreign transaction fee.",
      "Fee rules can change — check the app for current terms.",
    ],
    relatedSlugs: ["alternatives-to-apps"],
    metaDescription:
      "No fee at ¥200 or less; 3% above that. Limits: US$5,000 per transaction, US$50,000 a year. International cards cannot transfer or send red packets.",
    lastVerified: "2026-12-04",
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
    lastVerified: "2026-10-27",
  },
  {
    slug: "card-binding-failed",
    question: "My card keeps getting rejected when I try to link it — what's wrong?",
    category: "setup",
    shortAnswer:
      "Linking an international card needs authorization from your issuing bank, and some issuing banks may reject the binding request, according to the National Immigration Administration's visitor guide. If your card is rejected, contact your bank's customer service.",
    steps: [
      "Contact your issuing bank and ask them to approve the binding request for Alipay or WeChat Pay.",
      "If your bank has settings for online or international use, or for 3D Secure (Verified by Visa / Mastercard ID Check), check that they are turned on.",
      "Enter your card details exactly as printed on the card.",
      "If your main card doesn't work, try a different international card if you have one.",
    ],
    warnings: [
      "Shanghai's official guide lists Visa, Mastercard, American Express, JCB, Discover, and Diners Club International among the card networks supported by Weixin Pay. For Alipay, it says whether a card can be linked may also depend on the card network and the issuing bank.",
    ],
    relatedSlugs: ["link-foreign-card", "passport-verification-failed", "fees-and-limits"],
    metaDescription:
      "Card rejected when linking to Alipay or WeChat Pay? Binding needs your issuing bank's authorization, and some banks may reject it. Contact the bank.",
    lastVerified: "2026-12-11",
    sources: [
      { label: "National Immigration Administration visitor guide, 12 Nov 2024", url: "http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html" },
      { label: "Shanghai Municipal Government: How to use mobile payments in Shanghai, 20 Sep 2026", url: "https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html" },
    ],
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
      "Check the country code and number, make sure your number can receive SMS, and turn on roaming and mobile data. WeChat's Help Center lists these checks. If the code still doesn't arrive, wait 30 minutes and try again, or register with a different number.",
    steps: [
      "Check that you selected the correct country or region code.",
      "Check that the phone number is correct. You don't need to type the country code again in the number field.",
      "Make sure the number can receive SMS. You can test by texting yourself. Poor network, insufficient credit, or a service issue can stop the code; fix it and try again after 30 minutes, or register with a different number.",
      "If an antivirus or security app is installed, check that it isn't blocking SMS messages.",
      "Tap \"Get Verification Code\" to request the code.",
      "If you're abroad, turn on roaming and mobile data: Cellular Data on iPhone, or Mobile Network > Mobile Data on Android.",
      "If none of this works, submit feedback to WeChat through its help center.",
    ],
    warnings: [
      "You don't need a Chinese (+86) number. Shanghai's official guide says you can register Alipay with an overseas number and update it in the app later. WeChat's Help Center says a non-+86 number works if it can receive SMS.",
      "Each mobile number can create only one WeChat account.",
    ],
    relatedSlugs: ["alipay-or-wechat-pay", "gdpr-face-scan-blocked"],
    relatedLinks: [
      {
        href: "/diagnose/wechat-register",
        label: "WeChat Assistance Registration Not Working? Your Options",
      },
    ],
    metaDescription:
      "No SMS code? Check the country code and number, make sure the number can receive SMS, turn on roaming and mobile data, or retry in 30 minutes.",
    lastVerified: "2026-12-11",
    sources: [
      { label: "WeChat Help Center: Why Can't I Receive My SMS Verification Code When Registering?", url: "https://cs.help.wechat.com/hc/en-us/articles/11900748700943-Why-Can-t-I-Receive-My-SMS-Verification-Code-When-Registering" },
      { label: "WeChat Help Center: How do I sign up for WeChat and assistance registration?", url: "https://cs.help.wechat.com/hc/en-us/articles/11900776953999-How-do-I-sign-up-for-WeChat-and-assistance-registration" },
      { label: "WeChat Help Center: How to Set Up International Cards for Weixin Pay", url: "https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay" },
      { label: "Shanghai Municipal Government: How to use mobile payments in Shanghai, 20 Sep 2026", url: "https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html" },
    ],
  },
  {
    slug: "personal-vs-merchant-qr",
    question: "Merchant QR vs payment code: how to pay with a foreign card",
    category: "payment-failed",
    shortAnswer:
      "At a shop, scan the merchant's QR code or open your payment code for the cashier to scan. International cards do not support transfers or red packets.",
    steps: [
      "To pay at a shop, open Alipay or WeChat, use Scan, and point at the merchant's QR code. Enter the amount if required, and confirm the payment.",
      "Or open your payment code and have the cashier scan it. Official visitor guidance lists both methods as common ways to pay.",
      "Official Alipay and WeChat help say international cards can be used for daily purchases in the Chinese mainland, but do not support person-to-person transfers or sending or receiving red packets.",
      "If you need to pay a person, official help does not describe a way to do that with an international card. Cash is a backup.",
    ],
    warnings: [
      "Confirm the amount in the app before you pay.",
    ],
    relatedSlugs: ["fees-and-limits", "alternatives-to-apps"],
    lastVerified: "2026-11-27",
    sources: [
      {
        label: "Shanghai Municipal Government: How to use mobile payments in Shanghai, 20 Sep 2026",
        url: "https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260920/4fc94c2f0e6b47e7939969415e5feb04.html",
      },
      {
        label: "Alipay+ : Pay in the Chinese mainland (international bank cards)",
        url: "https://www.alipayplus.com/pay-in-the-chinese-mainland/",
      },
      {
        label: "WeChat Help Center: How to Set Up International Cards for Weixin Pay",
        url: "https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay",
      },
    ],
  },
];
