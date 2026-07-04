# Equator AI — Marketing Website

The public marketing site for **Equator AI** — an AI operating system that runs the
back-office of Indian small and medium businesses (marketing, sales, CRM, support,
finance ops) through coordinated AI agents, controlled by the owner from WhatsApp.

Design language: **"A Bombay lab"** — the editorial restraint of
[generalintelligencecompany.com](https://www.generalintelligencecompany.com) plus the
product confidence of [cofounder.co](https://cofounder.co), re-grounded in navy ink,
teal, warm paper, and a sparing saffron accent. The signature visual device is the
`<WhatsAppMock>` — plausible product UI as WhatsApp conversations, Hinglish included.

## Tech stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first `@theme` design tokens in `app/globals.css`)
- **Framer Motion** (scroll reveals) + **Lenis** (smooth scrolling)
- **Fraunces** (display serif) / **Inter** (body) / **IBM Plex Mono** (Fig. labels)
- **Vercel Analytics** — `cta_whatsapp` / `cta_waitlist` / `waitlist_submitted` events

## Getting started

```bash
cp .env.example .env.local   # set NEXT_PUBLIC_WHATSAPP_NUMBER etc.
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Founder WhatsApp number for every wa.me CTA (digits only, incl. country code) |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata/sitemap/robots |
| `WAITLIST_WEBHOOK_URL` | Optional: waitlist entries POSTed here as JSON (durable store on Vercel) |
| `RESEND_API_KEY` + `NOTIFY_EMAIL` | Optional: email notification per signup |

Without a webhook, waitlist entries append to `.data/waitlist.jsonl` (fine locally;
ephemeral on Vercel — set the webhook in production).

## Structure

```
content/            # ALL site copy as typed objects — edit copy here, not in JSX
  site.ts           # WhatsApp number/link, nav, footer, CTAs
  home.ts, how-it-works.ts, industries.ts, pricing.ts, company.ts, team.ts, waitlist.ts
app/
  page.tsx            # Home (hero → credibility → what-is → steps → agents → café story → comparison → CTA)
  how-it-works/       # architecture story + guardrails ("what we're honest about")
  industries/         # industry pack cards
  pricing/            # tier cards + usage estimator + FAQ (+ FAQPage JSON-LD)
  company/            # manifesto, principles, team, careers
  waitlist/           # form page; also a global modal on every page
  api/waitlist/       # validation + honeypot + persistence
  globals.css         # the entire design system (@theme tokens, classes)
components/
  mocks/              # WhatsAppMock + DashboardMock — the site's personality
  home/  pricing/  hiw/  waitlist/   # per-page sections
  ui/                 # atoms (Container, Section, Heading, FigCaption…), Button, Reveal
  Nav.tsx  Footer.tsx  CTABand.tsx  PageHero.tsx  SmoothScroll.tsx  MotionSafety.tsx
```

## Editing pricing / estimator

Tier figures live in `content/pricing.ts`. The usage-estimator constants (baseline
usage, busy-level multipliers, breakdown shares) are at the top of
`components/pricing/UsageEstimator.tsx` — one place, plain numbers.

## Notes

- **No fabricated social proof** — the credibility strip states the honest status
  ("Now onboarding our first design partners in Mumbai"). Keep it that way.
- Hinglish appears only inside product mockups and quoted example messages — never
  in headings or navigation.
- `?still` on any URL disables Lenis smooth-scroll (used by tooling; harmless).
- Entrance animations respect `prefers-reduced-motion` (MotionSafety fallback).
