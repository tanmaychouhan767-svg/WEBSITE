export type CaseStudy = {
  slug: string;
  title: string;
  clientDisplayName: string;
  industries?: readonly string[];
  challenge: string;
  strategy: string;
  execution: string;
  verifiedOutcomes: readonly string[];
};

export const creativeCategories = [
  { id: "reels", name: "Video Production & Reels", description: "Property shoots, edits, walkthroughs and short-form video.", layout: "portrait" },
  { id: "advertising", name: "Advertising Creatives", description: "Video and static campaigns for e-commerce and real estate.", layout: "campaign" },
  { id: "education", name: "Educational & Personal Brand Content", description: "Expert-led explanations, finance education and personal-brand content.", layout: "editorial" },
  { id: "design", name: "Graphic Design & Social Creatives", description: "Social posts, static ads and multi-slide carousel designs.", layout: "slides" },
  { id: "photography", name: "Product Photography", description: "Studio, lifestyle and commercial product photography.", layout: "gallery" },
  { id: "production", name: "Studio & Production Experience", description: "Production setups, behind-the-scenes work and collaboration with professional photographers at dedicated locations.", layout: "production" },
] as const;

export const creativeFormats = ["Video", "Photography", "Design", "Carousel"] as const;

export type PortfolioImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  preview?: { src: string; width: number };
};

export type PortfolioMedia =
  | { kind: "video"; title: string; src: string; poster: PortfolioImage; captions: string; transcript: string }
  | { kind: "image"; title: string; image: PortfolioImage }
  | { kind: "carousel"; title: string; slides: readonly [PortfolioImage, ...PortfolioImage[]] };

export type CreativeProject = {
  slug: string;
  title: string;
  description: string;
  category: (typeof creativeCategories)[number]["id"];
  industries: readonly string[];
  formats: readonly (typeof creativeFormats)[number][];
  rights: { credit: string; approvalReference: string };
  cover: PortfolioImage;
  media: readonly PortfolioMedia[];
};

// Add only approved work. A project has one primary section and can have many tags.
export const creativeProjects: readonly CreativeProject[] = [];

export const portfolioCollections = [
  {
    path: "/work",
    title: "Creative portfolio",
    description: "Editorial content, campaign concepts and the creative decisions behind them.",
    empty: "Approved creative work will appear here when available.",
    entries: creativeProjects,
  },
  {
    path: "/case-studies",
    title: "Case studies",
    description: "A closer look at the business challenge, the strategy, the execution and the results.",
    empty: "Verified case studies will appear here when available.",
    entries: [] as readonly CaseStudy[],
  },
] as const;
