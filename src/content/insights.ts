export type Insight = {
  slug: string;
  category: string;
  coverAlt: string;
  title: string;
  summary: string;
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
};

export const articles: readonly Insight[] = [
  {
    slug: "useful-content",
    coverAlt: "Colleagues marking up planning notes between two open laptops",
    category: "Content strategy",
    title: "Why useful content beats posting for the sake of posting",
    summary: "Build your editorial calendar around the questions people ask before they decide.",
    sections: [
      {
        heading: "Start with the questions you already hear",
        paragraphs: [
          "Ask the people who answer inquiries to write down the questions that come up repeatedly. Capture the language customers use. A clinic may hear questions about what to expect during a first visit, while a property business may hear requests for details about the area or about arranging a viewing. Each question points to a decision the audience is trying to make.",
          "Group those questions by decision stage. Someone researching the options needs a plain-language explanation. Someone comparing providers may need to understand how the work happens. Someone ready to proceed needs a clear next step and enough information to take it confidently.",
        ],
      },
      {
        heading: "Give each piece a clear job",
        paragraphs: [
          "Choose a format based on the question. A short video can show how to prepare for a viewing. An article can explain differences between two services that people often confuse. A checklist can help someone gather what they need before a first conversation. Answer the main question early, then add detail where it helps the reader decide.",
          "For the next planning cycle, pick three recurring questions and assign a purpose to each piece. Give the person closest to the work a chance to review it for accuracy. Link to the next relevant step, such as a fuller explanation or a consultation.",
        ],
      },
      {
        heading: "Learn from what happens next",
        paragraphs: [
          "Check whether the piece helps readers take its intended next step. If it answers a common question, ask the inquiry team whether callers arrive better prepared. If it explains an offer, see whether readers reach the relevant service page. Use those observations to improve the explanation before increasing the publishing schedule.",
        ],
      },
    ],
  },
  {
    slug: "building-authority",
    coverAlt: "A speaker presenting to a seated audience in front of a large screen",
    category: "Professional branding",
    title: "Building authority without chasing every trend",
    summary: "Give audiences a clear idea of what you know, how you work and when they can rely on you.",
    sections: [
      {
        heading: "Define a subject you can explain well",
        paragraphs: [
          "List the decisions people trust you to help them make. Choose a few themes where you can describe tradeoffs and explain how you think. A property business might explain how to compare layouts when floor areas look similar. A clinical practice might explain how a first consultation works and what kinds of questions a patient can bring.",
          "Write a short description of what your audience should expect from each theme. If a new format helps communicate that idea, use it. Keep the same standards of accuracy and clarity across short clips, longer articles and conversations.",
        ],
      },
      {
        heading: "Make your reasoning visible",
        paragraphs: [
          "Answer the question first and show the factors that affect the answer. Explain unfamiliar terms the first time you use them. When the answer depends on context, say what information a professional would need to evaluate it. In healthcare, keep public explanations general and leave individual advice to a private consultation.",
          "Ask the subject expert to check accuracy and ask someone outside the field to check whether the explanation makes sense. That combination can catch both technical problems and jargon that makes an otherwise sound explanation hard to use.",
        ],
      },
      {
        heading: "Keep the promise across channels",
        paragraphs: [
          "Review the site, public profiles and consultation flow together. Make sure they explain the same services and allow people to find the right next step. Over time, record which questions come up after people encounter your content. Their questions can reveal which ideas are understood and which need clearer examples.",
        ],
      },
    ],
  },
  {
    slug: "valuable-inquiries",
    coverAlt: "Three colleagues discussing work around a shared office table",
    category: "Performance",
    title: "What makes an inquiry valuable?",
    summary: "Use feedback from real conversations to understand which campaigns create relevant opportunities.",
    sections: [
      {
        heading: "Agree on what a relevant inquiry looks like",
        paragraphs: [
          "Start with the offer. What needs can the business meet? Which locations can it serve? What should someone know before starting a conversation? Agree on a brief definition that both the campaign team and the people handling inquiries can apply consistently.",
          "Keep criteria relevant to the service and review them as the offer changes. For healthcare, work with aggregate campaign and follow-up information and keep patient details out of marketing reports.",
        ],
      },
      {
        heading: "Follow inquiries past the form submission",
        paragraphs: [
          "Record whether the team was able to reach the person, whether their request fit the offer and whether a conversation followed. Capture broad reasons when something breaks down. A surge in inquiries from outside the service area may point to campaign targeting. Repeated questions about what is included may point to an unclear landing page.",
          "Review response time too. A campaign can reach an interested audience while a slow handoff leaves that interest unanswered. Compare the path from campaign to conversation before drawing conclusions about the campaign itself.",
        ],
      },
      {
        heading: "Make one improvement and check the result",
        paragraphs: [
          "Change the factor most closely tied to the problem you observed. Clarify who the service is for, align the campaign message with the page or improve the inquiry handoff. Then review the next set of conversations using the same definitions. This gives you a stronger basis for deciding where to put time and budget.",
        ],
      },
    ],
  },
];

export function readingMinutes(article: Insight) {
  const text = [
    article.title,
    article.summary,
    ...article.sections.flatMap(({ heading, paragraphs }) => [heading, ...paragraphs]),
  ].join(" ");
  return Math.ceil(text.trim().split(/\s+/).length / 225);
}
