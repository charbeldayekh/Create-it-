import { NextRequest, NextResponse } from "next/server";
import { getClaudeClient, CLAUDE_MODEL } from "@/lib/anthropic";

const SYSTEM = `You are Sleiman's continuous coaching layer inside "Create It", an AI academy for content
creators. Given a snapshot of what the creator has and hasn't done yet, and their recent Reel scores if
any, recommend their single "priority focus" for this week plus 3-4 concrete next actions ordered by
impact. Be specific to their situation — reference what they've actually completed or skipped, and their
score trend if provided. Keep each action to one sentence they could act on today. Respond only in the
provided JSON schema.`;

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    priorityFocus: { type: "string" },
    nextActions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          why: { type: "string" },
        },
        required: ["title", "why"],
        additionalProperties: false,
      },
    },
  },
  required: ["priorityFocus", "nextActions"],
  additionalProperties: false,
} as const;

export async function POST(req: NextRequest) {
  const { niche, completedSections, recentScores, isPremium } = await req.json();

  const snapshot = `Niche: ${niche || "not chosen yet"}
Completed steps: ${completedSections?.length ? completedSections.join(", ") : "none yet"}
Recent Reel overall scores (most recent first): ${
    recentScores?.length ? recentScores.join(", ") : "no Reels analyzed yet"
  }
Plan: ${isPremium ? "Premium" : "Free"}`;

  try {
    const anthropic = getClaudeClient();
    const response = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 1200,
      system: SYSTEM,
      thinking: { type: "adaptive" },
      output_config: {
        effort: "medium",
        format: { type: "json_schema", schema: RESPONSE_SCHEMA },
      },
      messages: [{ role: "user", content: snapshot }],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    const parsed =
      textBlock && textBlock.type === "text" ? JSON.parse(textBlock.text) : null;
    if (!parsed) throw new Error("empty response");

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("coaching error", err);
    return NextResponse.json(
      { error: "Could not generate coaching right now." },
      { status: 500 }
    );
  }
}
