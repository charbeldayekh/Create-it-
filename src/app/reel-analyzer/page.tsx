"use client";

import { useRef, useState } from "react";
import { VideoLesson } from "@/components/video-lesson";
import { Card, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/field";
import { useProfile } from "@/lib/store";
import { features } from "@/lib/features";
import { ReelReview } from "@/lib/types";

const lesson = features.find((f) => f.slug === "reels")!;

const dimensions: { key: keyof ReelReview; label: string }[] = [
  { key: "hookScore", label: "Hook" },
  { key: "pacingScore", label: "Pacing" },
  { key: "storytellingScore", label: "Storytelling" },
  { key: "captionsScore", label: "Captions" },
  { key: "ctaScore", label: "CTA" },
  { key: "cameraPresenceScore", label: "Camera presence" },
];

function ScoreBar({ label, score }: { label: string; score: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-muted">
        <span>{label}</span>
        <span className="font-semibold text-foreground">{score}/10</span>
      </div>
      <div className="mt-1 h-2 rounded-full bg-surface-2">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-accent to-accent-2"
          style={{ width: `${score * 10}%` }}
        />
      </div>
    </div>
  );
}

export default function ReelAnalyzerPage() {
  const { profile, update } = useProfile();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [frame, setFrame] = useState<string | null>(null);
  const [transcript, setTranscript] = useState("");
  const [duration, setDuration] = useState("");
  const [platform, setPlatform] = useState("Instagram Reels");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ReelReview | null>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoUrl(URL.createObjectURL(file));
    setFrame(null);
  }

  function captureFrame() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = 360;
    canvas.height = (video.videoHeight / video.videoWidth) * 360 || 640;
    const ctx = canvas.getContext("2d");
    ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
    setFrame(canvas.toDataURL("image/jpeg", 0.8));
  }

  async function analyze(e: React.FormEvent) {
    e.preventDefault();
    if (!transcript.trim()) {
      setError("Paste the Reel's transcript or on-screen captions first.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/reel-analyzer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcript,
          durationSeconds: duration,
          platform,
          imageBase64: frame,
          niche: profile.niche,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      const review: ReelReview = {
        id: crypto.randomUUID(),
        ...data,
        createdAt: new Date().toISOString(),
      };
      setResult(review);
      update({ reelReviews: [review, ...profile.reelReviews].slice(0, 20) });
    } catch {
      setError("Could not analyze this Reel. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Badge>Step 5 of 6</Badge>
      <h1 className="mt-4 font-display text-4xl font-bold">Reel Analyzer</h1>
      <p className="mt-2 max-w-xl text-muted">
        Upload a Reel, paste its transcript or captions, and get a scored breakdown
        with specific fixes.
      </p>

      <div className="mt-8">
        <VideoLesson
          title={lesson.lessonTitle}
          minutes={lesson.lessonMinutes}
          description={lesson.lessonDescription}
        />
      </div>

      <Card className="mt-8">
        <form onSubmit={analyze} className="space-y-5">
          <div>
            <Label htmlFor="video">Upload your Reel (optional, stays in your browser)</Label>
            <input
              id="video"
              type="file"
              accept="video/*"
              onChange={handleFile}
              className="block w-full text-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-surface-2 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-foreground hover:file:bg-border"
            />
            {videoUrl && (
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start">
                <video
                  ref={videoRef}
                  src={videoUrl}
                  controls
                  className="max-h-64 rounded-xl border border-border"
                />
                <div className="flex flex-col gap-2">
                  <Button type="button" variant="secondary" size="sm" onClick={captureFrame}>
                    Capture current frame
                  </Button>
                  {frame && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={frame}
                      alt="Captured frame for camera-presence analysis"
                      className="w-28 rounded-lg border border-accent-2/50"
                    />
                  )}
                </div>
              </div>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>

          <div>
            <Label htmlFor="transcript">
              Transcript / on-screen captions (paste in order they appear)
            </Label>
            <Textarea
              id="transcript"
              rows={6}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder={`"You're doing your home gym wrong."\n"Here's the $80 setup that changed everything."\n...`}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="duration">Duration (seconds)</Label>
              <Input
                id="duration"
                type="number"
                min="1"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="24"
              />
            </div>
            <div>
              <Label htmlFor="platform">Platform</Label>
              <select
                id="platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm focus:border-accent-2 focus:outline-none"
              >
                <option>Instagram Reels</option>
                <option>TikTok</option>
                <option>YouTube Shorts</option>
              </select>
            </div>
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? "Scoring your Reel…" : "Analyze this Reel"}
          </Button>
          {error && <p className="text-sm text-accent">{error}</p>}
        </form>
      </Card>

      {result && (
        <Card className="mt-8">
          <div className="flex items-center justify-between">
            <Badge tone="success">Overall {result.overallScore}/10</Badge>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {dimensions.map((d) => (
              <ScoreBar
                key={d.key}
                label={d.label}
                score={result[d.key] as number}
              />
            ))}
          </div>
          <p className="mt-5 text-sm text-foreground/90">{result.summary}</p>
          <h3 className="mt-5 font-display text-base font-semibold">
            Improvement opportunities
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
            {result.improvements.map((imp, i) => (
              <li key={i}>{imp}</li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
