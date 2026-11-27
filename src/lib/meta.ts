/** Truncate at a word boundary so auto-generated meta descriptions are not cut mid-word. */
export function truncateAtWord(text: string, max = 150): string {
  const normalized = text.trim().replace(/\s+/g, " ");
  if (normalized.length <= max) return normalized;
  const sliced = normalized.slice(0, max);
  const lastSpace = sliced.lastIndexOf(" ");
  const trimmed = (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:–—-]\s*$/, "");
  return `${trimmed}…`;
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
