type Industry = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  opportunity: string;
  plan: string;
  production: string;
  distribution: string;
  measurement: string;
  faq: readonly [string, string][];
};

export const targetIndustries: readonly Industry[] = [
  {
    slug: "healthcare", name: "Healthcare", headline: "Make clinical expertise easier to understand.",
    summary: "Established practices face a trust gap when people search for care. Patients need clear information about services and what a visit involves before deciding whom to contact.",
    opportunity: "Use clinician-reviewed explanations to answer recurring questions about appointments and services. Make the practice’s scope clear so people can find the right next step.",
    plan: "Review public search intent, service pages and common scheduling questions with the practice. Build a positioning statement around the team's documented specialties and the community it serves.",
    production: "Plan clinician-led educational videos and accessible service explainers. Review claims with the practice before release and keep patient stories, records and contact details out of production.",
    distribution: "Prioritize relevant local search and a clear appointment path. Review professional rules, platform restrictions and the proposed targeting before launching any paid activity.",
    measurement: "Track aggregate appointment-path activity and discuss fit with the scheduling team. Separate general marketing events from patient systems and keep individual health information out of reporting.",
    faq: [["Who reviews clinical claims?", "A qualified reviewer at the practice should approve clinical statements and confirm that educational material reflects its services."], ["Do we need to share patient information?", "No. We can work with general service questions and aggregate feedback without access to individual records."]],
  },
  {
    slug: "real-estate", name: "Real Estate", headline: "Give qualified buyers a reason to visit.",
    summary: "A strong property can lose attention when buyers cannot picture the layout, understand the neighborhood or tell which details matter to them.",
    opportunity: "Give prospects enough context to decide whether to arrange a viewing. Show the space and answer practical questions about access and surroundings before asking for contact details.",
    plan: "Review the inventory, verified specifications and common buyer questions. Group listings by purchase intent and identify a useful point of distinction for each offer.",
    production: "Plan walkthroughs around how people move through a property. Use accurate floor plans, architectural details and location footage with the required usage permissions.",
    distribution: "Pair focused location and intent campaigns with pages that match the actual offer. Review housing ad rules and targeting restrictions before launch.",
    measurement: "Review inquiries that turn into viewings and reasons prospects disengage. Use that feedback to correct listing information and refine offer-specific campaigns.",
    faq: [["How do you handle changing availability?", "Agree on a source of truth for availability. Use it to update landing pages and pause advertising when an offer changes."], ["Can you promise a sales result?", "Sales depend on inventory, pricing, buyer demand and follow-up. We measure the agreed steps between discovery and a relevant conversation."]],
  },
  {
    slug: "ecommerce", name: "E-commerce", headline: "Make the product easier to choose.",
    summary: "Established stores can spend more to attract shoppers while product pages still leave questions about fit, materials, delivery or how a product works.",
    opportunity: "Show the product in use and clarify what makes it worth choosing. Bring the same message from the ad through the product page so shoppers can make an informed decision.",
    plan: "Review the catalog, customer feedback, return reasons and stock priorities. Choose which products and purchase objections merit investment first.",
    production: "Build a shot list that covers scale, detail and use. Adapt the resulting photography and demonstrations into product-page content and campaign variants.",
    distribution: "Coordinate prospecting and product campaigns with stock and margins. Test a small number of distinct messages at a time so performance can guide the next creative brief.",
    measurement: "Review contribution, checkout progression and returns alongside sales and spend. Compare similar periods and account for changes in inventory or promotions.",
    faq: [["Do we need to reshoot the whole catalog?", "Start with commercially important products where imagery or demonstrations can answer a clear buying question."], ["Can promotions dictate the strategy?", "Promotions can support a defined objective. Review margin, stock and customer fit before relying on a discount to drive demand."]],
  },
  {
    slug: "finance", name: "Finance", headline: "Help people assess financial expertise.",
    summary: "Financial decisions involve uncertainty and complex terms. Established firms need a clear way to explain who they serve, what their process involves and where its limits are.",
    opportunity: "Use plain-language education to help prospects prepare for a conversation. Explain the questions a professional will ask and the information a prospect should consider.",
    plan: "Confirm the firm’s permitted activities and audiences with its reviewers. Identify recurring misconceptions and build a messaging guide with a clear approval path.",
    production: "Develop expert-led explainers with balanced wording. Route material through the firm’s approval process and preserve relevant disclosures across formats.",
    distribution: "Review local promotion requirements and platform policies before any campaign. Use landing pages that explain eligibility and the purpose of the inquiry without suggesting guaranteed returns.",
    measurement: "Track aggregate inquiry fit and progression to a conversation. Review what prospects understood, then refine content and the inquiry path without collecting sensitive financial details in marketing tools.",
    faq: [["Who signs off on financial promotions?", "The firm’s authorized reviewer should confirm what may be published and whether disclosures or other requirements apply."], ["Does the content provide financial advice?", "Public content is general education. Individual advice belongs in the firm’s appropriate client process."]],
  },
  {
    slug: "personal-branding", name: "Personal Branding", headline: "Build a public voice around your expertise.",
    summary: "Established experts often have strong experience but a scattered public profile. An audience may recognize a name and still have little idea when to seek that person out.",
    opportunity: "Own a few useful subjects and explain them in a recognizable voice. Give people a way to go deeper when a short answer raises a better question.",
    plan: "Interview the expert, identify the decisions audiences ask them to help with and choose themes grounded in their own methods and point of view.",
    production: "Record focused educational sessions. Edit clips and articles around ideas that stand on their own, with the expert reviewing context and claims before publication.",
    distribution: "Choose channels based on where the audience learns. Promote proven educational material selectively and point interested readers toward relevant services or resources.",
    measurement: "Look beyond follower counts to recurring questions, relevant introductions and inquiry quality. Use those signals to improve the topics and formats.",
    faq: [["How much of my time will production need?", "Agree on a recording and review schedule before work starts. Group related topics so each session produces several coherent pieces."], ["Will the content still sound like me?", "Use your explanations and examples as source material, then review drafts together to keep the language and reasoning faithful to your work."]],
  },
];
