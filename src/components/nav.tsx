"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { LinkButton } from "@/components/ui/button";
import { useProfile } from "@/lib/store";

const links = [
  { href: "/onboarding", label: "Discover Niche" },
  { href: "/competitors", label: "Competitors" },
  { href: "/strategy", label: "Strategy" },
  { href: "/calendar", label: "Content Engine" },
  { href: "/reel-analyzer", label: "Reel Analyzer" },
  { href: "/dashboard", label: "Coaching" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { profile } = useProfile();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-lg font-bold tracking-tight">
          Create<span className="gradient-text">It</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground",
                pathname === link.href && "bg-surface-2 text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {profile.isPremium && (
            <span className="rounded-full border border-accent-3/40 bg-accent-3/10 px-3 py-1 text-xs font-semibold text-accent-3">
              Premium
            </span>
          )}
          <LinkButton href="/pricing" variant="secondary" size="sm">
            Pricing
          </LinkButton>
          <LinkButton href="/onboarding" size="sm">
            Start free
          </LinkButton>
        </div>

        <button
          className="flex flex-col gap-1.5 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="h-0.5 w-6 bg-foreground" />
          <span className="h-0.5 w-6 bg-foreground" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-4 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface-2 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/pricing"
            onClick={() => setOpen(false)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface-2 hover:text-foreground"
          >
            Pricing
          </Link>
        </nav>
      )}
    </header>
  );
}
