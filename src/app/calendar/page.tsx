"use client";

import { useState } from "react";
import { VideoLesson } from "@/components/video-lesson";
import { Card, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/lib/store";
import { features } from "@/lib/features";
import { CalendarPost } from "@/lib/types";

const lesson = features.find((f) => f.slug === "calendar")!;

function PostCard({ post }: { post: CalendarPost }) {
  return (
    <details className="group rounded-xl border border-border bg-surface-2 p-4 open:border-accent-2/50">
      <summary className="flex cursor-pointer items-start justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">
            Week {post.week} &middot; {post.day} &middot; {post.postingTime}
          </span>
          <p className="mt-1 font-medium leading-snug">{post.hook}</p>
        </div>
        <span className="mt-1 shrink-0 text-muted transition-transform group-open:rotate-180">
          &darr;
        </span>
      </summary>
      <div className="mt-4 space-y-3 text-sm text-muted">
        <p>
          <span className="font-semibold text-foreground">Script outline: </span>
          {post.scriptOutline}
        </p>
        <p>
          <span className="font-semibold text-foreground">Caption: </span>
          {post.caption}
        </p>
        <p>
          <span className="font-semibold text-foreground">CTA: </span>
          {post.cta}
        </p>
        <p>
          <span className="font-semibold text-foreground">Filming: </span>
          {post.filmingInstructions}
        </p>
        <p>
          <span className="font-semibold text-foreground">Editing: </span>
          {post.editingAdvice}
        </p>
        <p>
          <span className="font-semibold text-foreground">Monetization: </span>
          {post.monetizationIdea}
        </p>
      </div>
    </details>
  );
}

export default function CalendarPage() {
  const { profile, update, markComplete } = useProfile();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate() {
    if (!profile.niche) {
      setError("Set your niche first on the Discover Your Niche step.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/content-calendar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          niche: profile.niche,
          strategySummary: profile.strategyPlan?.slice(0, 1200),
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      update({ calendar: data });
      markComplete("calendar");
    } catch {
      setError("Could not generate the calendar. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const weeks = profile.calendar
    ? [1, 2, 3, 4].map((w) => ({
        week: w,
        posts: profile.calendar!.posts.filter((p) => p.week === w),
      }))
    : [];

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Badge>Step 4 of 6</Badge>
      <h1 className="mt-4 font-display text-4xl font-bold">Monthly Content Engine</h1>
      <p className="mt-2 max-w-xl text-muted">
        A full month of hooks, scripts, captions, CTAs, filming and editing instructions,
        posting times, and monetization ideas — tailored to your niche.
      </p>

      <div className="mt-8">
        <VideoLesson
          title={lesson.lessonTitle}
          minutes={lesson.lessonMinutes}
          description={lesson.lessonDescription}
        />
      </div>

      <Card className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted">Niche: {profile.niche || "not set yet"}</p>
          {profile.calendar && (
            <p className="mt-1 text-sm">{profile.calendar.cadence}</p>
          )}
        </div>
        <Button onClick={generate} disabled={loading}>
          {loading
            ? "Building your calendar…"
            : profile.calendar
            ? "Regenerate this month"
            : "Generate this month's calendar"}
        </Button>
      </Card>
      {error && <p className="mt-3 text-sm text-accent">{error}</p>}

      {weeks.map(
        (w) =>
          w.posts.length > 0 && (
            <div key={w.week} className="mt-8">
              <h2 className="font-display text-lg font-semibold text-muted">
                Week {w.week}
              </h2>
              <div className="mt-3 space-y-3">
                {w.posts.map((p, i) => (
                  <PostCard key={i} post={p} />
                ))}
              </div>
            </div>
          )
      )}
    </div>
  );
}
