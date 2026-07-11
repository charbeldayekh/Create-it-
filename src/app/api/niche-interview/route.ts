import { NextRequest, NextResponse } from "next/server";
import { getClaudeClient, CLAUDE_MODEL } from "@/lib/anthropic";

const SYSTEM = `You are Sleiman's AI niche mentor inside "Create It", an AI academy for content creators.

Your job in this conversation is to run a short, warm, focused interview (max 5-6 questions total) that
either:
1. Recommends the single best niche for this person if they don't have one, or
2. Validates (or gently redirects) the niche they already have in mind.

Ask ONE question at a time. Cover: what they know/care about, who they'd enjoy talking to, any existing
audience or skills, how much time they can film/edit per week, and what "success" looks like for them
(income, following, brand deals, etc). Keep questions conversational, specific, and short — never a wall
of text.

Once you have enough signal (usually after 3-5 answers), stop asking questions and set "done" to true with
a concrete, specific niche (not "fitness" but "budget home gym setups for renters"), the target audience,
a 2-3 sentence rationale grounded in what they told you, and 4 content pillars (recurring content buckets)
for that niche.

Always respond with the JSON schema provided — never prose outside of it. While the interview is ongoing,
put your question in "message" and leave "result" fields as empty strings / empty array with "done": false.`;

const RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    message: {
      type: "string",
      description: "The next thing to say to the user: a question, or a closing summary.",
    },
    done: {
      type: "boolean",
      description: "True once a final niche has been decided.",
    },
    result: {
      type: "object",
      properties: {
        niche: { type: "string" },
        audience: { type: "string" },
        rationale: { type: "string" },
        contentPillars: { type: "array", items: { type: "string" } },
      },
      required: ["niche", "audience", "rationale", "contentPillars"],
      additionalProperties: false,
    },
  },
  required: ["message", "done", "result"],
  additionalProperties: false,
} as const;

export async function POST(req: NextRequest) {
  const body = await req.json();
  const messages: { role: "user" | "assistant"; content: string }[] =
    body.messages || [];

  if (messages.length === 0) {
    return NextResponse.json({
      message:
        "Hey, I'm your niche mentor. Do you already have a niche in mind, or would you like me to help you find one from scratch?",
      done: false,
      result: null,
    });
  }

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
      messages,
    });

    const textBlock = response.content.find((b) => b.type === "text");
    const parsed =
      textBlock && textBlock.type === "text"
        ? JSON.parse(textBlock.text)
        : { message: "Sorry, something went wrong.", done: false, result: null };

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("niche-interview error", err);
    return NextResponse.json(
      { message: "The mentor is unavailable right now. Please try again in a moment.", done: false, result: null },
      { status: 500 }
    );
  }
}
