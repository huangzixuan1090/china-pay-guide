// Small language link shown only on the zh-Hant pilot page pairs.
// Plain <a>: the two languages use different root layouts, so this is a full
// page load either way.
export default function LangSwitch({
  href,
  to,
  className = "",
}: {
  href: string;
  to: "en" | "zh-Hant";
  className?: string;
}) {
  return (
    <a
      href={href}
      hrefLang={to}
      lang={to}
      className={`inline-flex items-center gap-1 text-xs underline underline-offset-4 hover:opacity-70 ${className}`}
    >
      {to === "zh-Hant" ? "繁體中文" : "English"}
    </a>
  );
}
