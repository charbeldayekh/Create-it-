import { NextRequest, NextResponse } from "next/server";
import { getClaudeClient, CLAUDE_MODEL } from "@/lib/anthropic";
import type Anthropic from "@anthropic-ai/sdk";

const SYSTEM = `You are Sleiman's Reel Analyzer inside "Create It", an AI academy for content creators.
Score the Reel described by the creator on six dimensions, each 1-10 (10 = best in class for short-form):
hook (first 1-3 seconds), pacing, storytelling/structure, captions (on-screen text quality, not the
social caption), CTA (clarity and placement), and camera presence (energy, eye contact, confidence).

If a single video frame is attached, use it only to assess camera presence, framing, and visual quality —
do not over-index on one frame for pacing or storytelling, which should come from the transcript and
timing the creator provided. If no frame is attached, base camera presence on how the creator describes
their on-camera delivery and say so plainly in the summary.

overallScore is a holistic 1-10, not a simple average — weigh the hook and pacing most heavily since
those decide retention. Give 4-6 specific, actionable improvements tied to what you actually saw/read —
never generic advice like "be more engaging". Respond only in the provided JSON schema.`;

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    hookScore: { type: "integer" },
    pacingScore: { type: "integer" },
    storytellingScore: { type: "integer" },
    captionsScore: { type: "integer" },
    ctaScore: { type: "integer" },
    cameraPresenceScore: { type: "integer" },
    overallScore: { type: "integer" },
    summary: { type: "string" },
    improvements: { type: "array", items: { type: "string" } },
  },
  required: [
    "hookScore",
    "pacingScore",
    "storytellingScore",
    "captionsScore",
    "ctaScore",
    "cameraPresenceScore",
    "overallScore",
    "summary",
    "improvements",
  ],
  additionalProperties: false,
} as const;

export async function POST(req: NextRequest) {
  const { transcript, durationSeconds, platform, imageBase64, niche } =
    await req.json();

  if (!transcript || !transcript.trim()) {
    return NextResponse.json(
      { error: "Paste the Reel's transcript or caption text first." },
      { status: 400 }
    );
  }

  const contextText = `Niche: ${niche || "not specified"}
Platform: ${platform || "not specified"}
Duration: ${durationSeconds ? `${durationSeconds} seconds` : "not specified"}

Transcript / on-screen text (in order):
${transcript}

${
  imageBase64
    ? "A single representative frame from this Reel is attached — use it only for camera presence and visual quality."
    : "No video frame was attached — infer camera presence from how the creator describes their delivery, if at all, and note that in the summary."
}`;

  const content: Anthropic.Messages.ContentBlockParam[] = [
    { type: "text", text: contextText },
  ];

  if (imageBase64) {
    const match = /^data:(image\/\w+);base64,(.*)$/.exec(imageBase64);
    if (match) {
      content.unshift({
        type: "image",
        source: {
          type: "base64",
          media_type: match[1] as "image/jpeg" | "image/png" | "image/webp" | "image/gif",
          data: match[2],
        },
      });
    }
  }

  try {
    const anthropic = getClaudeClient();
    const response = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 2000,
      system: SYSTEM,
      thinking: { type: "adaptive" },
      output_config: {
        effort: "medium",
        format: { type: "json_schema", schema: RESPONSE_SCHEMA },
      },
      messages: [{ role: "user", content }],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    const parsed =
      textBlock && textBlock.type === "text" ? JSON.parse(textBlock.text) : null;
    if (!parsed) throw new Error("empty response");

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("reel-analyzer error", err);
    return NextResponse.json(
      { error: "Could not analyze this Reel right now." },
      { status: 500 }
    );
  }
}
