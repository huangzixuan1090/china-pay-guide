/** Truncate at a word boundary so auto-generated meta descriptions are not cut mid-word. */
export function truncateAtWord(text: string, max = 150): string {
  const normalized = text.trim().replace(/\s+/g, " ");
  if (normalized.length <= max) return normalized;
  const sliced = normalized.slice(0, max);
  const lastSpace = sliced.lastIndexOf(" ");
  const trimmed = (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:–—-]\s*$/, "");
  return `${trimmed}…`;
}

export function assertIsoDate(iso: string | undefined, label: string): string {
  if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new Error(`Missing YYYY-MM-DD date for ${label}`);
  }
  return iso;
}

export function formatIsoDate(iso: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const [, year, month, day] = match;
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  );
}

/** Format a YYYY-MM-DD date as month + year, e.g. "December 2026". */
export function formatMonthYear(iso: string): string | null {
  const match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(iso);
  if (!match) return null;
  const [, year, month] = match;
  return new Date(Date.UTC(Number(year), Number(month) - 1, 1)).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", timeZone: "UTC" }
  );
}

/** Format a YYYY-MM-DD date in day-month-year order, e.g. "27 October 2026". */
export function formatIsoDateDayMonthYear(iso: string): string | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const [, year, month, day] = match;
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).toLocaleDateString(
    "en-GB",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  );
}
