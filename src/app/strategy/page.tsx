"use client";

import { useState } from "react";
import { VideoLesson } from "@/components/video-lesson";
import { Card, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { MarkdownLite } from "@/components/markdown-lite";
import { useProfile } from "@/lib/store";
import { features } from "@/lib/features";
import { StrategyProfile } from "@/lib/types";

const lesson = features.find((f) => f.slug === "strategy")!;

const experienceOptions = [
  "Just starting out",
  "Posted a bit, no traction yet",
  "Growing steadily, want to accelerate",
  "Established, exploring monetization",
];

export default function StrategyPage() {
  const { profile, update, markComplete } = useProfile();
  const [niche, setNiche] = useState(profile.niche);
  const [form, setForm] = useState<StrategyProfile>(
    profile.strategyProfile || {
      goals: "",
      audience: "",
      filmingStyle: "",
      products: "",
      experience: experienceOptions[0],
    }
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof StrategyProfile>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!niche.trim() || !form.goals.trim()) {
      setError("Niche and goals are required.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/strategy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche, ...form }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      update({ strategyPlan: data.plan, strategyProfile: form, niche });
      markComplete("strategy");
    } catch {
      setError("Could not generate your strategy. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Badge>Step 3 of 6</Badge>
      <h1 className="mt-4 font-display text-4xl font-bold">Personalized Strategy</h1>
      <p className="mt-2 max-w-xl text-muted">
        Tell us about your goals, audience, and constraints. We&rsquo;ll build a growth
        plan around who you actually are.
      </p>

      <div className="mt-8">
        <VideoLesson
          title={lesson.lessonTitle}
          minutes={lesson.lessonMinutes}
          description={lesson.lessonDescription}
        />
      </div>

      <Card className="mt-8">
        <form onSubmit={generate} className="space-y-5">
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
            <Label htmlFor="goals">What does success look like in the next 6-12 months?</Label>
            <Textarea
              id="goals"
              rows={3}
              value={form.goals}
              onChange={(e) => set("goals", e.target.value)}
              placeholder="e.g. 20k engaged followers and my first brand deal"
            />
          </div>
          <div>
            <Label htmlFor="audience">Who do you want to reach?</Label>
            <Textarea
              id="audience"
              rows={2}
              value={form.audience}
              onChange={(e) => set("audience", e.target.value)}
              placeholder="Age, lifestyle, what they're struggling with"
            />
          </div>
          <div>
            <Label htmlFor="filmingStyle">Your filming style / comfort on camera</Label>
            <Textarea
              id="filmingStyle"
              rows={2}
              value={form.filmingStyle}
              onChange={(e) => set("filmingStyle", e.target.value)}
              placeholder="Talking head, voiceover only, faceless, occasional appearances..."
            />
          </div>
          <div>
            <Label htmlFor="products">Existing products, services, or skills to monetize</Label>
            <Textarea
              id="products"
              rows={2}
              value={form.products}
              onChange={(e) => set("products", e.target.value)}
              placeholder="A course, coaching, an Etsy shop, affiliate links, none yet..."
            />
          </div>
          <div>
            <Label htmlFor="experience">Experience level</Label>
            <div className="flex flex-wrap gap-2">
              {experienceOptions.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => set("experience", opt)}
                  className={
                    "rounded-full border px-4 py-2 text-sm transition-colors " +
                    (form.experience === opt
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-border bg-surface-2 text-muted hover:text-foreground")
                  }
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Building your strategy…" : "Generate my strategy"}
          </Button>
          {error && <p className="text-sm text-accent">{error}</p>}
        </form>
      </Card>

      {profile.strategyPlan && (
        <Card className="mt-8">
          <MarkdownLite text={profile.strategyPlan} />
        </Card>
      )}
    </div>
  );
}
