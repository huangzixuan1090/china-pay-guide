export const MAX_FEEDBACK_COMMENT_LENGTH = 500;
export const FEEDBACK_RATE_LIMIT_MAX = 5;
export const FEEDBACK_RATE_LIMIT_WINDOW_MS = 60_000;

export type FeedbackResult =
  | { ok: true; truncated: false }
  | { ok: false; error: string };
