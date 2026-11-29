export type CaseStudy = {
  slug: string;
  title: string;
  clientDisplayName: string;
  challenge: string;
  strategy: string;
  execution: string;
  verifiedOutcomes: readonly string[];
};

export type PortfolioVideo = {
  slug: string;
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  posterAlt: string;
  captionsUrl: string;
  transcript: string;
};

export type Testimonial = {
  quote: string;
  attribution: string;
  role: string;
  organization: string;
};

export const portfolioCollections = [
  {
    path: "/work",
    title: "Creative portfolio",
    description: "Editorial content, campaign concepts and the creative decisions behind them.",
    empty: "Approved creative work will appear here when available.",
    entries: [] as readonly PortfolioVideo[],
  },
  {
    path: "/case-studies",
    title: "Case studies",
    description: "A closer look at the business challenge, the strategy, the execution and the results.",
    empty: "Verified case studies will appear here when available.",
    entries: [] as readonly CaseStudy[],
  },
] as const;
