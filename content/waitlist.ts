/** Waitlist page copy — PRD §6.6, implemented verbatim. */

export const WAITLIST = {
  h1: "Be one of the first fifty.",
  sub: "Design partners get founder-led onboarding, launch pricing locked for a year, and a direct line to the team.",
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
  submit: "Join the waitlist",
  privacyNote: "No spam, no sharing your number. One message when your batch opens.",
  success: {
    title: "You're on the list.",
    sub: "We onboard design partners in small batches. Here's what happens next:",
    next: [
      "We read your note and reply on WhatsApp within 48 hours.",
      "A 20-minute call to map your busiest workflows.",
      "Your agents go live — launch pricing locked for a year.",
    ],
    talk: "Prefer to talk now?",
  },
  /* "Design Partner Pass" ticket dressing — structural chrome, no claims. */
  ticket: {
    brand: "EQUATOR — DESIGN PARTNER PASS",
    admit: "BATCH 01 — ADMIT ONE",
    confirmed: "BATCH 01 — CONFIRMED",
    rail: "FIRST FIFTY — BOMBAY",
    stamp: "CONFIRMED",
    stampLine2: "BATCH 01",
  },
} as const;
