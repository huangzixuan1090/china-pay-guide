"use server";

import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import {
  FEEDBACK_RATE_LIMIT_MAX,
  FEEDBACK_RATE_LIMIT_WINDOW_MS,
  MAX_FEEDBACK_COMMENT_LENGTH,
  type FeedbackResult,
} from "@/lib/feedback";

// Simple in-memory rate limit per feedback target. This keeps no identifiers
// and adds no persistence: the counters live only for this server instance.
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

function allowFeedback(nodeId: string): boolean {
  const now = Date.now();
  if (rateLimitBuckets.size > 1000) {
    for (const [key, bucket] of rateLimitBuckets) {
      if (bucket.resetAt <= now) rateLimitBuckets.delete(key);
    }
  }
  const existing = rateLimitBuckets.get(nodeId);
  if (!existing || existing.resetAt <= now) {
    rateLimitBuckets.set(nodeId, {
      count: 1,
      resetAt: now + FEEDBACK_RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }
  if (existing.count >= FEEDBACK_RATE_LIMIT_MAX) return false;
  existing.count += 1;
  return true;
}

// Simple file-based store — works locally and in any persistent server env.
// On Vercel (ephemeral filesystem), writes go to /tmp and survive for the
// lifetime of the function instance only. Replace with a real store
// (e.g. Posthog event, Supabase insert) when you need durable feedback.
export async function submitFeedback(
  nodeId: string,
  response: "yes" | "no",
  comment?: string,
): Promise<FeedbackResult> {
  if (response !== "yes" && response !== "no") {
    return { ok: false, error: "Invalid feedback response." };
  }
  if (!/^[a-z0-9_]{1,64}$/.test(nodeId)) {
    return { ok: false, error: "Invalid feedback target." };
  }

  const trimmedComment = typeof comment === "string" ? comment.trim() : "";
  if (trimmedComment.length > MAX_FEEDBACK_COMMENT_LENGTH) {
    return {
      ok: false,
      error: `Comment is too long (maximum ${MAX_FEEDBACK_COMMENT_LENGTH} characters).`,
    };
  }
  if (!allowFeedback(nodeId)) {
    return {
      ok: false,
      error: "Too many feedback submissions. Please try again shortly.",
    };
  }

  const record: Record<string, string> = {
    nodeId,
    response,
    ts: new Date().toISOString(),
  };
  if (trimmedComment) {
    record.comment = trimmedComment;
  }

  // Use /tmp on Vercel (only writable dir); fall back to project root locally.
  const dir = process.env.VERCEL ? "/tmp" : process.cwd();
  const filePath = path.join(dir, "feedback.jsonl");

  try {
    await fs.appendFile(filePath, JSON.stringify(record) + "\n", "utf8");
  } catch {
    // Best-effort — never let a write failure break the UI flow.
  }

  try {
    const cookieStore = await cookies();
    cookieStore.set(`fb_${nodeId}`, response === "yes" ? "yes-done" : "no-done", {
      path: "/",
      maxAge: 2_592_000, // 30 days
    });
  } catch {
    // Cookie access is unavailable outside a request context (e.g. tests).
  }

  return { ok: true, truncated: false };
}
