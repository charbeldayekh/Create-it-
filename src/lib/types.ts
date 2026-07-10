export type NicheResult = {
  niche: string;
  audience: string;
  rationale: string;
  contentPillars: string[];
};

export type StrategyProfile = {
  goals: string;
  audience: string;
  filmingStyle: string;
  products: string;
  experience: string;
};

export type CalendarPost = {
  week: number;
  day: string;
  hook: string;
  scriptOutline: string;
  caption: string;
  cta: string;
  filmingInstructions: string;
  editingAdvice: string;
  postingTime: string;
  monetizationIdea: string;
};

export type ContentCalendar = {
  cadence: string;
  posts: CalendarPost[];
};

export type ReelReview = {
  id: string;
  hookScore: number;
  pacingScore: number;
  storytellingScore: number;
  captionsScore: number;
  ctaScore: number;
  cameraPresenceScore: number;
  overallScore: number;
  summary: string;
  improvements: string[];
  createdAt: string;
};

export type CreatorProfile = {
  name: string;
  region: string;
  niche: string;
  niCheSource: "recommended" | "validated" | "manual" | "";
  nicheResult: NicheResult | null;
  strategyProfile: StrategyProfile | null;
  strategyPlan: string | null;
  competitorReport: string | null;
  calendar: ContentCalendar | null;
  reelReviews: ReelReview[];
  isPremium: boolean;
  completedSections: string[];
  createdAt: string;
};

export const emptyProfile = (): CreatorProfile => ({
  name: "",
  region: "",
  niche: "",
  niCheSource: "",
  nicheResult: null,
  strategyProfile: null,
  strategyPlan: null,
  competitorReport: null,
  calendar: null,
  reelReviews: [],
  isPremium: false,
  completedSections: [],
  createdAt: new Date().toISOString(),
});

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};
