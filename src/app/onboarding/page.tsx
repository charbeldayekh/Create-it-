"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { VideoLesson } from "@/components/video-lesson";
import { Card, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";
import { useProfile } from "@/lib/store";
import { ChatMessage, NicheResult } from "@/lib/types";
import { features } from "@/lib/features";

const lesson = features.find((f) => f.slug === "niche")!;

export default function OnboardingPage() {
  return (
    <Suspense fallback={null}>
      <OnboardingContent />
    </Suspense>
  );
}

function OnboardingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { update, markComplete } = useProfile();
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const q = searchParams.get("q")?.trim();
    return q ? [{ role: "user", content: q }] : [];
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<NicheResult | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    send(messages);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, loading]);

  async function send(nextMessages: ChatMessage[]) {
    setLoading(true);
    try {
      const res = await fetch("/api/niche-interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages([...nextMessages, { role: "assistant", content: data.message }]);
      if (data.done && data.result) {
        setResult(data.result);
        update({
          nicheResult: data.result,
          niche: data.result.niche,
          niCheSource: "recommended",
        });
        markComplete("niche");
      }
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: "Something went wrong reaching the mentor. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: input.trim() }];
    setMessages(next);
    setInput("");
    send(next);
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Badge>Step 1 of 6</Badge>
      <h1 className="mt-4 font-display text-4xl font-bold">Discover Your Niche</h1>
      <p className="mt-2 max-w-xl text-muted">
        Watch the lesson, then talk it through with your AI mentor. It will either
        recommend the strongest niche for you or validate the one you already have.
      </p>

      <div className="mt-8">
        <VideoLesson
          title={lesson.lessonTitle}
          minutes={lesson.lessonMinutes}
          description={lesson.lessonDescription}
        />
      </div>

      <Card className="mt-8">
        <div
          ref={scrollRef}
          className="flex max-h-[420px] flex-col gap-4 overflow-y-auto pr-1"
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={
                m.role === "assistant"
                  ? "self-start rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-3 text-sm max-w-[85%]"
                  : "self-end rounded-2xl rounded-br-sm bg-accent/15 px-4 py-3 text-sm max-w-[85%] text-foreground"
              }
            >
              {m.content}
            </div>
          ))}
          {loading && (
            <div className="self-start rounded-2xl rounded-bl-sm bg-surface-2 px-4 py-3 text-sm text-muted">
              Thinking&hellip;
            </div>
          )}
        </div>

        {!result && (
          <form onSubmit={handleSubmit} className="mt-4 flex gap-3">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              rows={2}
              placeholder="Type your answer..."
              disabled={loading}
              className="flex-1 resize-none"
            />
            <Button type="submit" disabled={loading || !input.trim()}>
              Send
            </Button>
          </form>
        )}
      </Card>

      {result && (
        <Card className="mt-8 border-accent-2/40 bg-gradient-to-br from-surface to-accent-2/10">
          <Badge tone="success">Niche locked in</Badge>
          <h2 className="mt-3 font-display text-2xl font-semibold">{result.niche}</h2>
          <p className="mt-1 text-sm text-muted">Audience: {result.audience}</p>
          <p className="mt-3 text-sm">{result.rationale}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {result.contentPillars.map((p) => (
              <span
                key={p}
                className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-medium"
              >
                {p}
              </span>
            ))}
          </div>
          <Button className="mt-6" onClick={() => router.push("/competitors")}>
            Continue to Competitor Intelligence &rarr;
          </Button>
        </Card>
      )}
    </div>
  );
}
