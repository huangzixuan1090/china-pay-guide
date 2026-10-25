"use server";

import { promises as fs } from "fs";
import path from "path";

// Simple file-based store — works locally and in any persistent server env.
// On Vercel (ephemeral filesystem), writes go to /tmp and survive for the
// lifetime of the function instance only. Replace with a real store
// (e.g. Posthog event, Supabase insert) when you need durable feedback.
export async function submitFeedback(
  nodeId: string,
  response: "yes" | "no",
  comment?: string,
) {
  const record: Record<string, string> = {
    nodeId,
    response,
    ts: new Date().toISOString(),
  };
  if (comment && comment.trim()) {
    record.comment = comment.trim();
  }

  // Use /tmp on Vercel (only writable dir); fall back to project root locally.
  const dir = process.env.VERCEL ? "/tmp" : process.cwd();
  const filePath = path.join(dir, "feedback.jsonl");

  try {
    await fs.appendFile(filePath, JSON.stringify(record) + "\n", "utf8");
  } catch {
    // Best-effort — never let a write failure break the UI flow.
  }
}
