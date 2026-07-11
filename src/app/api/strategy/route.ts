import { NextRequest, NextResponse } from "next/server";
import { askClaude } from "@/lib/anthropic";

const SYSTEM = `You are Sleiman's personal growth strategist inside "Create It", an AI academy for
content creators. Using the creator's niche and their answers about goals, audience, filming style,
existing products, and experience level, write a tailored growth strategy.

Format as plain text with this structure:

## Your growth strategy
A 2-3 sentence framing of the overall approach given who they are.

## Content approach
- 3-5 bullets on formats/tones/pillars suited to their filming style and experience level.

## Platform focus
- Which platform(s) to prioritize first and why, given their goals and time constraints.

## Monetization path
- A realistic sequence (not everything at once) for turning this into income, tied to their stated
  products/goals.

## First 30 days
- 4-6 concrete, ordered actions to take in the next month.

Be specific to what they told you — never generic "post consistently" advice without tying it to their
actual situation. Keep it encouraging but honest about tradeoffs (e.g. low time budget means slower growth).`;

export async function POST(req: NextRequest) {
  const { niche, goals, audience, filmingStyle, products, experience } =
    await req.json();

  if (!niche || !goals) {
    return NextResponse.json(
      { error: "niche and goals are required" },
      { status: 400 }
    );
  }

  const userMessage = `Niche: ${niche}
Goals: ${goals}
Audience they want to reach: ${audience || "not specified"}
Filming style / comfort on camera: ${filmingStyle || "not specified"}
Existing products or services: ${products || "none yet"}
Experience level: ${experience || "not specified"}

Write my tailored growth strategy.`;

  try {
    const plan = await askClaude({
      system: SYSTEM,
      messages: [{ role: "user", content: userMessage }],
      maxTokens: 3000,
      reason: true,
      effort: "high",
    });
    return NextResponse.json({ plan });
  } catch (err) {
    console.error("strategy error", err);
    return NextResponse.json(
      { error: "Could not generate your strategy right now." },
      { status: 500 }
    );
  }
}
