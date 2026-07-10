/** Pricing page copy — PRD §6.4, implemented verbatim. Launch pricing.
 * Tiers are named for lines on the map — Tropic, Vertex, Meridian —
 * because the company is named for one. */

export const PRICING_HERO = {
  h1: "Start simple. Pay for what your agents actually do.",
  sub: "A predictable platform fee, plus usage credits for the work your agents perform — model time, messages, and any ad spend. No lock-in, cancel monthly.",
} as const;

export type Tier = {
  name: string;
  /** Mono ticket code printed on the card header — a line on the map. */
  code: string;
  /** Short mono line for the ticket stub. */
  tagline: string;
  price: string;
  priceNote?: string;
  audience: string;
  includes: string[];
  highlight?: boolean;
  badge?: string;
  ctaLabel?: string;
  /** Platform fee in ₹/mo for the estimator; null = custom. */
  fee: number | null;
  /** Usage allowance included in the fee, ₹/mo. */
  includedUsage: number;
};

export const TIERS: Tier[] = [
  {
    name: "Tropic",
    code: "TRO · 23.43°N",
    tagline: "The first latitude",
    price: "₹5,000/mo",
    priceNote: "+ usage",
    audience: "Single-outlet businesses",
    includes: [
      "Support + Content agents",
      "WhatsApp-first control",
      "Assisted onboarding",
      "₹1,000 usage included",
    ],
    fee: 5000,
    includedUsage: 1000,
  },
  {
    name: "Vertex",
    code: "VER · ZENITH",
    tagline: "The sun overhead",
    price: "₹20,000/mo",
    priceNote: "+ usage",
    audience: "Established SMEs & multi-outlet",
    includes: [
      "All six agents",
      "CRM/ERP connectors (Zoho, Tally)",
      "Dashboard & reports",
      "₹4,000 usage included",
    ],
    highlight: true,
    badge: "Most popular",
    fee: 20000,
    includedUsage: 4000,
  },
  {
    name: "Meridian",
    code: "MER · 82.5°E",
    tagline: "Where IST is set",
    price: "₹40,000/mo",
    priceNote: "+ usage",
    audience: "Larger SMEs & mid-market",
    includes: [
      "Multi-user with roles",
      "Optimization agent",
      "Priority support & pack tuning",
      "₹6,000 usage included",
    ],
    fee: 40000,
    includedUsage: 6000,
  },
  {
    name: "Custom",
    code: "CUS · YOUR MAP",
    tagline: "A line of your own",
    price: "On request",
    audience: "Large organisations & franchises",
    includes: [
      "Single-tenant deployment",
      "SSO & audit trails",
      "Dedicated onboarding",
      "Volume usage pricing",
    ],
    ctaLabel: "Talk to us",
    fee: null,
    includedUsage: 0,
  },
];

export const ESTIMATOR = {
  h2: "Estimate your month.",
  sliderLabel: "How busy is your business?",
  levels: ["Quiet", "Steady", "Busy", "Peak season"],
  footnote:
    "Estimates. Usage covers the real resources your agents consume; you only pay beyond the included allowance.",
} as const;

/**
 * Midnight ticker interlude — every phrase is lifted from, or directly
 * supported by, the pricing copy above (hero, tiers, FAQ). No new claims.
 */
export const PRICING_TICKER = {
  label: "No surprises",
  phrases: [
    "No lock-in",
    "Cancel monthly",
    "From ₹5,000/mo",
    "Tropic · Vertex · Meridian",
    "Line-by-line billing",
    "Usage allowance in every plan",
    "Pay for what your agents actually do",
  ],
} as const;

/** Route-specific closing band copy — restates the facts above, nothing new. */
export const PRICING_CTA = {
  h2: "Numbers you can hold us to.",
  sub: "A predictable platform fee, usage billed line by line, and no lock-in — cancel monthly. Ask us anything on WhatsApp.",
} as const;

export const FAQ = {
  h2: "Questions, answered plainly.",
  items: [
    {
      q: "What counts as usage?",
      a: "The real resources your agents consume: model time (tokens/compute), messages sent on channels like WhatsApp, and — only if you run ads — ad spend and data costs. Every plan includes a usage allowance; anything beyond it is billed transparently, line by line.",
    },
    {
      q: "Do I need to learn new software?",
      a: "No. WhatsApp is the interface — you approve, direct and ask questions in chat, in your language. A simple dashboard exists for reports and settings, but it's optional.",
    },
    {
      q: "Will the AI post or spend without asking?",
      a: "No. Anything that spends money or touches your brand waits for your one-tap approval. Autonomy is earned per task — an agent acts alone only after it has proven itself under your review.",
    },
    {
      q: "Does this replace my staff?",
      a: "It takes the repetitive 80% — answering, drafting, logging, reconciling — so your people move up to judgment, strategy and relationships. Most partners find they stop needing the next hire, not the team they have.",
    },
    {
      q: "What about my data?",
      a: "Your data is isolated per business, encrypted, and never used to train anyone else's Equator. We are building to India's DPDP data-protection standards from day one.",
    },
    {
      q: "We run on Tally — will this work?",
      a: "Yes. Equator operates Tally through a secure bridge on your machine — raising vouchers, reading receivables, reconciling payouts. You keep Tally; Equator just does the typing.",
    },
  ],
} as const;
