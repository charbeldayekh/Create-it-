import Link from "next/link";
import { LinkButton } from "@/components/ui/button";
import { Card, Badge } from "@/components/ui/card";
import { features } from "@/lib/features";
import { HeroPrompt } from "@/components/hero-prompt";
import { QuickStarts } from "@/components/quick-starts";
import { OrbitDiagram } from "@/components/orbit-diagram";

const marqueeWords = [
  "Niche clarity",
  "Competitor intel",
  "Viral hooks",
  "Editing systems",
  "Monetization",
  "Consistency",
];

const philosophySteps = [
  {
    step: "Teach",
    detail:
      "Every section opens with a short lesson from Anthony before the AI touches your business.",
  },
  {
    step: "Generate",
    detail:
      "Once you understand the strategy, the AI applies it to your niche, audience, and goals.",
  },
  {
    step: "Improve",
    detail:
      "Continuous coaching tracks your progress and keeps nudging the plan forward.",
  },
];

export default function Home() {
  return (
    <div className="grain">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent-2/20 blur-[140px]" />
        <div className="relative mx-auto max-w-5xl px-6 pb-16 pt-28 text-center">
          <Badge>An AI academy, not just a generator</Badge>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            What will you
            <span className="block gradient-text">create today?</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            Create It is the AI mentor, strategist, and coach for creators —
            built on Sleiman&rsquo;s proven framework. Discover your niche,
            study the competition, generate a month of content, and get
            scored feedback on every Reel you post.
          </p>

          <HeroPrompt />
          <QuickStarts />

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LinkButton href="/pricing" variant="secondary">
              See pricing
            </LinkButton>
          </div>
        </div>
        <div className="overflow-hidden border-t border-border py-4">
          <div className="animate-marquee flex w-max gap-12 text-sm font-semibold uppercase tracking-widest text-muted">
            {[...marqueeWords, ...marqueeWords].map((word, i) => (
              <span key={i} className="flex items-center gap-12">
                {word} <span className="text-accent">&bull;</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="border-b border-border bg-surface/40">
        <div className="mx-auto grid max-w-5xl items-center gap-16 px-6 py-20 lg:grid-cols-2">
          <div>
            <Badge tone="muted">Core philosophy</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Teach first. Generate second. Improve continuously.
            </h2>
            <p className="mt-4 text-muted">
              This isn&rsquo;t just an AI generator &mdash; it&rsquo;s an AI
              academy, mentor, strategist, and coach combined into one
              platform, running on a loop that never stops turning.
            </p>
            <div className="mt-8 space-y-5">
              {philosophySteps.map((p, i) => (
                <div key={p.step} className="flex gap-4">
                  <span className="font-display text-2xl font-bold text-muted/40">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">
                      {p.step}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{p.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <OrbitDiagram />
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="max-w-2xl">
          <Badge>What&rsquo;s inside</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            Six systems. One growth engine.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {features.map((f) => (
            <Link key={f.slug} href={f.href} className="group">
              <Card className="h-full transition-colors group-hover:border-accent-2">
                <span className="font-display text-4xl font-bold text-muted/40 group-hover:text-accent-2">
                  {f.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{f.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  Explore <span aria-hidden>&rarr;</span>
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* CapCut callout */}
      <section className="border-y border-border bg-surface/40">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-16 text-center sm:flex-row sm:text-left sm:justify-between">
          <div>
            <Badge tone="muted">Bonus lesson</Badge>
            <h3 className="mt-3 font-display text-2xl font-semibold">
              Learn to edit your Reels in CapCut
            </h3>
            <p className="mt-2 max-w-lg text-sm text-muted">
              A step-by-step walkthrough of the exact CapCut workflow Anthony
              uses to cut, caption, and pace every Reel.
            </p>
          </div>
          <LinkButton href="/capcut" variant="secondary">
            Watch the tutorial
          </LinkButton>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Your next Reel starts with a plan, not guesswork.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Start free with niche discovery. Upgrade to Premium for monthly
          mentoring sessions with Sleiman.
        </p>
        <div className="mt-8 flex justify-center">
          <LinkButton href="/onboarding" size="lg">
            Start building &rarr;
          </LinkButton>
        </div>
      </section>
    </div>
  );
}
