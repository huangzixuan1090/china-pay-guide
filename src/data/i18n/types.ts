// Shapes for translated pilot pages (zh-Hant, ja, ko).
// Rules for every locale: translate the English page; keep every official
// English source link; never cite Chinese-, Japanese- or Korean-language
// sources; drop any sentence that has no official English primary source
// rather than "localising" it with new claims.
import type { PilotPath } from "@/lib/i18n";
import type { Source } from "@/data/types";

export type { Source } from "@/data/types";

export const SOURCES = {
  NIA_GUIDE: {
    label: "National Immigration Administration visitor guide, 12 Nov 2024",
    url: "http://english.bjsjs.gov.cn/visitorguide/shoppinglist/202411/t20241112_87229.html",
  },
  WECHAT_INTL_CARDS: {
    label: "WeChat Help Center: How to Set Up International Cards for Weixin Pay",
    url: "https://cs.help.wechat.com/hc/en-us/articles/11975770896271-How-to-Set-Up-International-Cards-for-Weixin-Pay",
  },
  ALIPAYHK_CROSSBORDER: {
    label: "AlipayHK: Cashless Payment in the Chinese mainland",
    url: "https://www.alipayhk.com/en/crossborder/",
  },
  BEIJING_ALIPAY_2024: {
    label: "Beijing municipal government (Xinhua), 29 Apr 2024",
    url: "https://english.beijing.gov.cn/specials/paymentservices/news/202404/t20240429_3645653.html",
  },
  ALIPAY_PLUS: {
    label: "Alipay+ (transfers and red packets)",
    url: "https://www.alipayplus.com/pay-in-the-chinese-mainland/",
  },
} satisfies Record<string, Source>;

/** Sources of the English /faq/fees-and-limits page, in the same order. */
export const FEES_SOURCES: Source[] = [
  SOURCES.BEIJING_ALIPAY_2024,
  SOURCES.NIA_GUIDE,
  SOURCES.WECHAT_INTL_CARDS,
  SOURCES.ALIPAY_PLUS,
];

export type UiStrings = {
  headerCta: string;
  footerTagline: string;
  footerLocalHeading: string;
  /** Labels for the 4 pilot pages, in PILOT_PATHS order. */
  footerLocalLinks: [string, string, string, string];
  footerEnHeading: string;
  footerEnLinks: { about: string; contact: string; terms: string; privacy: string };
  breadcrumbHome: string;
  back: string;
  sourcesLabel: string;
  faqStepsHeading: string;
  faqWarningsHeading: string;
  faqVerified: string;
  faqRelatedHeading: string;
  resultLabel: string;
  causeHeading: string;
  stepsHeading: string;
  alternativesHeading: string;
  ctaText: string;
  ctaButton: string;
};

export type HomeContent = {
  title: string;
  description: string;
  badge: string;
  h1: [string, string, string];
  intro: string;
  ctaDiagnose: string;
  ctaSetup: string;
  trust: [string, string, string];
  notes: {
    heading: string;
    cards: { title: string; body: string; sources: Source[] }[];
    footnote: string;
  };
  pagesHeading: string;
  pages: { enPath: PilotPath; icon: string; label: string; desc: string }[];
  stepsEyebrow: string;
  stepsHeading: string;
  steps: { n: string; title: string; body: string }[];
  toolsHeading: string;
  tools: { href: string; icon: string; label: string; desc: string; cta: string }[];
  vpnStrong: string;
  vpnRest: string;
};

export type FaqContent = {
  enPath: PilotPath;
  question: string;
  categoryLabel: string;
  lastVerified: string;
  shortAnswer: string;
  steps: string[];
  warnings: string[];
  sources: Source[];
  related: { href: string; label: string }[];
};

export type DiagnoseContent = {
  enPath: PilotPath;
  title: string;
  description: string;
  lastUpdated: string;
  cause: string;
  steps: string[];
  alternatives: string[];
  sources: Source[];
};

export type LocaleContent = {
  ui: UiStrings;
  home: HomeContent;
  fees: FaqContent;
  prepaid: DiagnoseContent;
  enable3ds: DiagnoseContent;
};
