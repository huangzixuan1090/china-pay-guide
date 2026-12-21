export const CONTENT_REDIRECTS = [
  { source: "/diagnose/payment-declined", destination: "/faq/payment-declined" },
  { source: "/diagnose/restricted-sudden", destination: "/faq/account-restricted-sudden" },
  { source: "/faq/wechat-needs-sponsor", destination: "/diagnose/wechat-register" },
  { source: "/errors/chinese-bank-card-required", destination: "/diagnose/restricted-china-card" },
] as const;

export const REDIRECTED_PATHS = new Set<string>(
  CONTENT_REDIRECTS.map((redirect) => redirect.source)
);
