"use client";

import { Card, Badge } from "@/components/ui/card";
import { Button, LinkButton } from "@/components/ui/button";
import { useProfile } from "@/lib/store";

const freeFeatures = [
  "AI niche discovery interview",
  "Competitor intelligence reports",
  "Personalized growth strategy",
  "Monthly content calendar (1 regeneration / month)",
  "Reel Analyzer (3 Reels / month)",
  "AI continuous coaching",
];

const premiumFeatures = [
  "Everything in Free, unlimited",
  "Unlimited Reel Analyzer scoring",
  "Unlimited content calendar regenerations",
  "Priority AI response times",
  "Monthly 1:1 mentoring session with Sleiman",
  "Early access to new frameworks & templates",
];

export default function PricingPage() {
  const { profile, update } = useProfile();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 text-center">
      <Badge>Pricing</Badge>
      <h1 className="mt-4 font-display text-4xl font-bold">
        Start free. Upgrade when it&rsquo;s working.
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-muted">
        Every plan includes the full teach-first curriculum. Premium adds unlimited
        AI usage and direct mentoring with Sleiman.
      </p>

      <div className="mt-12 grid gap-6 text-left sm:grid-cols-2">
        <Card>
          <h2 className="font-display text-xl font-semibold">Free</h2>
          <p className="mt-1 text-3xl font-bold">
            $0<span className="text-base font-normal text-muted">/mo</span>
          </p>
          <ul className="mt-6 space-y-3 text-sm text-muted">
            {freeFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="mt-0.5 text-success">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <LinkButton href="/onboarding" variant="secondary" className="mt-8 w-full">
            Get started
          </LinkButton>
        </Card>

        <Card className="border-accent-3/40 bg-gradient-to-br from-surface to-accent-3/10">
          <Badge tone="accent">Most popular</Badge>
          <h2 className="mt-3 font-display text-xl font-semibold">Premium</h2>
          <p className="mt-1 text-3xl font-bold">
            $49<span className="text-base font-normal text-muted">/mo</span>
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {premiumFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="mt-0.5 text-success">✓</span>
                {f}
              </li>
            ))}
          </ul>
          {profile.isPremium ? (
            <Button
              variant="secondary"
              className="mt-8 w-full"
              onClick={() => update({ isPremium: false })}
            >
              Downgrade to Free
            </Button>
          ) : (
            <Button className="mt-8 w-full" onClick={() => update({ isPremium: true })}>
              Upgrade to Premium
            </Button>
          )}
        </Card>
      </div>

      <p className="mx-auto mt-8 max-w-md text-xs text-muted">
        This is a demo checkout — clicking upgrade flips a local flag instead of
        charging a card. Wire up Stripe here when you&rsquo;re ready to take real
        payments.
      </p>
    </div>
  );
}
