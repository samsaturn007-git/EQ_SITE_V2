/** Industries page copy — PRD §6.3, implemented verbatim. */

export const IND_HERO = {
  h1: "One engine. Built for your kind of business.",
  sub: "Equator's core is shared by everyone. An industry pack tunes it to your world — your channels, your KPIs, your customers' questions.",
} as const;

export type Pack = {
  name: string;
  chips: string[];
  bullets: string[];
  mockLine?: string;
  custom?: boolean;
  body?: string;
};

export const PACKS: Pack[] = [
  {
    name: "Restaurants & Cafés",
    chips: ["Zomato", "Swiggy", "Google", "WhatsApp", "Instagram"],
    bullets: [
      'Every "table milega?" answered in minutes',
      "Reviews requested, ratings protected",
      "Payouts reconciled nightly",
    ],
    mockLine: '"Aaj ka special post kar dun? ✅"',
  },
  {
    name: "Retail & Fashion",
    chips: ["Instagram", "WhatsApp Catalogue", "Shopify", "Razorpay"],
    bullets: [
      "DMs converted to orders, COD confirmed",
      "Abandoned carts recovered automatically",
      "This week's bestsellers become next week's content",
    ],
    mockLine: '"3 carts pending — reminder bhejun? ✅"',
  },
  {
    name: "Clinics & Wellness",
    chips: ["WhatsApp", "Google", "Practice software"],
    bullets: [
      "Appointments booked and reminded automatically",
      "No-shows followed up politely",
      "Reviews built visit by visit",
    ],
    mockLine: '"Kal ke 8 appointments confirm ho gaye ✅"',
  },
  {
    name: "Coaching & Education",
    chips: ["WhatsApp", "Instagram", "Lead forms"],
    bullets: [
      "Every enquiry answered before it goes cold",
      "Counsellor-style follow-up sequences",
      "Admissions-season content calendar",
    ],
    mockLine: '"2 new enquiries — demo class offer bhejun? ✅"',
  },
  {
    name: "Something else?",
    chips: [],
    bullets: [],
    custom: true,
    body: "The engine is industry-agnostic. If your business runs on WhatsApp and hustle, we can build your pack. Tell us what you do.",
  },
];

export const IND_FOOTNOTE =
  "Packs are configuration, not custom software — which is why Equator stays affordable.";

/**
 * Midnight ticker interlude — the real pack names from PACKS above, plus
 * two lines lifted from the hero copy. No new claims.
 */
export const INDUSTRIES_TICKER = {
  label: "One engine",
  phrases: [
    "Restaurants & Cafés",
    "Retail & Fashion",
    "Clinics & Wellness",
    "Coaching & Education",
    "One shared engine",
    "Tuned to your world",
  ],
} as const;

/** Route-specific closing band copy — restates the facts above, nothing new. */
export const INDUSTRIES_CTA = {
  h2: "Whatever you run, the engine fits.",
  sub: "Packs are configuration, not custom software. Tell us what you do on WhatsApp and we'll tune Equator to your world.",
} as const;
