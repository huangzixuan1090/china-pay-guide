import type { Source } from "@/data/i18n/types";

export default function SourceList({ sources, separator }: { sources: Source[]; separator: string }) {
  return (
    <>
      {sources.map((s, i) => (
        <span key={s.url}>
          {i > 0 && separator}
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">
            {s.label}
          </a>
        </span>
      ))}
    </>
  );
}
