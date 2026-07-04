/** How-it-works page copy — PRD §6.2, implemented verbatim. */
import type { WaMessage } from "./home";

export const HIW_HERO = {
  h1: "One brain. Your tools as hands. WhatsApp as the face.",
  sub: "Equator's architecture in plain language — and an honest note on what AI agents can and can't yet do.",
} as const;

export const KNOWLEDGE = {
  h2: "First, Equator learns your business inside out.",
  body: 'Your catalogue, your customers, your conversations and their outcomes become a private, linked "second brain" for your business — semantic search plus a living graph of products ↔ customers ↔ campaigns ↔ results. It is isolated per business and encrypted; your Equator knows only you.',
  figCaption: "The org brain: your data, linked.",
} as const;

export const REASONING = {
  h2: "Then it thinks — with the right brain for each job.",
  body: "Routine drafting runs on fast, inexpensive models; hard judgment calls escalate to frontier reasoning (Claude). Every agent works the same loop — plan, retrieve what it knows, act, observe the result. That routing is why Equator costs thousands per month, not lakhs.",
} as const;

export const HANDS = {
  h2: "Then it acts — on the tools you already trust.",
  tiers: [
    {
      tier: "Modern cloud",
      tools: "Zoho, Salesforce, Freshworks",
      how: "Direct APIs — read and write, natively.",
    },
    {
      tier: "Tally",
      tools: "TallyPrime on your desktop",
      how: "A secure middleware bridge. We operate Tally; you keep Tally.",
    },
    {
      tier: "No-API tools",
      tools: "Spreadsheets, legacy software",
      how: "CSV import/export and assisted migration.",
    },
  ],
  mock: [
    { from: "owner", text: "Sharma ji ko 5,000 ka invoice bhej do", voiceNote: true },
    {
      from: "equator",
      text: "Draft voucher ready in Tally: Sharma Traders, ₹5,000, GST 18%. Post it?",
      approvals: ["✅ Approve", "✏️ Edit"],
    },
    { from: "owner", text: "✅" },
    { from: "equator", text: "Invoice posted and sent on WhatsApp as PDF." },
  ] satisfies WaMessage[],
} as const;

export const LOOP = {
  h2: "And it never stops learning.",
  body: "Every action is logged with its outcome. Campaigns A/B test themselves. When you edit a draft, the edit becomes training signal. Our system's edge is the outcome data, not any single model.",
} as const;

export const GUARDRAILS = {
  h2: "What we're honest about.",
  bullets: [
    "At launch, every action that spends money or touches your brand requires human approval.",
    "Autonomy is earned task by task — an agent runs solo only after it has proven itself under review.",
    "We respect platform rules on WhatsApp and Instagram — no grey-area automation that risks your accounts.",
    "AI agents are not perfect. That is exactly why the system is designed around your review, not around blind trust.",
  ],
} as const;

/** Midnight interlude strip — every phrase is lifted from the chapters above. */
export const HIW_TICKER = {
  label: "Plain language",
  phrases: [
    "One brain",
    "Your tools as hands",
    "WhatsApp as the face",
    "Plan, retrieve, act, observe",
    "And it never stops learning",
    "Autonomy is earned task by task",
  ],
} as const;

/** Route-specific closing band copy — restates the page, nothing new. */
export const HIW_CTA = {
  h2: "See the machine run on your own workload.",
  sub: "Bring one real task and watch the loop work — plan, retrieve, act, observe. Anything that spends money or touches your brand waits for your approval.",
} as const;
