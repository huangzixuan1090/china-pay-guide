// Korean (ko) text for the pilot pages, written for visitors from Korea
// using a passport and a card issued outside China. See types.ts for the
// content rules.
import { FEES_SOURCES, SOURCES, type LocaleContent } from "./types";

export const ko: LocaleContent = {
  ui: {
    headerCta: "문제 진단(영어)",
    footerTagline: "매월 업데이트. 알리페이·위챗페이와 제휴 관계가 없습니다.",
    footerLocalHeading: "한국어 페이지",
    footerLocalLinks: ["홈", "수수료와 한도", "카드가 안 될 때", "3D 시큐어 켜기"],
    footerEnHeading: "영어 페이지",
    footerEnLinks: { about: "사이트 소개", contact: "문의", terms: "이용약관", privacy: "개인정보처리방침" },
    breadcrumbHome: "홈",
    back: "← 홈으로",
    sourcesLabel: "출처(영어): ",
    faqStepsHeading: "단계별 안내",
    faqWarningsHeading: "흔한 오해",
    faqVerified: "최종 확인: ",
    faqRelatedHeading: "관련 질문",
    resultLabel: "진단 결과",
    causeHeading: "무슨 일이 일어나고 있나요",
    stepsHeading: "해결 단계",
    alternativesHeading: "대안",
    ctaText: "이 문제가 맞는지 모르겠다면 단계별 진단 도구를 사용해 보세요(현재 영어만 지원).",
    ctaButton: "진단 시작하기(영어) →",
  },

  home: {
    title: "중국에서 알리페이·위챗페이 결제가 안 될 때: 진단과 설정 가이드",
    description:
      "알리페이 결제 실패, 해외 Visa·Mastercard 등록 오류, 위챗페이 설정 문제의 해결 방법을 정리했습니다. 모든 수치에 영어 공식 출처를 달았습니다.",
    badge: "✦ 대화형 진단 도구",
    h1: ["중국에서", "결제가 안 되나요?", "지금 바로 해결하세요."],
    intro:
      "단순한 안내 글이 아니라 진단 도구입니다. 질문 2~3개에 답하면 내 상황에 맞는 단계별 해결 방법을 알려 드립니다. 진단 도구는 현재 영어로만 제공되며, 자주 묻는 질문부터 한국어로 옮겼습니다.",
    ctaDiagnose: "진단 시작하기(영어) →",
    ctaSetup: "출국 전에 설정하기(영어)",
    trust: ["✓ 38가지 진단 경로", "✓ 2026년 10월 업데이트", "✓ 알리페이·위챗페이"],
    notes: {
      heading: "한국에서 오는 여행자라면",
      cards: [
        {
          title: "카카오페이·네이버페이·토스페이를 쓰고 있다면",
          body:
            "중국 국가이민관리국의 영어 안내에 따르면, 카카오페이·네이버페이·토스페이 사용자는 이 앱으로 중국 본토에서 바로 QR 코드 결제를 할 수 있습니다.",
          sources: [SOURCES.NIA_GUIDE],
        },
        {
          title: "위챗페이에 해외 카드를 등록하려면",
          body:
            "위챗 공식 도움말에 따르면 신원 확인에 여권을 사용할 수 있습니다. 중국 본토(+86) 번호가 아니어도 SMS 인증번호를 받을 수 있는 번호라면 됩니다.",
          sources: [SOURCES.WECHAT_INTL_CARDS],
        },
      ],
      footnote: "아래 설정 단계는 영어판과 마찬가지로 '여권 + 해외 발급 Visa·Mastercard'를 기준으로 합니다.",
    },
    pagesHeading: "한국어로 읽을 수 있는 페이지",
    pages: [
      {
        enPath: "/faq/fees-and-limits",
        icon: "💴",
        label: "해외 카드 수수료와 한도",
        desc: "1회 200위안 이하는 수수료 없음, 넘으면 결제 금액 전체에 3%. 1회·연간 한도도 확인하세요.",
      },
      {
        enPath: "/diagnose/prepaid-unsupported",
        icon: "💳",
        label: "알리페이·위챗에서 카드가 안 될 때",
        desc: "등록할 수 있는 카드 종류와, 등록이 거절됐을 때 연락할 곳.",
      },
      {
        enPath: "/diagnose/enable-3ds",
        icon: "🔐",
        label: "먼저 카드의 3D 시큐어를 켜세요",
        desc: "카드 등록이 계속 실패하면 은행 앱에서 이 설정부터 확인하세요.",
      },
    ],
    stepsEyebrow: "출국 전",
    stepsHeading: "출국 전에 미리 설정하기",
    steps: [
      { n: "01", title: "알리페이 다운로드", body: "중국 본토판 알리페이(파란 아이콘)를 설치하세요. AlipayHK가 아닙니다." },
      { n: "02", title: "여권 인증", body: "여권을 어두운 색의 평평한 곳에 놓고 간접광에서 촬영하세요. 코팅면의 빛 반사는 흔한 거절 사유입니다." },
      { n: "03", title: "카드 등록", body: "Visa 또는 Mastercard. 먼저 카드의 3D 시큐어를 켜 두세요." },
      { n: "04", title: "테스트하기", body: "정말 필요해지기 전에 커피 한 잔 같은 소액 결제로 전체 과정이 되는지 확인하세요." },
    ],
    toolsHeading: "다른 도구(영어)",
    tools: [
      { href: "/diagnose", icon: "🔍", label: "진단 도구", desc: "질문 2~3개에 답하고 해결 방법을 찾으세요.", cta: "진단 시작" },
      { href: "/errors", icon: "⚠️", label: "오류 메시지 검색", desc: "오류 메시지를 알고 있다면 바로 해결 방법을 찾아보세요.", cta: "오류 찾기" },
      { href: "/emergency", icon: "🆘", label: "비상 현금", desc: "앱이 전혀 안 되나요? 다른 방법으로 현금을 마련하세요.", cta: "방법 보기" },
    ],
    vpnStrong: "알리페이나 위챗페이를 열기 전에 VPN을 끄세요.",
    vpnRest: " VPN은 결제 실패와 앱 오류의 흔한 원인입니다. 끄고 결제한 뒤 다시 켜면 됩니다.",
  },

  fees: {
    enPath: "/faq/fees-and-limits",
    question: "해외 카드로 알리페이·위챗페이를 쓸 때 수수료와 한도는?",
    categoryLabel: "수수료·한도",
    lastVerified: "2026-11-14",
    shortAnswer:
      "1회 200위안 이하 결제는 수수료가 없습니다. 200위안을 넘으면 초과분만이 아니라 결제 금액 전체에 3% 수수료가 붙습니다. 외국인 한도는 규제 당국이 정한 1회 미화 5,000달러, 연간 미화 50,000달러이며, 앱에 표시되는 한도는 이보다 낮을 수 있습니다. 해외 카드로는 개인 송금이나 훙바오(세뱃돈 봉투) 보내기를 할 수 없습니다.",
    steps: [
      "소액 결제(식당, 교통, 작은 가게): 1회 200위안 이하라면 수수료가 없습니다.",
      "고액 결제: 3%는 200위안을 넘는 부분만이 아니라 결제 금액 전체에 붙습니다. 예: 250위안 결제 시 수수료 7.50위안, 400위안 결제 시 수수료 12위안.",
      "외국인 한도: 1회 미화 5,000달러, 연간 미화 50,000달러. 계정 인증 방식에 따라 앱에 표시되는 한도는 더 낮을 수 있습니다.",
      // English "in-app balance top-up" dropped: no official English source.
      "해외 카드로 할 수 없는 것: 개인 간 송금, 훙바오 보내기.",
    ],
    warnings: [
      "이 수수료는 알리페이·위챗이 받는 것이지 내 은행이 받는 것이 아닙니다. 은행이 별도로 해외 결제 수수료를 받을 수도 있습니다.",
      "수수료 규정은 바뀔 수 있으니 최신 조건은 앱에서 확인하세요.",
    ],
    sources: FEES_SOURCES,
    related: [{ href: "/faq/alternatives-to-apps", label: "알리페이도 위챗페이도 안 될 때는?(영어)" }],
  },

  prepaid: {
    enPath: "/diagnose/prepaid-unsupported",
    title: "위챗이나 알리페이에서 카드가 안 되나요? 선불카드와 가상카드",
    description:
      "공식 방문객 가이드에 나온 알리페이·위챗 등록 가능 카드(Mastercard, Visa, JCB, Diners Club, Discover, 유니온페이)와 등록이 거절됐을 때 대처법.",
    lastUpdated: "최종 업데이트: 2026년 10월",
    cause:
      "공식 방문객 가이드에 따르면 외국인은 Mastercard, Visa, JCB, Diners Club, Discover 로고가 있는 국제 카드, 또는 유니온페이(UnionPay) 로고가 있는 중국 은행 카드를 등록할 수 있습니다. 일부 카드 발급 은행은 등록 요청을 거절할 수 있으며, 같은 가이드는 이 경우 발급 은행에 문의하라고 안내합니다.",
    steps: [
      "등록하려는 카드가 Mastercard, Visa, JCB, Diners Club, Discover 로고가 있는 국제 카드이거나, 중국 은행이 발급한 유니온페이 카드인지 확인하세요.",
      "등록이 거절되면 카드 발급 은행 고객센터에 문의하세요. 공식 가이드도 일부 은행이 등록을 거절할 수 있다고 밝히고 있습니다.",
      "목록에 해당하는 다른 은행 카드가 있다면 그 카드로 등록해 보세요.",
    ],
    alternatives: [
      "당장 카드를 등록할 수 없을 때를 대비해 현금도 조금 챙기세요.",
      "카카오페이·네이버페이·토스페이를 쓰고 있다면, 같은 공식 가이드에 따르면 이 앱으로 중국 본토에서 바로 QR 코드 결제를 할 수 있습니다.",
    ],
    sources: [SOURCES.NIA_GUIDE],
  },

  enable3ds: {
    enPath: "/diagnose/enable-3ds",
    title: "먼저 카드의 3D 시큐어를 켜세요",
    description:
      "해외 카드를 알리페이나 위챗에 등록하려면 발급 은행의 승인이 필요합니다. 등록이 계속 실패하면 은행 앱에서 3D 시큐어(Verified by Visa·Mastercard ID Check)를 켜세요.",
    lastUpdated: "최종 업데이트: 2026년 10월",
    // Same drops as zh-Hant: no "Alipay and WeChat require 3D Secure" or
    // "binding silently fails" (no official English source).
    cause:
      "3D 시큐어(은행에 따라 Verified by Visa 또는 Mastercard ID Check로 표시)는 카드 발급 은행이 제공하는 보안 기능입니다. 중국 국가이민관리국의 영어 방문객 가이드에 따르면, 국제 카드를 알리페이나 위챗에 등록하려면 해외 발급 은행의 승인이 필요하고, 일부 은행은 등록을 거절할 수 있습니다. 카드 등록이 계속 실패한다면 먼저 이 카드에 3D 시큐어가 켜져 있는지 확인하세요.",
    steps: [
      "은행 앱이나 인터넷 뱅킹을 여세요.",
      "카드 보안 설정에서 'Verified by Visa', 'Mastercard ID Check', '3D Secure', '온라인 결제 보안' 같은 항목을 찾으세요.",
      "설정을 켜세요. 바로 적용되는 은행도 있고, 문자로 확인을 요청하는 은행도 있습니다.",
      "알리페이나 위챗으로 돌아가 카드를 다시 추가하세요. 은행이 인증을 요구하면 SMS 인증번호나 은행 앱 승인 화면이 나타납니다.",
      "화면이 나타나면 바로 인증을 완료하세요.",
      "3D 시큐어 설정을 찾을 수 없다면 은행에 전화해 켜 달라고 요청하세요.",
    ],
    alternatives: ["은행에서 3D 시큐어를 켜기 어렵다면 다른 Visa 또는 Mastercard를 사용해 보세요."],
    sources: [SOURCES.NIA_GUIDE],
  },
};
