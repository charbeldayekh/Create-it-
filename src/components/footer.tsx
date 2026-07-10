import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:justify-between">
        <p>
          Create<span className="text-foreground">It</span> &mdash; Teach
          first. Generate second. Improve continuously.
        </p>
        <div className="flex gap-6">
          <Link href="/capcut" className="hover:text-foreground">
            CapCut Tutorial
          </Link>
          <Link href="/pricing" className="hover:text-foreground">
            Pricing
          </Link>
          <Link href="/dashboard" className="hover:text-foreground">
            Coaching
          </Link>
        </div>
      </div>
    </footer>
  );
}
