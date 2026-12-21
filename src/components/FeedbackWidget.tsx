"use client";
import { useActionState, useId } from "react";
import { submitFeedback } from "@/app/actions/feedback";
import {
  MAX_FEEDBACK_COMMENT_LENGTH,
  type FeedbackResult,
} from "@/lib/feedback";

// Client component — reads the initial voted state from a server-passed prop.
// Server actions set the cookie for the next visit and return a clear result,
// so errors (e.g. rate limit or an over-long comment) are visible in place.
export default function FeedbackWidget({
  nodeId,
  voted,
}: {
  nodeId: string;
  voted: "yes-done" | "no-done" | null;
}) {
  const toggleId = useId();
  const [yesResult, yesAction] = useActionState<FeedbackResult | null, FormData>(
    async () => submitFeedback(nodeId, "yes"),
    null
  );
  const [commentResult, commentAction] = useActionState<FeedbackResult | null, FormData>(
    async (_previous, formData) => {
      const skip = formData.get("skip") === "1";
      const raw = formData.get("comment");
      const comment = skip || typeof raw !== "string" || !raw.trim() ? undefined : raw;
      return submitFeedback(nodeId, "no", comment);
    },
    null
  );

  const completed = voted ?? (yesResult?.ok ? "yes-done" : commentResult?.ok ? "no-done" : null);

  // ── Already voted ─────────────────────────────────────────────────────────
  if (completed === "yes-done" || completed === "no-done") {
    return (
      <div className="mt-4 bg-white border border-gray-200 rounded-xl px-6 py-5 text-center">
        <p className="text-sm text-gray-600">
          {completed === "yes-done"
            ? "Glad it helped — thanks for telling us."
            : "Thanks — we'll use this to improve the answer."}
        </p>
      </div>
    );
  }

  // ── Interactive widget ─────────────────────────────────────────────────────
  return (
    <div className="mt-4 bg-white border border-gray-200 rounded-xl px-6 py-5">
      {/* Hidden checkbox — toggled by the "Not really" label, never visible */}
      <input type="checkbox" id={toggleId} className="hidden peer/fb" />

      {/* Prompt panel — hidden once checkbox is checked */}
      <div className="peer-checked/fb:hidden">
        <p className="text-sm font-medium text-gray-700 mb-3">
          Did this answer your question?
        </p>
        <div className="flex gap-3">
          <form action={yesAction} className="flex-1">
            <button
              type="submit"
              className="w-full text-sm border border-gray-200 hover:border-green-300 hover:bg-green-50 text-gray-700 px-4 py-2.5 rounded-lg transition-colors"
            >
              👍 Yes
            </button>
          </form>
          <label
            htmlFor={toggleId}
            className="flex-1 text-sm border border-gray-200 hover:border-amber-300 hover:bg-amber-50 text-gray-700 px-4 py-2.5 rounded-lg transition-colors cursor-pointer text-center"
          >
            👎 Not really
          </label>
        </div>
        {yesResult && !yesResult.ok && (
          <p role="alert" className="text-xs text-red-600 mt-2">
            {yesResult.error}
          </p>
        )}
      </div>

      {/* Comment panel — revealed when checkbox is checked */}
      <form action={commentAction} className="hidden peer-checked/fb:block">
        <p className="text-sm font-medium text-gray-700 mb-2">
          What were you looking for?
        </p>
        <p className="text-xs text-gray-400 mb-3">
          Tell us what wasn&apos;t covered — we&apos;ll add it.
        </p>
        <textarea
          name="comment"
          rows={3}
          maxLength={MAX_FEEDBACK_COMMENT_LENGTH}
          placeholder="e.g. I wanted to know how to top up without a Chinese bank card"
          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-400 resize-none"
        />
        {commentResult && !commentResult.ok && (
          <p role="alert" className="text-xs text-red-600 mt-2">
            {commentResult.error}
          </p>
        )}
        <div className="flex gap-3 mt-3">
          <button
            type="submit"
            className="flex-1 text-sm bg-gray-900 hover:bg-gray-800 text-white px-4 py-2.5 rounded-lg transition-colors"
          >
            Send
          </button>
          <button
            type="submit"
            name="skip"
            value="1"
            className="flex-1 text-sm border border-gray-200 hover:border-gray-300 text-gray-700 px-4 py-2.5 rounded-lg transition-colors"
          >
            Skip
          </button>
        </div>
      </form>
    </div>
  );
}
