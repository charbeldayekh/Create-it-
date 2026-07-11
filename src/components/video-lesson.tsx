"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/card";

export function VideoLesson({
  title,
  minutes,
  description,
  videoUrl,
}: {
  title: string;
  minutes: number;
  description: string;
  videoUrl?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="relative aspect-video w-full bg-gradient-to-br from-surface-2 via-surface to-black">
        {videoUrl ? (
          <video
            src={videoUrl}
            controls
            className="h-full w-full object-cover"
          />
        ) : playing ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-sm text-muted">
              No video file has been uploaded yet for this lesson.
            </p>
            <button
              onClick={() => setPlaying(false)}
              className="text-xs font-semibold text-accent underline underline-offset-4"
            >
              Back to preview
            </button>
          </div>
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="group flex h-full w-full flex-col items-center justify-center gap-4"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-black shadow-lg transition-transform group-hover:scale-110">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-muted">
              Watch the lesson
            </span>
          </button>
        )}
      </div>
      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted">{description}</p>
        </div>
        <Badge tone="muted">{minutes} min</Badge>
      </div>
    </div>
  );
}
