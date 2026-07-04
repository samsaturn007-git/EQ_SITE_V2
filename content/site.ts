/**
 * Global site config. The founder WhatsApp number comes from
 * NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, country code included,
 * e.g. "919812345678"). A placeholder keeps links valid in dev.
 */
const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919800000000";

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://equatorai.in",
  description:
    "Equator gives Indian SMEs an AI back-office team — marketing, sales, CRM, support and operations, run by AI agents you control from WhatsApp.",
  contactEmail: "hello@equatorai.in",
  careersEmail: "careers@equatorai.in",
  waNumber: WA_NUMBER,
  waLink: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi Equator")}`,
} as const;

export const NAV_LINKS = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", href: "/company" },
] as const;

export const CTA = {
  whatsapp: "Chat on WhatsApp",
  waitlist: "Join the waitlist",
} as const;

export const FOOTER = {
  blurb:
    "An AI operating system that runs the back-office of Indian small business — controlled from WhatsApp.",
  madeIn: "Made in Mumbai",
  footnote: "Equator is currently onboarding design partners in Mumbai.",
  copyright: "© Equator AI 2026",
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
  ],
} as const;
