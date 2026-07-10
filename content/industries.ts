/** Industries page copy — PRD §6.3, extended with the full pack index. */

export const IND_HERO = {
  h1: "One engine. Built for your kind of business.",
  sub: "Equator's core is shared by everyone. An industry pack tunes it to your world — your channels, your KPIs, your customers' questions. From a single counter to a multi-city operation.",
} as const;

export type Pack = {
  name: string;
  chips: string[];
  bullets: string[];
  mockLine?: string;
  /** The range of businesses the pack serves — small end → large end. */
  examples?: string;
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
    examples: "Single cafés → cloud kitchens → multi-outlet QSR chains",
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
    examples: "Instagram boutiques → multi-store fashion retail",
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
    examples: "Solo practices → multi-specialty clinic chains",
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
    examples: "Neighbourhood classes → multi-branch institutes",
  },
  {
    name: "Salons & Studios",
    chips: ["WhatsApp", "Instagram", "Google", "Booking apps"],
    bullets: [
      "Slots filled, reminders sent, rebooking nudged on time",
      "No-show gaps offered to the waitlist automatically",
      "Before-and-after content drafted from your camera roll",
    ],
    mockLine: '"Kal 3 slots khaali — waitlist ko offer karun? ✅"',
    examples: "Single-chair studios → franchise salon chains",
  },
  {
    name: "Real Estate & Brokerages",
    chips: ["WhatsApp", "99acres", "MagicBricks", "Google", "CRM"],
    bullets: [
      "Portal leads answered in minutes, not days",
      "Site visits scheduled, confirmed and followed up",
      "Listings kept fresh; every enquiry logged to your CRM",
    ],
    mockLine: '"2BHK lead garam hai — Sunday site visit fix karun? ✅"',
    examples: "Independent brokers → developer sales teams",
  },
  {
    name: "Hotels & Resorts",
    chips: ["WhatsApp", "Google", "Booking.com", "MakeMyTrip", "Instagram"],
    bullets: [
      "Direct-booking enquiries answered before the OTA takes its cut",
      "Reviews replied to in your voice, ratings defended",
      "Occupancy, OTA payouts and refunds reconciled nightly",
    ],
    mockLine: '"Weekend 80% full — baaki rooms Instagram pe daalun? ✅"',
    examples: "Boutique homestays → resorts & multi-property groups",
  },
  {
    name: "Auto Dealers & Service",
    chips: ["WhatsApp", "Google", "JustDial", "Dealer software"],
    bullets: [
      "Test-drive and service bookings confirmed while you sell",
      "Service reminders that bring customers back on schedule",
      "Insurance and AMC renewals chased before they lapse",
    ],
    mockLine: '"12 services due next week — reminders bhej dun? ✅"',
    examples: "Multi-brand workshops → authorised dealerships",
  },
  {
    name: "D2C & E-commerce",
    chips: ["Shopify", "Amazon", "Instagram", "WhatsApp", "Razorpay", "Shiprocket"],
    bullets: [
      '"Where is my order?" answered instantly, COD confirmed to cut RTOs',
      "Abandoned-cart and repeat-purchase journeys run themselves",
      "Marketplace payouts reconciled against orders, returns flagged",
    ],
    mockLine: '"18 carts pending — recovery sequence chalaun? ✅"',
    examples: "Emerging Instagram brands → marketplace-scale D2C",
  },
  {
    name: "Manufacturing & Distribution",
    chips: ["WhatsApp", "IndiaMART", "Email", "Tally"],
    bullets: [
      "IndiaMART and email enquiries answered and qualified the same day",
      "Order status, dispatch updates and follow-ups off your desk",
      "Receivables tracked in Tally, polite payment reminders sent",
    ],
    mockLine: '"₹4.2L outstanding 30+ days — reminder bhejun? ✅"',
    examples: "Family-run units → multi-plant distributors & exporters",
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
    "Salons & Studios",
    "Real Estate & Brokerages",
    "Hotels & Resorts",
    "Auto Dealers & Service",
    "D2C & E-commerce",
    "Manufacturing & Distribution",
    "One shared engine",
    "Tuned to your world",
  ],
} as const;

/** Route-specific closing band copy — restates the facts above, nothing new. */
export const INDUSTRIES_CTA = {
  h2: "Whatever you run, the engine fits.",
  sub: "Packs are configuration, not custom software. Tell us what you do on WhatsApp and we'll tune Equator to your world.",
} as const;
