import diagnosisData from "@/data/diagnosis.json";
import type { RelatedLink, Source } from "@/data/types";

export type DiagnosisOption = { label: string; next: string };

export type DiagnosisNode = {
  id: string;
  question?: string;
  options?: DiagnosisOption[];
  isResult?: boolean;
  title?: string;
  cause?: string;
  metaDescription?: string;
  steps?: string[];
  alternatives?: string[];
  sources?: Source[];
  related?: RelatedLink[];
  lastModified?: string;
  canonicalPath?: string;
};

// JSON imports widen literal keys, so assert the shape once here instead of in
// every page/route that loads the decision tree.
export const diagnosisNodes = diagnosisData as Record<string, DiagnosisNode>;

/** Convert a result node ID (result_link_card) to its public slug (link-card). */
export function nodeIdToSlug(id: string): string {
  return id.replace(/^result_/, "").replace(/_/g, "-");
}

/** Convert a public result slug (link-card) back to its node ID (result_link_card). */
export function slugToNodeId(slug: string): string {
  return "result_" + slug.replace(/-/g, "_");
}
