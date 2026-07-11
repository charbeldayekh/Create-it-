"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function HeroPrompt() {
  const [value, setValue] = useState("");
  const router = useRouter();

  function go() {
    const q = value.trim();
    router.push(q ? `/onboarding?q=${encodeURIComponent(q)}` : "/onboarding");
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        go();
      }}
      className="mx-auto mt-10 max-w-2xl rounded-3xl border border-border bg-surface p-2 text-left transition-colors focus-within:border-accent-2"
    >
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            go();
          }
        }}
        rows={2}
        placeholder="Tell your mentor what you want to create..."
        className="w-full resize-none bg-transparent px-4 py-3 text-base outline-none placeholder:text-muted"
      />
      <div className="flex items-center justify-between px-2 pb-1">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <button
          type="submit"
          aria-label="Start your niche interview"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black transition-transform duration-150 hover:scale-105 active:scale-95"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
}
