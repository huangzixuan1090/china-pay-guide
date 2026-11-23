// Traditional Chinese (zh-Hant) text for the pilot pages only.
// Rules: translate the English page; keep every official English source link;
// never cite Chinese-language sources; drop any sentence that has no official
// English primary source rather than "localising" it with new claims.

export type Source = { label: string; url: string };

const NIA_GUIDE: Source = {
  label: "National Immigration Administration visitor guide, 12 Nov 2024",
  url: "http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html",
};

const WECHAT_INTL_CARDS: Source = {
  label: "WeChat Help Center: How to Set Up International Cards for Weixin Pay",
  url: "https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay",
};

const ALIPAYHK_CROSSBORDER: Source = {
  label: "AlipayHK: Cashless Payment in the Chinese mainland",
  url: "https://www.alipayhk.com/en/crossborder/",
};

export const zhSources = { NIA_GUIDE, WECHAT_INTL_CARDS, ALIPAYHK_CROSSBORDER };

export const feesAndLimitsZh = {
  enPath: "/faq/fees-and-limits",
  question: "外國銀行卡在支付寶、微信支付的手續費與限額是多少？",
  categoryLabel: "手續費與限額",
  // Same facts as the English page, so the same verification date.
  lastVerified: "2026-11-14",
  shortAnswer:
    "單筆 ¥200 或以下免手續費。超過 ¥200，就按整筆金額收 3%（不是只算超出 ¥200 的部分）。外國人的監管限額是單筆 5,000 美元、每年 50,000 美元；你自己 App 裡顯示的限額可能更低。用外國銀行卡不能轉帳給個人，也不能發紅包。",
  steps: [
    "小額消費（餐飲、交通、小店）：單筆 ¥200 或以下不收手續費。",
    "較大額的消費：3% 是按整筆金額計算，不只是超出 ¥200 的部分。例如付 ¥250，手續費是 ¥7.50；付 ¥400，手續費是 ¥12。",
    "外國人的限額：單筆 5,000 美元、每年 50,000 美元。視乎你的帳戶怎樣完成驗證，App 裡顯示的限額可能更低。",
    "用外國銀行卡不能做的事：轉帳給個人、發紅包。",
  ],
  warnings: [
    "這筆手續費是支付寶或微信收取的，不是你的銀行。你的銀行可能另外收取海外交易手續費。",
    "收費規則可能會改，請以 App 內顯示的最新條款為準。",
  ],
  sources: [
    {
      label: "Beijing municipal government (Xinhua), 29 Apr 2024",
      url: "https://english.beijing.gov.cn/specials/paymentservices/news/202404/t20240429_3645653.html",
    },
    NIA_GUIDE,
    WECHAT_INTL_CARDS,
    {
      label: "Alipay+ (transfers and red packets)",
      url: "https://www.alipayplus.com/pay-in-the-chinese-mainland/",
    },
  ] as Source[],
  related: [
    { href: "/faq/alternatives-to-apps", label: "支付寶、微信支付都用不了怎麼辦？（英文）" },
  ],
};

export type DiagnoseZh = {
  enPath: string;
  title: string;
  description: string;
  lastUpdated: string;
  cause: string;
  steps: string[];
  alternatives: string[];
  sources: Source[];
};

export const prepaidUnsupportedZh: DiagnoseZh = {
  enPath: "/diagnose/prepaid-unsupported",
  title: "支付寶或微信不接受你的卡？預付卡與虛擬卡",
  description:
    "官方訪客指南列明可綁定支付寶、微信的卡：印有 Mastercard、Visa、JCB、Diners Club、Discover 標誌的國際銀行卡，或銀聯卡。綁定被拒時該怎麼做。",
  // English page shows "Last updated: October 2026"; keep the same date.
  lastUpdated: "最後更新：2026 年 10 月",
  cause:
    "官方訪客指南指出，外國人可以綁定印有 Mastercard、Visa、JCB、Diners Club 或 Discover 標誌的國際銀行卡，或中國的銀行發行、印有銀聯（UnionPay）標誌的銀行卡。部分發卡銀行可能會拒絕綁定請求；同一份指南建議，遇到這種情況就聯絡發卡銀行。",
  steps: [
    "確認你要加入的是印有 Mastercard、Visa、JCB、Diners Club 或 Discover 標誌的國際銀行卡，或中國的銀行發行的銀聯卡。",
    "如果綁定被拒，請聯絡發卡銀行客服。官方訪客指南提到，部分銀行可能會拒絕這類綁定請求。",
    "如果你手上還有清單上其他銀行發行的卡，可以改用那張卡試試。",
  ],
  alternatives: [
    "暫時綁不到卡的話，身上帶些現金備用。",
    "如果你本來就在用 AlipayHK、WeChat Pay HK 或澳門的 mPay，同一份官方指南指出，這些錢包的用戶可以直接在中國內地掃碼付款。",
  ],
  sources: [NIA_GUIDE],
};

export const enable3dsZh: DiagnoseZh = {
  enPath: "/diagnose/enable-3ds",
  title: "先為你的卡開啟 3D Secure 驗證",
  description:
    "把國際銀行卡綁定到支付寶或微信，需要發卡銀行授權。綁卡一直失敗時，先在銀行 App 開啟 3D Secure（Verified by Visa／Mastercard ID Check）。",
  lastUpdated: "最後更新：2026 年 10 月",
  // The English page's "Alipay and WeChat require 3D Secure" and "binding
  // silently fails" lines have no official English source, so they are not
  // carried over. The NIA guide supports the bank-authorisation point.
  cause:
    "3D Secure（銀行可能稱為 Verified by Visa 或 Mastercard ID Check）是發卡銀行的一項卡片安全功能。國家移民管理局的英文訪客指南指出，把國際銀行卡綁定到支付寶或微信時，需要取得境外發卡銀行的授權，而部分銀行可能會拒絕綁定。所以綁卡一直失敗時，先確認銀行已為這張卡開啟 3D Secure。",
  steps: [
    "打開你的銀行 App 或網上銀行。",
    "找到這張卡的安全設定，留意「Verified by Visa」、「Mastercard ID Check」、「3D Secure」或「網上付款安全」之類的選項。",
    "把它開啟。有些銀行即時生效，有些會傳短訊請你確認。",
    "回到支付寶或微信，重新加入這張卡。如果銀行要求驗證，會出現短訊驗證碼或銀行 App 的確認提示。",
    "提示出現後請盡快完成。",
    "如果找不到 3D Secure 設定，就致電銀行客服，請他們幫你開啟。",
  ],
  alternatives: ["如果你的銀行很難開啟 3D Secure，可以改用另一張 Visa 或 Mastercard。"],
  sources: [NIA_GUIDE],
};
