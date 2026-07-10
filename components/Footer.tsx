import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon } from "@hugeicons/core-free-icons";
import { SITE, NAV_LINKS, FOOTER } from "@/content/site";
import { EqMark } from "@/components/ui/Logo";
import { FooterWordmark, FooterStatus } from "@/components/footer/FooterWordmark";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-night-line bg-night text-night-ink">
      {/* faint streetlight pool along the top edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(227,34,153,0.07),transparent)]" />
      <div className="container-px relative mx-auto max-w-[1120px]">
        {/* top: wordmark + description + links */}
        <div className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr] md:py-16">
          <div>
            <EqMark dark className="h-9" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-night-muted">
              {FOOTER.blurb}
            </p>
            <div className="mt-5 flex items-center gap-2 font-mono text-xs text-night-muted">
              <HugeiconsIcon
                icon={Location01Icon}
                size={13}
                strokeWidth={1.8}
                className="shrink-0 text-success"
                aria-hidden
              />
              {FOOTER.madeIn} · 19.07°N
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-night-muted">
              Site
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-night-ink/85">
                    <span className="link-draw-gold">{l.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/waitlist" className="text-sm text-night-ink/85">
                  <span className="link-draw-gold">Waitlist</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-night-muted">
              Contact
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className="text-night-ink/85 transition-colors hover:text-white"
                >
                  {SITE.contactEmail}
                </a>
              </li>
              {FOOTER.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-night-ink/60 transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* status bar: coordinates / live IST clock / day-part */}
        <div className="flex flex-col gap-2 border-t border-night-line py-4 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-night-muted sm:flex-row sm:justify-between">
          <span>BOM · 19.0760°N 72.8777°E</span>
          <FooterStatus />
        </div>

        {/* bottom bar */}
        <div className="flex flex-col gap-3 border-t border-night-line py-6 text-sm text-night-muted md:flex-row md:items-center md:justify-between">
          <span>{FOOTER.copyright}</span>
          <span className="font-mono text-xs">{FOOTER.footnote}</span>
        </div>
      </div>

      {/* giant outline wordmark, sinking below the fold of the page */}
      <FooterWordmark />
    </footer>
  );
}
