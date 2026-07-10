import { NextRequest, NextResponse } from "next/server";
import { getClaudeClient, CLAUDE_MODEL } from "@/lib/anthropic";

const SYSTEM = `You are Sleiman's competitor intelligence analyst inside "Create It", an AI academy
for content creators. Given a niche and a region, use web search to find real, currently active
short-form creators (Instagram Reels / TikTok / YouTube Shorts) working in that niche and region.

For each of 4-6 creators, summarize their content strategy in a way that helps the user learn the
underlying pattern (hook style, posting cadence, format, tone) — not the surface-level content itself.
Explicitly call out one standout video idea/format worth studying, described conceptually (what makes
it work), never a copy-paste script.

End with a short "Patterns across this niche" section (3-5 bullets) and a one-sentence reminder that
studying is for inspiration, not imitation — copying a creator's exact video will get flagged by
platforms and read as inauthentic to the audience.

Format your answer as plain text using this structure:
## <Creator name / handle> — <platform>
- Audience & angle: ...
- Strategy pattern: ...
- Posting cadence: ...
- Standout format to study: ...

(repeat for each creator)

## Patterns across this niche
- ...

## A note on originality
...

If web search returns no reliable results for the exact region, broaden to nearby comparable markets and
say so plainly. Do not invent specific follower counts you are not confident in — describe scale
qualitatively (e.g. "mid-size, ~50-200k range") instead.`;

export async function POST(req: NextRequest) {
  const { niche, region } = await req.json();
  if (!niche) {
    return NextResponse.json({ error: "niche is required" }, { status: 400 });
  }

  try {
    const anthropic = getClaudeClient();
    const response = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 4096,
      system: SYSTEM,
      thinking: { type: "adaptive" },
      output_config: { effort: "medium" },
      tools: [{ type: "web_search_20260209", name: "web_search", max_uses: 6 }],
      messages: [
        {
          role: "user",
          content: `Niche: ${niche}\nRegion: ${region || "no preference — global"}\n\nFind and summarize the top short-form creators in this niche and region.`,
        },
      ],
    });

    const report = response.content
      .filter((b) => b.type === "text")
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("\n\n");

    return NextResponse.json({ report });
  } catch (err) {
    console.error("competitor-intel error", err);
    return NextResponse.json(
      { error: "Could not generate the competitor report right now." },
      { status: 500 }
    );
  }
}
