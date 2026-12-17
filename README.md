# Equator AI · Product website

A Next.js site that explains how a small business owner could manage marketing, sales and support through WhatsApp. The site pairs illustrated scenes of Mumbai with example conversations, industry pages and an interactive pricing estimate.

![Equator AI homepage over a pixel-art view of Mumbai at night](docs/screenshots/mumbai-at-night.png)

## Explore the product story

Start with a business category, then open pricing and change the expected usage. The [estimator](components/pricing/UsageEstimator.tsx) translates activity into an estimate using the figures in [pricing.ts](content/pricing.ts). This keeps the assumptions visible when a tier changes.

The message threads are examples. Their mix of English and Hinglish illustrates the intended product experience. The waitlist and contact links have separate configuration.

![Pricing tiers in the light theme with the featured plan highlighted](docs/screenshots/plans.png)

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
