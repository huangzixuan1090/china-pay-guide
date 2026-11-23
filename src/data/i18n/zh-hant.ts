// Traditional Chinese (zh-Hant) text for the pilot pages. See types.ts for
// the content rules.
import { FEES_SOURCES, SOURCES, type LocaleContent } from "./types";

export const zhHant: LocaleContent = {
  ui: {
    headerCta: "診斷問題（英文）",
    footerTagline: "每月更新。與支付寶、微信支付沒有從屬關係。",
    footerLocalHeading: "繁體中文頁面",
    footerLocalLinks: ["首頁", "手續費與限額", "卡片不被接受", "開啟 3D Secure"],
    footerEnHeading: "英文頁面",
    footerEnLinks: { about: "關於我們", contact: "聯絡", terms: "使用條款", privacy: "隱私權政策" },
    breadcrumbHome: "首頁",
    back: "← 返回首頁",
    sourcesLabel: "來源（英文）：",
    faqStepsHeading: "逐步說明",
    faqWarningsHeading: "常見誤會",
    faqVerified: "最後核實：",
    faqRelatedHeading: "相關問題",
    resultLabel: "診斷結果",
    causeHeading: "發生了什麼事",
    stepsHeading: "解決步驟",
    alternativesHeading: "後備方案",
    ctaText: "不確定是不是這個問題？可以用完整的逐步診斷工具（目前只有英文版）。",
    ctaButton: "開始診斷（英文）→",
  },

  home: {
    title: "在中國內地用支付寶、微信支付付款失敗？診斷與設定指南",
    description:
      "支付寶付款失敗、外國 Visa／Mastercard 綁不上、微信支付設定卡關，都可以在這裡找到做法；港澳台讀者另有錢包與證件說明。所有數字都附英文官方來源。",
    badge: "✦ 互動式診斷工具",
    h1: ["在中國內地", "付款不成功？", "馬上找出解法。"],
    intro:
      "這裡不只是教學，而是一個診斷工具：回答 2–3 個問題，就能拿到針對你狀況的逐步做法。診斷工具目前只有英文版，常見問題已先翻成繁體中文。",
    ctaDiagnose: "開始診斷（英文）→",
    ctaSetup: "出發前先設定（英文）",
    trust: ["✓ 38 條診斷路徑", "✓ 2026 年 10 月更新", "✓ 支付寶與微信支付"],
    notes: {
      heading: "港澳台讀者先看這裡",
      cards: [
        {
          title: "已經在用 AlipayHK、WeChat Pay HK 或 mPay？",
          body:
            "國家移民管理局的英文指南列明，AlipayHK、WeChat Pay HK（香港）和 mPay（澳門）的用戶，可以直接用這些錢包在中國內地掃碼付款。AlipayHK 官方也說明，綁定香港信用卡或銀行戶口，或完成身份驗證後使用餘額，就能在內地多個城市的商戶以港幣付款。",
          sources: [SOURCES.NIA_GUIDE, SOURCES.ALIPAYHK_CROSSBORDER],
        },
        {
          title: "想用內地版微信支付綁定境外銀行卡？",
          body:
            "微信官方說明列出的可用證件包括：護照、外國人永久居留身份證，以及港澳台居民的來往內地（大陸）通行證或居住證。手機號碼不一定要是內地 +86 號碼，只要能收短訊驗證碼就可以。",
          sources: [SOURCES.WECHAT_INTL_CARDS],
        },
      ],
      footnote: "下面的設定步驟和英文版一樣，是以「護照＋境外 Visa／Mastercard」為例。",
    },
    pagesHeading: "繁體中文頁面",
    pages: [
      {
        enPath: "/faq/fees-and-limits",
        icon: "💴",
        label: "外國銀行卡的手續費與限額",
        desc: "單筆 ¥200 以下免手續費，超過就按整筆收 3%；還有單筆與全年限額。",
      },
      {
        enPath: "/diagnose/prepaid-unsupported",
        icon: "💳",
        label: "支付寶或微信不接受你的卡",
        desc: "哪些卡可以綁定，綁定被拒時該找誰。",
      },
      {
        enPath: "/diagnose/enable-3ds",
        icon: "🔐",
        label: "先為你的卡開啟 3D Secure",
        desc: "綁卡一直失敗時，先在銀行 App 檢查這個設定。",
      },
    ],
    stepsEyebrow: "出發前",
    stepsHeading: "出發前先設定好",
    steps: [
      { n: "01", title: "下載支付寶", body: "下載內地版支付寶（藍色圖示）。它和 AlipayHK 是兩個不同的 App。" },
      { n: "02", title: "驗證護照", body: "把護照平放在深色桌面上，用間接光源拍攝。護照膠膜反光是常見的被拒原因。" },
      { n: "03", title: "綁定銀行卡", body: "Visa 或 Mastercard。先在銀行為這張卡開啟 3D Secure。" },
      { n: "04", title: "測試一下", body: "先買杯咖啡之類的小額消費，確認整條流程行得通，再在真正需要時使用。" },
    ],
    toolsHeading: "其他工具（英文）",
    tools: [
      { href: "/diagnose", icon: "🔍", label: "診斷工具", desc: "回答 2–3 個問題，找出你的解決方法。", cta: "開始診斷" },
      { href: "/errors", icon: "⚠️", label: "錯誤訊息查詢", desc: "知道錯誤訊息？直接查解法。", cta: "查詢錯誤訊息" },
      { href: "/emergency", icon: "🆘", label: "緊急現金", desc: "App 完全用不了？用其他方法取得現金。", cta: "查看選項" },
    ],
    vpnStrong: "打開支付寶或微信支付之前，先關掉 VPN。",
    vpnRest: "VPN 是付款失敗和 App 當掉的常見原因。先關掉、付款，之後再開回來。",
  },

  fees: {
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
      // English "in-app balance top-up" dropped: no official English source.
      "用外國銀行卡不能做的事：轉帳給個人、發紅包。",
    ],
    warnings: [
      "這筆手續費是支付寶或微信收取的，不是你的銀行。你的銀行可能另外收取海外交易手續費。",
      "收費規則可能會改，請以 App 內顯示的最新條款為準。",
    ],
    sources: FEES_SOURCES,
    related: [{ href: "/faq/alternatives-to-apps", label: "支付寶、微信支付都用不了怎麼辦？（英文）" }],
  },

  prepaid: {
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
    sources: [SOURCES.NIA_GUIDE],
  },

  enable3ds: {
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
    sources: [SOURCES.NIA_GUIDE],
  },
};
