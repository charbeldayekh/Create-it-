import Link from "next/link";

const icons: Record<string, React.ReactNode> = {
  compass: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m14.5 9.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  ),
  users: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.8 19c.7-3 3-4.8 6.2-4.8s5.5 1.8 6.2 4.8" />
      <circle cx="17" cy="8.5" r="2.4" />
      <path d="M15.8 14.4c2.5.3 4.3 2 4.9 4.6" />
    </svg>
  ),
  target: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  ),
  calendar: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
    </svg>
  ),
  play: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="3.5" />
      <path d="M10.5 9v6l5-3-5-3Z" fill="currentColor" stroke="none" />
    </svg>
  ),
  spark: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </svg>
  ),
};

const items = [
  { icon: "compass", label: "Niche", href: "/onboarding" },
  { icon: "users", label: "Competitors", href: "/competitors" },
  { icon: "target", label: "Strategy", href: "/strategy" },
  { icon: "calendar", label: "Content Engine", href: "/calendar" },
  { icon: "play", label: "Reel Analyzer", href: "/reel-analyzer" },
  { icon: "spark", label: "Coaching", href: "/dashboard" },
];

export function QuickStarts() {
  return (
    <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-start justify-center gap-x-8 gap-y-5">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="group flex flex-col items-center gap-2"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface text-muted transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-accent-2 group-hover:text-foreground">
            {icons[item.icon]}
          </span>
          <span className="text-sm text-muted transition-colors group-hover:text-foreground">
            {item.label}
          </span>
        </Link>
      ))}
    </div>
  );
}
