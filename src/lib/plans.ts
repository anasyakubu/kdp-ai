export type PlanId = 'free' | 'author' | 'studio';

export interface Plan {
  id: PlanId;
  name: string;
  blurb: string;
  credits: number; // monthly AI generations; -1 = unlimited
  features: string[];
}

// Prices are no longer stored here — they live per-currency in currency.ts
// (PRICES table) so a single plan can be sold in ₦, $, and €.
export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Reader',
    blurb: 'Test the waters. Generate a handful of ideas and titles.',
    credits: 10,
    features: [
      '10 AI generations / month',
      'Title & subtitle generator',
      'Book idea brainstorming',
      'Single KDP category suggestion',
    ],
  },
  {
    id: 'author',
    name: 'Author',
    blurb: 'For the indie author shipping books, not just dreaming them.',
    credits: 300,
    features: [
      '300 AI generations / month',
      'Everything in Reader',
      'Full back-cover blurb writer',
      'Keyword & category research',
      'A+ content / description builder',
      'Chapter outline generator',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    blurb: 'For prolific publishers running a catalog at scale.',
    credits: -1,
    features: [
      'Unlimited AI generations',
      'Everything in Author',
      'Bulk title & blurb batches',
      'Series & pen-name workspaces',
      'Ad copy & launch email writer',
      'Priority model access',
    ],
  },
];

export const planById = (id: PlanId) => PLANS.find((p) => p.id === id)!;

export type ToolId =
  | 'title' | 'blurb' | 'keywords' | 'outline' | 'description' | 'ads';

export interface Tool {
  id: ToolId;
  name: string;
  desc: string;
  minPlan: PlanId;
  system: string;
}

export const TOOLS: Tool[] = [
  {
    id: 'title',
    name: 'Title & Subtitle Studio',
    desc: 'Catchy, click-worthy titles tuned for Amazon search.',
    minPlan: 'free',
    system:
      'You are a veteran Amazon KDP title strategist. Given a book topic, produce 6 compelling title + subtitle pairs optimized for both browsing appeal and KDP keyword discoverability. Vary the angle (benefit-driven, curiosity, authority, transformation). Return as a numbered markdown list, each item as **Title** — subtitle.',
  },
  {
    id: 'blurb',
    name: 'Back-Cover Blurb Writer',
    desc: 'A hooky sales description that converts browsers to buyers.',
    minPlan: 'author',
    system:
      'You are an elite book-description copywriter for Amazon KDP. Write one polished back-cover blurb: a gripping hook line, 2–3 short benefit paragraphs, a bulleted list of what the reader gets, and a punchy call to action. Use clean markdown. Keep it under 200 words.',
  },
  {
    id: 'keywords',
    name: 'Keyword & Category Research',
    desc: '7 KDP keywords + best browse categories.',
    minPlan: 'author',
    system:
      'You are an Amazon KDP SEO expert. For the given book, return: (1) exactly 7 KDP backend keyword phrases (low-competition, buyer-intent) as a markdown list, and (2) 3 recommended Amazon browse categories with a one-line reason each. Be specific and realistic.',
  },
  {
    id: 'outline',
    name: 'Chapter Outline Generator',
    desc: 'A structured, logical chapter-by-chapter outline.',
    minPlan: 'author',
    system:
      'You are a developmental book editor. Produce a clear chapter-by-chapter outline (8–12 chapters) for the given book. For each chapter give a strong title and a one-sentence summary of what it covers. Use a numbered markdown list.',
  },
  {
    id: 'description',
    name: 'A+ Content Builder',
    desc: 'Structured A+ / product page copy blocks.',
    minPlan: 'author',
    system:
      'You are an Amazon A+ content specialist. Given a book, draft 3 A+ content modules. For each: a bold headline and 1–2 sentences of supporting copy. Make them visual, benefit-led, and skimmable. Use markdown.',
  },
  {
    id: 'ads',
    name: 'Launch & Ads Copy',
    desc: 'Sponsored-ad headlines and a launch email.',
    minPlan: 'studio',
    system:
      'You are a book-marketing copywriter. Given a book, produce: (1) 5 Amazon Sponsored Products ad headlines (under 80 chars each), and (2) one short launch announcement email (subject line + ~120-word body). Use markdown with clear sections.',
  },
];