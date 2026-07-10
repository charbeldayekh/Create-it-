"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, Badge } from "@/components/ui/card";
import { Button, LinkButton } from "@/components/ui/button";
import { useProfile } from "@/lib/store";
import { features } from "@/lib/features";

type Coaching = {
  priorityFocus: string;
  nextActions: { title: string; why: string }[];
};

const journey = [
  { key: "niche", label: "Discover Your Niche", href: "/onboarding" },
  { key: "competitors", label: "Competitor Intelligence", href: "/competitors" },
  { key: "strategy", label: "Personalized Strategy", href: "/strategy" },
  { key: "calendar", label: "Monthly Content Engine", href: "/calendar" },
];

export default function DashboardPage() {
  const { profile } = useProfile();
  const [coaching, setCoaching] = useState<Coaching | null>(null);
  const [loading, setLoading] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  async function getCoaching() {
    setLoading(true);
    try {
      const res = await fetch("/api/coaching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          niche: profile.niche,
          completedSections: profile.completedSections,
          recentScores: profile.reelReviews.slice(0, 5).map((r) => r.overallScore),
          isPremium: profile.isPremium,
        }),
      });
      const data = await res.json();
      if (!data.error) setCoaching(data);
    } finally {
      setLoading(false);
    }
  }

  const doneCount = journey.filter((j) =>
    profile.completedSections.includes(j.key)
  ).length;

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Badge>Step 6 of 6</Badge>
      <h1 className="mt-4 font-display text-4xl font-bold">Continuous Coaching</h1>
      <p className="mt-2 max-w-xl text-muted">
        Your progress, tracked. Come back here whenever you need to know what to do
        next.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Your journey</h2>
              <Badge tone="muted">{doneCount}/4 complete</Badge>
            </div>
            <ul className="mt-4 space-y-3">
              {journey.map((j) => {
                const done = profile.completedSections.includes(j.key);
                return (
                  <li key={j.key}>
                    <Link
                      href={j.href}
                      className="flex items-center justify-between rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm transition-colors hover:border-accent-2"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={
                            "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold " +
                            (done
                              ? "bg-success/20 text-success"
                              : "bg-surface text-muted")
                          }
                        >
                          {done ? "✓" : "•"}
                        </span>
                        {j.label}
                      </span>
                      <span className="text-muted">&rarr;</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">
                Today&rsquo;s coaching
              </h2>
              <Button size="sm" variant="secondary" onClick={getCoaching} disabled={loading}>
                {loading ? "Thinking…" : coaching ? "Refresh" : "Get coaching"}
              </Button>
            </div>
            {coaching ? (
              <div className="mt-4">
                <p className="text-sm font-semibold text-accent">
                  Priority: {coaching.priorityFocus}
                </p>
                <ul className="mt-3 space-y-3">
                  {coaching.nextActions.map((a, i) => (
                    <li key={i} className="rounded-lg bg-surface-2 p-3 text-sm">
                      <p className="font-medium">{a.title}</p>
                      <p className="mt-1 text-muted">{a.why}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">
                Get a fresh, personalized read on what to focus on this week.
              </p>
            )}
          </Card>

          <Card>
            <h2 className="font-display text-lg font-semibold">Recent Reel scores</h2>
            {profile.reelReviews.length === 0 ? (
              <p className="mt-3 text-sm text-muted">
                No Reels analyzed yet. <Link href="/reel-analyzer" className="text-accent underline underline-offset-4">Analyze one now &rarr;</Link>
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {profile.reelReviews.slice(0, 5).map((r) => (
                  <li
                    key={r.id}
                    className="flex items-center justify-between rounded-lg bg-surface-2 px-3 py-2 text-sm"
                  >
                    <span className="text-muted">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </span>
                    <span className="font-semibold">{r.overallScore}/10</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-accent-3/40 bg-gradient-to-br from-surface to-accent-3/10">
            <Badge tone="accent">Premium</Badge>
            <h2 className="mt-3 font-display text-lg font-semibold">
              Monthly mentoring with Sleiman
            </h2>
            <p className="mt-2 text-sm text-muted">
              A live 1:1 session every month to review your content, strategy, and
              numbers directly with Sleiman.
            </p>
            {profile.isPremium ? (
              <>
                <Button className="mt-4 w-full" onClick={() => setShowBooking(true)}>
                  Book this month&rsquo;s session
                </Button>
                {showBooking && (
                  <p className="mt-3 rounded-lg bg-surface-2 p-3 text-xs text-muted">
                    Booking is a preview in this demo — in production this opens a
                    scheduling flow with Sleiman&rsquo;s calendar.
                  </p>
                )}
              </>
            ) : (
              <LinkButton href="/pricing" variant="secondary" className="mt-4 w-full">
                Upgrade to Premium
              </LinkButton>
            )}
          </Card>

          <Card>
            <h2 className="font-display text-lg font-semibold">All 7 features</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {features.map((f) => (
                <li key={f.slug}>
                  <Link
                    href={f.href}
                    className="flex items-center justify-between rounded-lg px-2 py-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
                  >
                    {f.title} <span>&rarr;</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/capcut"
                  className="flex items-center justify-between rounded-lg px-2 py-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
                >
                  CapCut editing tutorial <span>&rarr;</span>
                </Link>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
