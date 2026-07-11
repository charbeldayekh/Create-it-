export type Feature = {
  slug: string;
  number: string;
  title: string;
  description: string;
  href: string;
  lessonTitle: string;
  lessonMinutes: number;
  lessonDescription: string;
};

export const features: Feature[] = [
  {
    slug: "niche",
    number: "01",
    title: "Discover Your Niche",
    description:
      "The AI interviews you and either recommends the best niche or validates the one you already chose.",
    href: "/onboarding",
    lessonTitle: "How to find a niche you'll never get bored of",
    lessonMinutes: 6,
    lessonDescription:
      "Anthony breaks down the 3-question filter Sleiman's framework uses to pick a niche with real staying power.",
  },
  {
    slug: "competitors",
    number: "02",
    title: "Competitor Intelligence",
    description:
      "The AI identifies top creators in your niche and region, summarizes their strategy, and highlights standout videos for inspiration — never for copying.",
    href: "/competitors",
    lessonTitle: "Studying creators without becoming a clone",
    lessonMinutes: 5,
    lessonDescription:
      "Learn the difference between studying a pattern and stealing a video, and how to take notes that actually help.",
  },
  {
    slug: "strategy",
    number: "03",
    title: "Personalized Strategy",
    description:
      "The AI asks about your goals, audience, filming style, products, and experience, then builds a tailored growth strategy.",
    href: "/strategy",
    lessonTitle: "Why generic advice keeps failing you",
    lessonMinutes: 7,
    lessonDescription:
      "The inputs that actually change a strategy — and the ones creators obsess over for no reason.",
  },
  {
    slug: "calendar",
    number: "04",
    title: "Monthly Content Engine",
    description:
      "Generates a full monthly calendar: hooks, scripts, captions, CTAs, filming instructions, editing advice, posting times, and monetization ideas.",
    href: "/calendar",
    lessonTitle: "Planning a month without losing spontaneity",
    lessonMinutes: 8,
    lessonDescription:
      "A calendar is scaffolding, not a script you can't deviate from. Here's how Sleiman's top students use theirs.",
  },
  {
    slug: "reels",
    number: "05",
    title: "Reel Analyzer",
    description:
      "Upload a Reel and the AI scores the hook, pacing, storytelling, captions, CTA, camera presence, and improvement opportunities.",
    href: "/reel-analyzer",
    lessonTitle: "Reading your own analytics like a pro editor",
    lessonMinutes: 6,
    lessonDescription:
      "The five seconds that decide if a viewer stays — and how to diagnose why yours don't.",
  },
  {
    slug: "coaching",
    number: "06",
    title: "Continuous Coaching",
    description:
      "The AI tracks your progress and suggests next actions. Premium members get monthly mentoring sessions with Sleiman.",
    href: "/dashboard",
    lessonTitle: "Turning momentum into a system",
    lessonMinutes: 5,
    lessonDescription:
      "Consistency beats intensity. How to build a weekly review habit that compounds.",
  },
];

export const capcutFeature = {
  slug: "capcut",
  title: "Editing your Reels in CapCut",
  href: "/capcut",
};
