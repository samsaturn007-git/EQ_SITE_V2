# Deploying to Hostinger

The site builds to a **static export** (`output: "export"` in
[next.config.mjs](next.config.mjs)) — plain HTML/CSS/JS in `out/` — so it runs
on any Hostinger web-hosting plan (Single/Premium/Business, hPanel). No Node
server is needed in production; the waitlist form writes directly to Supabase
from the browser with an insert-only publishable key (see
[lib/waitlist.ts](lib/waitlist.ts)).

## Build & package

```bash
npm run package:hostinger
```

This runs `next build` (output lands in `out/`, including the `.htaccess`
from `public/`) and zips it into `equator-hostinger.zip`.

If your live domain differs from `https://equatorai.in`, set it before
building so the sitemap/OG URLs are right:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com npm run package:hostinger
```

## Upload (hPanel File Manager)

1. hPanel → **Websites → Manage → File Manager**, open `public_html/`.
2. Delete Hostinger's placeholder `default.php` / `index.html` if present.
3. Upload `equator-hostinger.zip` into `public_html/` and **Extract** it
   there (right-click → Extract). The files — `index.html`, `_next/`,
   `.htaccess`, page folders — must sit directly in `public_html/`, not in a
   subfolder.
4. Delete the zip after extracting.

Alternatively upload the *contents* of `out/` via FTP (hPanel → Files → FTP
Accounts) — include the hidden `.htaccess`.

Re-deploys are the same: build, upload, overwrite. HTML is served with
`no-cache` and all hashed assets are immutable, so visitors pick up new
deploys immediately.

## After the first deploy

- **SSL**: hPanel → Security → SSL → install the free certificate, then keep
  “Force HTTPS” on (the `.htaccess` also redirects to HTTPS).
- **Check**: `/`, `/waitlist/`, a made-up URL (should show the styled 404),
  and a waitlist submission.

## What changed vs. serverful hosting

- The `/api/waitlist` route was removed (static hosts can't run it). Its
  validation, honeypot, and duplicate handling moved client-side into
  `lib/waitlist.ts`; the durable store is still Supabase
  (`waitlist_signups`, project `eynnslwqicgizolhjmms`), and dedupe is still
  the DB unique constraint.
- **Email notifications** (Resend) required a server secret and are off. To
  get notified of signups, add a Supabase **Database Webhook** or Edge
  Function on inserts into `waitlist_signups`, or just watch the table in
  the Supabase dashboard.
- **Vercel Analytics** was replaced with a no-op-by-default `track()`
  ([lib/track.ts](lib/track.ts)). Add a Plausible or GA4 `<script>` tag in
  [app/layout.tsx](app/layout.tsx) and existing events (`cta_waitlist`,
  `waitlist_submitted`, …) start flowing automatically.
