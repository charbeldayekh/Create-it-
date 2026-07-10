import { VideoLesson } from "@/components/video-lesson";
import { Card, Badge } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";

const steps = [
  {
    title: "Import & rough cut",
    detail:
      "Drop your clips onto the timeline in shot order. Trim dead air first — CapCut's speed-ramp tool comes later, not now.",
  },
  {
    title: "Pacing pass",
    detail:
      "Cut on action, not on silence. Aim for a new visual beat every 1.5-2.5 seconds during the hook, then let it breathe once you've earned attention.",
  },
  {
    title: "Captions",
    detail:
      "Use CapCut's auto-captions, then hand-edit for punctuation and emphasis. Style presets: bold sans, high contrast, 2-3 words on screen at once.",
  },
  {
    title: "Sound design",
    detail:
      "Duck trending audio under your voiceover instead of muting it entirely — layered sound reads as more produced without extra effort.",
  },
  {
    title: "Export settings",
    detail:
      "1080x1920, 30fps minimum, highest bitrate CapCut offers. Export a watermark-free version if you're on CapCut Pro.",
  },
];

export default function CapCutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Badge tone="muted">Bonus lesson</Badge>
      <h1 className="mt-4 font-display text-4xl font-bold">
        Editing your Reels in CapCut
      </h1>
      <p className="mt-2 max-w-xl text-muted">
        The exact CapCut workflow Anthony uses to take a raw clip from &ldquo;filmed
        it&rdquo; to &ldquo;ready to post&rdquo; in under 20 minutes.
      </p>

      <div className="mt-8">
        <VideoLesson
          title="The CapCut editing workflow, start to finish"
          minutes={9}
          description="Import, pacing, captions, sound design, and export settings — the whole pipeline in one walkthrough."
        />
      </div>

      <div className="mt-10 space-y-4">
        {steps.map((s, i) => (
          <Card key={s.title} className="flex gap-4">
            <span className="font-display text-2xl font-bold text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{s.detail}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-10 text-center">
        <h2 className="font-display text-xl font-semibold">
          Ready to put it into practice?
        </h2>
        <p className="mt-2 text-sm text-muted">
          Get your next Reel scored by the Reel Analyzer once it&rsquo;s edited.
        </p>
        <div className="mt-4 flex justify-center">
          <LinkButton href="/reel-analyzer">Go to Reel Analyzer &rarr;</LinkButton>
        </div>
      </Card>
    </div>
  );
}
