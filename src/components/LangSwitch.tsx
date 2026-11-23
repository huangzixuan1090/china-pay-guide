// Language links shown only on the translation pilot pages.
// Plain <a>: each language uses its own root layout, so switching is a full
// page load either way.
import { LOCALE_LABEL, LOCALE_ORDER, localePath, type Locale, type PilotPath } from "@/lib/i18n";

export default function LangSwitch({
  enPath,
  current,
  className = "",
}: {
  enPath: PilotPath;
  current: Locale;
  className?: string;
}) {
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 text-xs ${className}`}>
      {LOCALE_ORDER.map((locale, i) => (
        <span key={locale} className="inline-flex items-center gap-x-2">
          {i > 0 && <span aria-hidden="true">·</span>}
          {locale === current ? (
            <span lang={locale} aria-current="page" className="font-semibold">
              {LOCALE_LABEL[locale]}
            </span>
          ) : (
            <a
              href={localePath(enPath, locale)}
              hrefLang={locale}
              lang={locale}
              className="underline underline-offset-4 hover:opacity-70"
            >
              {LOCALE_LABEL[locale]}
            </a>
          )}
        </span>
      ))}
    </span>
  );
}
