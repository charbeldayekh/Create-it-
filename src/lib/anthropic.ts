import Anthropic from "@anthropic-ai/sdk";

// Server-only module: import this file exclusively from app/api/**/route.ts
// handlers. ANTHROPIC_API_KEY must never reach a "use client" component.
if (typeof window !== "undefined") {
  throw new Error("lib/anthropic.ts must only be imported on the server");
}

let client: Anthropic | null = null;

export function getClaudeClient(): Anthropic {
  if (!client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error(
        "ANTHROPIC_API_KEY is not set. Add it to .env.local (see .env.example)."
      );
    }
    client = new Anthropic({ apiKey });
  }
  return client;
}

export const CLAUDE_MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-4-8";

type AskOptions = {
  system: string;
  messages: { role: "user" | "assistant"; content: string }[];
  maxTokens?: number;
  reason?: boolean; // enable adaptive thinking for deeper synthesis tasks
  effort?: "low" | "medium" | "high";
};

/** Single-shot text completion helper used by every /api route. */
export async function askClaude({
  system,
  messages,
  maxTokens = 4096,
  reason = false,
  effort = "medium",
}: AskOptions): Promise<string> {
  const anthropic = getClaudeClient();

  const response = await anthropic.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: maxTokens,
    system,
    messages,
    ...(reason
      ? {
          thinking: { type: "adaptive" as const },
          output_config: { effort },
        }
      : {}),
  });

  const textBlock = response.content.find((block) => block.type === "text");
  return textBlock && textBlock.type === "text" ? textBlock.text : "";
}
