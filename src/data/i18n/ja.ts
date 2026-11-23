// Japanese (ja) text for the pilot pages, written for visitors from Japan
// using a passport and a card issued outside China. See types.ts for the
// content rules. Amounts in yuan are written as "元" to avoid confusion
// with the Japanese yen sign.
import { FEES_SOURCES, SOURCES, type LocaleContent } from "./types";

export const ja: LocaleContent = {
  ui: {
    headerCta: "問題を診断（英語）",
    footerTagline: "毎月更新。Alipay・WeChat Payとは提携していません。",
    footerLocalHeading: "日本語のページ",
    footerLocalLinks: ["ホーム", "手数料と限度額", "カードが使えない", "3Dセキュアを有効に"],
    footerEnHeading: "英語のページ",
    footerEnLinks: { about: "このサイトについて", contact: "お問い合わせ", terms: "利用規約", privacy: "プライバシーポリシー" },
    breadcrumbHome: "ホーム",
    back: "← ホームに戻る",
    sourcesLabel: "出典（英語）：",
    faqStepsHeading: "手順",
    faqWarningsHeading: "よくある誤解",
    faqVerified: "最終確認：",
    faqRelatedHeading: "関連する質問",
    resultLabel: "診断結果",
    causeHeading: "何が起きているか",
    stepsHeading: "解決の手順",
    alternativesHeading: "代わりの方法",
    ctaText: "これが原因かわからない場合は、ステップごとの診断ツールをお試しください（現在は英語版のみ）。",
    ctaButton: "診断をはじめる（英語）→",
  },

  home: {
    title: "中国でAlipay・WeChat Payの支払いができないときの診断と設定ガイド",
    description:
      "Alipayの決済エラー、海外発行のVisa／Mastercardが登録できない、WeChat Payの設定でつまずいたときの対処法をまとめました。数字にはすべて英語の公式情報源を付けています。",
    badge: "✦ 対話型の診断ツール",
    h1: ["中国で", "支払いができない？", "今すぐ解決策を。"],
    intro:
      "ただの解説記事ではなく、診断ツールです。2〜3個の質問に答えるだけで、あなたの状況に合った手順がわかります。診断ツールは現在英語版のみで、よくある質問から日本語に翻訳しています。",
    ctaDiagnose: "診断をはじめる（英語）→",
    ctaSetup: "出発前に設定する（英語）",
    trust: ["✓ 38通りの診断ルート", "✓ 2026年10月更新", "✓ Alipay・WeChat Pay対応"],
    notes: {
      heading: "日本から旅行する方へ",
      cards: [
        {
          title: "登録できるカード",
          body:
            "国家移民管理局の英語ガイドによると、AlipayやWeChatに登録できるのは、Mastercard、Visa、JCB、Diners Club、Discoverのロゴが入った国際カード、または銀聯（UnionPay）ロゴの入った中国の銀行のカードです。",
          sources: [SOURCES.NIA_GUIDE],
        },
        {
          title: "WeChat Payに海外発行カードを登録するには",
          body:
            "WeChatの公式ヘルプによると、本人確認にはパスポートが使えます。電話番号は中国本土（+86）の番号でなくても、SMSの認証コードを受け取れれば問題ありません。",
          sources: [SOURCES.WECHAT_INTL_CARDS],
        },
      ],
      footnote: "下の設定手順は英語版と同じく、「パスポート＋海外発行のVisa／Mastercard」を前提にしています。",
    },
    pagesHeading: "日本語で読めるページ",
    pages: [
      {
        enPath: "/faq/fees-and-limits",
        icon: "💴",
        label: "海外発行カードの手数料と限度額",
        desc: "1回200元以下は手数料無料、超えると支払額全体に3%。1回あたり・年間の上限も。",
      },
      {
        enPath: "/diagnose/prepaid-unsupported",
        icon: "💳",
        label: "AlipayやWeChatでカードが使えない",
        desc: "登録できるカードの種類と、登録を拒否されたときの問い合わせ先。",
      },
      {
        enPath: "/diagnose/enable-3ds",
        icon: "🔐",
        label: "まずカードの3Dセキュアを有効に",
        desc: "カード登録が何度も失敗するときは、銀行アプリでこの設定を確認。",
      },
    ],
    stepsEyebrow: "出発前に",
    stepsHeading: "出発前に設定しておく",
    steps: [
      { n: "01", title: "Alipayをダウンロード", body: "中国本土版のAlipay（青いアイコン）を入れます。AlipayHKではありません。" },
      { n: "02", title: "パスポートを認証", body: "パスポートを暗い色の平らな面に置き、間接光で撮影します。ラミネートの反射は、却下されるよくある原因です。" },
      { n: "03", title: "カードを登録", body: "VisaかMastercard。先にカードの3Dセキュアを有効にしておきます。" },
      { n: "04", title: "テストする", body: "必要になる前に、コーヒー1杯などの少額決済で一連の流れが動くか確かめておきましょう。" },
    ],
    toolsHeading: "その他のツール（英語）",
    tools: [
      { href: "/diagnose", icon: "🔍", label: "診断ツール", desc: "2〜3個の質問に答えて、解決策を見つけます。", cta: "診断をはじめる" },
      { href: "/errors", icon: "⚠️", label: "エラー検索", desc: "エラーメッセージがわかれば、すぐに対処法を調べられます。", cta: "エラーを調べる" },
      { href: "/emergency", icon: "🆘", label: "緊急時の現金", desc: "アプリがまったく使えない？別の方法で現金を用意します。", cta: "選択肢を見る" },
    ],
    vpnStrong: "AlipayやWeChat Payを開く前に、VPNはオフに。",
    vpnRest: "VPNは決済の失敗やアプリが落ちる原因になりやすいです。オフにして支払い、終わったらまたオンにしましょう。",
  },

  fees: {
    enPath: "/faq/fees-and-limits",
    question: "海外発行カードでAlipay・WeChat Payを使うときの手数料と限度額は？",
    categoryLabel: "手数料・限度額",
    lastVerified: "2026-11-14",
    shortAnswer:
      "1回200元（人民元）以下の支払いは手数料無料です。200元を超えると、超えた分だけでなく支払額全体に3%の手数料がかかります。外国人の上限は規制当局の定めで1回5,000米ドル、年間50,000米ドル。アプリに表示される上限はこれより低いことがあります。海外発行カードでは、個人への送金や紅包（ホンバオ）の送付はできません。",
    steps: [
      "少額の支払い（飲食、交通、小さな店）：1回200元以下なら手数料はかかりません。",
      "高額の支払い：3%は200元を超えた部分だけでなく、支払額全体にかかります。例：250元の支払いなら手数料は7.50元、400元なら12元です。",
      "外国人の上限：1回5,000米ドル、年間50,000米ドル。アカウントの認証状況によっては、アプリに表示される上限がこれより低くなります。",
      // English "in-app balance top-up" dropped: no official English source.
      "海外発行カードでできないこと：個人への送金、紅包の送付。",
    ],
    warnings: [
      "この手数料はAlipay・WeChatが徴収するもので、あなたの銀行ではありません。銀行が別途、海外事務手数料をかけることもあります。",
      "手数料のルールは変わることがあります。最新の条件はアプリで確認してください。",
    ],
    sources: FEES_SOURCES,
    related: [{ href: "/faq/alternatives-to-apps", label: "AlipayもWeChat Payも使えないときは？（英語）" }],
  },

  prepaid: {
    enPath: "/diagnose/prepaid-unsupported",
    title: "WeChatやAlipayでカードが使えない？プリペイドカードとバーチャルカード",
    description:
      "公式の訪問者向けガイドが示す、AlipayとWeChatに登録できるカード（Mastercard、Visa、JCB、Diners Club、Discover、銀聯）と、登録を拒否されたときの対処法。",
    lastUpdated: "最終更新：2026年10月",
    cause:
      "公式の訪問者向けガイドによると、外国人はMastercard、Visa、JCB、Diners Club、Discoverのロゴが入った国際カード、または銀聯（UnionPay）ロゴの入った中国の銀行のカードを登録できます。発行銀行によっては登録リクエストを拒否することがあり、同じガイドはその場合、発行銀行に問い合わせるよう案内しています。",
    steps: [
      "登録しようとしているカードが、Mastercard、Visa、JCB、Diners Club、Discoverのロゴ入りの国際カード、または中国の銀行が発行した銀聯カードか確認します。",
      "登録を拒否された場合は、カード発行銀行のカスタマーサービスに連絡してください。公式ガイドでも、一部の銀行は登録を拒否することがあるとしています。",
      "このリストに当てはまる別の銀行のカードがあれば、そちらを登録してみてください。",
    ],
    alternatives: ["すぐにカードを登録できない場合に備えて、現金も少し持っておきましょう。"],
    sources: [SOURCES.NIA_GUIDE],
  },

  enable3ds: {
    enPath: "/diagnose/enable-3ds",
    title: "まずカードの3Dセキュアを有効にする",
    description:
      "海外発行カードをAlipayやWeChatに登録するには、発行銀行の承認が必要です。登録が失敗し続けるときは、銀行アプリで3Dセキュア（Verified by Visa／Mastercard ID Check）を有効にしましょう。",
    lastUpdated: "最終更新：2026年10月",
    // Same drops as zh-Hant: no "Alipay and WeChat require 3D Secure" or
    // "binding silently fails" (no official English source).
    cause:
      "3Dセキュア（銀行によってはVerified by VisaやMastercard ID Checkと表示）は、カード発行銀行が提供するセキュリティ機能です。国家移民管理局の英語の訪問者向けガイドによると、国際カードをAlipayやWeChatに登録するには海外の発行銀行の承認が必要で、一部の銀行は登録を拒否することがあります。カード登録が何度も失敗するときは、まずこのカードで3Dセキュアが有効になっているか確認しましょう。",
    steps: [
      "銀行のアプリかオンラインバンキングを開きます。",
      "カードのセキュリティ設定で、「Verified by Visa」「Mastercard ID Check」「3Dセキュア」「オンライン決済のセキュリティ」などの項目を探します。",
      "有効にします。すぐに反映される銀行もあれば、SMSで確認を求める銀行もあります。",
      "AlipayかWeChatに戻り、カードをもう一度追加します。銀行が認証を求める場合は、SMSの認証コードや銀行アプリでの承認画面が表示されます。",
      "表示されたら、すぐに認証を済ませてください。",
      "3Dセキュアの設定が見つからない場合は、銀行に電話して有効にしてもらいましょう。",
    ],
    alternatives: ["銀行で3Dセキュアを有効にするのが難しい場合は、別のVisaかMastercardを使ってみてください。"],
    sources: [SOURCES.NIA_GUIDE],
  },
};
