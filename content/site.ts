/** The one inbox every contact surface points at — change it here only. */
const CONTACT_EMAIL = "eq@goequator.tech";

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://equatorai.in",
  description:
    "Equator gives Indian SMEs an AI back-office team — marketing, sales, CRM, support and operations, run by AI agents you control from WhatsApp.",
  contactEmail: CONTACT_EMAIL,
  careersEmail: CONTACT_EMAIL,
} as const;

/** Social profiles — single source for the footer, company page and JSON-LD. */
export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/equator.ai/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/equatorai07/" },
] as const;

export const NAV_LINKS = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", href: "/company" },
] as const;

export const CTA = {
  waitlist: "Join waitlist",
  contact: "Contact us",
} as const;

export const FOOTER = {
  blurb:
    "An AI operating system that runs the back-office of Indian small business — controlled from WhatsApp.",
  madeIn: "Made in Mumbai",
  footnote: "Equator is opening to its first 95 businesses — Mumbai first.",
  copyright: "© Equator AI 2026",
  socials: SOCIALS,
} as const;
