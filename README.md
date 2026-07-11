# Create It — AI Creator Academy

Create It is an AI mentor, strategist, and coach for content creators, built on Sleiman's
"teach first, generate second, improve continuously" framework. It covers:

1. **Discover Your Niche** — an AI interview that recommends or validates a niche.
2. **Learn Before You Generate** — a short lesson opens every major section.
3. **Competitor Intelligence** — web-search-grounded creator research for your niche/region.
4. **Personalized Strategy** — a growth plan tailored to your goals, audience, and constraints.
5. **Monthly Content Engine** — a full month of hooks, scripts, captions, CTAs, filming/editing
   notes, posting times, and monetization ideas.
6. **Reel Analyzer** — upload a Reel, paste its transcript, and get a scored breakdown across
   hook, pacing, storytelling, captions, CTA, and camera presence.
7. **Continuous Coaching** — an AI-generated weekly focus plus monthly mentoring with Sleiman
   for Premium members.

Plus a bonus CapCut editing walkthrough.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Anthropic Claude API (`@anthropic-ai/sdk`) called only from server-side Route Handlers
- No database — creator profile/progress is stored in `localStorage` on the client and
  round-tripped to the AI routes on each request. Auth and billing are mocked (see below).

## Getting started

```bash
npm install
cp .env.example .env.local   # then add your ANTHROPIC_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | Yes | Server-only. Get one at [console.anthropic.com](https://console.anthropic.com/). Never exposed to the browser. |
| `ANTHROPIC_MODEL` | No | Defaults to `claude-opus-4-8`. Set to `claude-sonnet-5` for a cheaper drop-in at scale. |

## What's mocked vs. real in this build

- **AI features are real** — every `/api/*` route calls the Claude API server-side.
- **Auth is mocked** — there's no account system; a single profile lives in `localStorage`
  (`lib/store.tsx`). Wire up a real auth provider before shipping to multiple users on one device.
- **Payments are mocked** — the Pricing page flips a local `isPremium` flag instead of charging a
  card. Swap in Stripe Checkout where noted in `app/pricing/page.tsx`.
- **Lesson videos are placeholders** — `components/video-lesson.tsx` renders a play button and
  falls back to a "no video uploaded yet" message. Pass a real `videoUrl` prop once lesson videos
  exist.
- **Reel Analyzer** works from a pasted transcript/captions plus an optional single captured video
  frame (for camera-presence/visual assessment) — there's no full frame-by-frame video pipeline.

## Project structure

```
src/
  app/
    page.tsx                 landing page
    onboarding/               niche discovery (chat interview)
    competitors/              competitor intelligence
    strategy/                 personalized strategy questionnaire
    calendar/                 monthly content engine
    reel-analyzer/            reel scoring
    dashboard/                continuous coaching hub
    capcut/                   CapCut editing tutorial
    pricing/                  free vs premium
    api/                      Route Handlers that call Claude server-side
  components/                 nav, footer, video lesson, markdown renderer, ui primitives
  lib/
    anthropic.ts              server-only Claude client + helper
    store.tsx                 client profile/progress context (localStorage)
    types.ts, features.ts     shared types and feature metadata
```
