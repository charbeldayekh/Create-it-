import { NextRequest, NextResponse } from "next/server";
import { getClaudeClient, CLAUDE_MODEL } from "@/lib/anthropic";

const SYSTEM = `You are Sleiman's content engine inside "Create It", an AI academy for content creators.
Generate one month of short-form content (12 posts, 3 per week across 4 weeks) tailored to the creator's
niche and strategy. Every post must be genuinely different in angle — do not repeat the same hook
structure twice in a row.

For each post include: the week number (1-4), a short day label (e.g. "Mon"), a scroll-stopping hook
(the first line/shot), a script outline (beats, not a verbatim script — 3-5 short bullets as one string
separated by " / "), a caption (with 1-2 relevant hashtags baked in), a call to action, concrete filming
instructions (framing, props, location), one specific editing note (pacing, captions, transitions,
music mood), a recommended posting time, and one monetization idea this post supports (affiliate link,
own product plug, lead magnet, none — vary these, don't sell in every single post).

Respond only in the provided JSON schema.`;

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    cadence: {
      type: "string",
      description: "One sentence on the recommended posting cadence and why.",
    },
    posts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          week: { type: "integer" },
          day: { type: "string" },
          hook: { type: "string" },
          scriptOutline: { type: "string" },
          caption: { type: "string" },
          cta: { type: "string" },
          filmingInstructions: { type: "string" },
          editingAdvice: { type: "string" },
          postingTime: { type: "string" },
          monetizationIdea: { type: "string" },
        },
        required: [
          "week",
          "day",
          "hook",
          "scriptOutline",
          "caption",
          "cta",
          "filmingInstructions",
          "editingAdvice",
          "postingTime",
          "monetizationIdea",
        ],
        additionalProperties: false,
      },
    },
  },
  required: ["cadence", "posts"],
  additionalProperties: false,
} as const;

export async function POST(req: NextRequest) {
  const { niche, strategySummary } = await req.json();
  if (!niche) {
    return NextResponse.json({ error: "niche is required" }, { status: 400 });
  }

  try {
    const anthropic = getClaudeClient();
    const response = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 6000,
      system: SYSTEM,
      thinking: { type: "adaptive" },
      output_config: {
        effort: "high",
        format: { type: "json_schema", schema: RESPONSE_SCHEMA },
      },
      messages: [
        {
          role: "user",
          content: `Niche: ${niche}\nStrategy context: ${
            strategySummary || "no additional strategy provided yet"
          }\n\nGenerate this month's content calendar.`,
        },
      ],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    const parsed =
      textBlock && textBlock.type === "text" ? JSON.parse(textBlock.text) : null;

    if (!parsed) throw new Error("empty response");
    return NextResponse.json(parsed);
  } catch (err) {
    console.error("content-calendar error", err);
    return NextResponse.json(
      { error: "Could not generate the calendar right now." },
      { status: 500 }
    );
  }
}
