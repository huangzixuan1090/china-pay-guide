import { cookies } from "next/headers";
import { submitFeedback } from "@/app/actions/feedback";

// Async server component — reads a cookie to know if the user already voted.
// Server actions set the cookie and return without redirect; Next.js re-renders
// the component in place, showing the thank-you state with no page navigation.
// "Not really" still uses the CSS-only checkbox toggle so the textarea appears
// instantly (no network round-trip at all for that step).
export default async function FeedbackWidget({ nodeId }: { nodeId: string }) {
  const cookieStore = await cookies();
  const voted = cookieStore.get(`fb_${nodeId}`)?.value; // "yes-done" | "no-done"

  async function handleYes() {
    "use server";
    await submitFeedback(nodeId, "yes");
    const cs = await cookies();
    cs.set(`fb_${nodeId}`, "yes-done", { path: "/", maxAge: 2_592_000 }); // 30 days
  }

  async function handleComment(formData: FormData) {
    "use server";
    const skip = formData.get("skip") === "1";
    const raw = (formData.get("comment") as string)?.trim();
    const comment = skip || !raw ? undefined : raw;
    await submitFeedback(nodeId, "no", comment);
    const cs = await cookies();
    cs.set(`fb_${nodeId}`, "no-done", { path: "/", maxAge: 2_592_000 }); // 30 days
  }

  // ── Already voted ─────────────────────────────────────────────────────────
  if (voted === "yes-done" || voted === "no-done") {
    return (
      <div className="mt-4 bg-white border border-gray-200 rounded-xl px-6 py-5 text-center">
        <p className="text-sm text-gray-600">
          {voted === "yes-done"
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
      <input type="checkbox" id="fb-no-toggle" className="hidden peer/fb" />

      {/* Prompt panel — hidden once checkbox is checked */}
      <div className="peer-checked/fb:hidden">
        <p className="text-sm font-medium text-gray-700 mb-3">
          Did this answer your question?
        </p>
        <div className="flex gap-3">
          <form action={handleYes} className="flex-1">
            <button
              type="submit"
              className="w-full text-sm border border-gray-200 hover:border-green-300 hover:bg-green-50 text-gray-700 px-4 py-2.5 rounded-lg transition-colors"
            >
              👍 Yes
            </button>
          </form>
          <label
            htmlFor="fb-no-toggle"
            className="flex-1 text-sm border border-gray-200 hover:border-amber-300 hover:bg-amber-50 text-gray-700 px-4 py-2.5 rounded-lg transition-colors cursor-pointer text-center"
          >
            👎 Not really
          </label>
        </div>
      </div>

      {/* Comment panel — revealed when checkbox is checked */}
      <form action={handleComment} className="hidden peer-checked/fb:block">
        <p className="text-sm font-medium text-gray-700 mb-2">
          What were you looking for?
        </p>
        <p className="text-xs text-gray-400 mb-3">
          Tell us what wasn&apos;t covered — we&apos;ll add it.
        </p>
        <textarea
          name="comment"
          rows={3}
          placeholder="e.g. I wanted to know how to top up without a Chinese bank card"
          className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-400 resize-none"
        />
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
