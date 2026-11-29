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
