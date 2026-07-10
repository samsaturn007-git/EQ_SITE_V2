/** Waitlist page copy — PRD §6.6, implemented verbatim. */

export const WAITLIST = {
  h1: "Be one of the first 95.",
  sub: "Special access for the first 95 businesses — founder-led onboarding, launch pricing locked for a year, and a direct line to the team.",
  industries: [
    "Restaurant/Café",
    "Retail/Fashion",
    "Clinic",
    "Coaching",
    "Other",
  ],
  fields: {
    name: "Name",
    business: "Business name",
    industry: "Industry",
    city: "City",
    whatsapp: "WhatsApp number",
    timeSink: "What's your biggest time-sink? (optional)",
  },
  submit: "Claim your spot",
  privacyNote: "No spam, no sharing your number. One message when your batch opens.",
  success: {
    title: "You're on the list.",
    sub: "We onboard the first 95 in small batches. Here's what happens next:",
    next: [
      "We read your note and reply on WhatsApp within 48 hours.",
      "A 20-minute call to map your busiest workflows.",
      "Your agents go live — launch pricing locked for a year.",
    ],
    talk: "Questions meanwhile?",
    email: "Email the founders",
  },
  /* "First 95" ticket dressing — structural chrome, no claims. */
  ticket: {
    brand: "EQUATOR — SPECIAL ACCESS",
    admit: "FIRST 95 — ADMIT ONE",
    confirmed: "FIRST 95 — CONFIRMED",
    rail: "FIRST 95 — BOMBAY",
    stamp: "CONFIRMED",
    stampLine2: "FIRST 95",
    seatLabel: "SEAT",
    seatOf: "OF 95",
    perks: ["Founder-led onboarding", "Launch pricing, locked a year", "Direct line to the team"],
  },
} as const;
