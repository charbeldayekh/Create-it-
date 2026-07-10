"use client";

import { useState } from "react";
import { VideoLesson } from "@/components/video-lesson";
import { Card, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { MarkdownLite } from "@/components/markdown-lite";
import { useProfile } from "@/lib/store";
import { features } from "@/lib/features";

const lesson = features.find((f) => f.slug === "competitors")!;

export default function CompetitorsPage() {
  const { profile, update, markComplete } = useProfile();
  const [niche, setNiche] = useState(profile.niche);
  const [region, setRegion] = useState(profile.region);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!niche.trim()) {
      setError("Tell us your niche first — or run Discover Your Niche.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/competitor-intel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche, region }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      update({ competitorReport: data.report, niche, region });
      markComplete("competitors");
    } catch {
      setError("Could not generate the report. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Badge>Step 2 of 6</Badge>
      <h1 className="mt-4 font-display text-4xl font-bold">Competitor Intelligence</h1>
      <p className="mt-2 max-w-xl text-muted">
        See how top creators in your niche and region operate — for inspiration, never
        imitation.
      </p>

      <div className="mt-8">
        <VideoLesson
          title={lesson.lessonTitle}
          minutes={lesson.lessonMinutes}
          description={lesson.lessonDescription}
        />
      </div>

      <Card className="mt-8">
        <form onSubmit={generate} className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="niche">Your niche</Label>
            <Input
              id="niche"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g. budget home gym setups for renters"
            />
          </div>
          <div>
            <Label htmlFor="region">Region</Label>
            <Input
              id="region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="e.g. United States, MENA, global"
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={loading}>
              {loading ? "Researching creators…" : "Generate competitor report"}
            </Button>
            {error && <p className="mt-3 text-sm text-accent">{error}</p>}
          </div>
        </form>
      </Card>

      {profile.competitorReport && (
        <Card className="mt-8">
          <MarkdownLite text={profile.competitorReport} />
        </Card>
      )}
    </div>
  );
}
