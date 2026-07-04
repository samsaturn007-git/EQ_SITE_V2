import { CSSProperties } from "react";
import clsx from "clsx";
import { Container } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { WaitlistButton, WhatsAppButton } from "@/components/ui/Button";
import { TIERS } from "@/content/pricing";

/**
 * Splits "₹5,000/mo" (+ optional "+ usage" note) into the big ledger
 * figure and a small mono superscript — same characters, two spans.
 */
function splitPrice(price: string, note?: string) {
  const slash = price.indexOf("/");
  const amount = slash === -1 ? price : price.slice(0, slash);
  const per = slash === -1 ? "" : price.slice(slash);
  return { amount, suffix: [per, note].filter(Boolean).join(" ") };
}

/* Row hover flips the ledger line to midnight; buttons need utility
   overrides (utilities layer beats the .btn-* components layer). */
const GHOST_ON_NIGHT =
  "group-hover:border-night-line group-hover:text-night-ink group-hover:hover:bg-night-2";
const PRIMARY_ON_NIGHT = "group-hover:bg-night-ink group-hover:text-night";

function IncludeCheck() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className="mt-[0.28em] shrink-0 text-accent transition-colors duration-500 group-hover:text-gold"
    >
      <path
        d="M3 8.5 6.5 12 13 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PricingCards() {
  return (
    <Container size="wide">
      <div>
        {TIERS.map((t, i) => {
          const { amount, suffix } = splitPrice(t.price, t.priceNote);
          return (
            <Reveal key={t.name} delay={i * 0.06}>
              <div
                data-cursor="night"
                className={clsx(
                  "group relative grid grid-cols-1 items-baseline gap-4 border-t border-line-strong py-8 transition-colors duration-500 hover:bg-night md:grid-cols-[1fr_auto] md:py-10",
                  i === TIERS.length - 1 && "border-b",
                  // the fare class most people buy — a faint amber wash and a
                  // saffron top rule mark it before the stamp is even read
                  t.highlight &&
                    "border-t-2 border-t-saffron/70 bg-saffron-soft/35 px-4 -mx-4 sm:px-6 sm:-mx-6"
                )}
              >
                {t.badge && (
                  <span
                    className="stamp absolute -top-3 right-4 z-10 group-hover:mix-blend-normal md:right-[22%]"
                    style={{ "--stamp-r": "-8deg" } as CSSProperties}
                  >
                    Early
                    <br />
                    {t.badge}
                  </span>
                )}

                {/* tier name + audience + includes as one mono run */}
                <div className="flex min-w-0 gap-5 md:gap-7">
                  {/* fare-class numeral — outline on paper, gold outline on the night flip */}
                  <span aria-hidden className="display relative hidden select-none text-[3.4rem] leading-[0.85] sm:block">
                    <span className="text-outline-paper transition-opacity duration-500 group-hover:opacity-0">
                      0{i + 1}
                    </span>
                    <span className="text-outline-gold absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      0{i + 1}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="display text-2xl text-ink transition-colors duration-500 group-hover:text-night-ink">
                      {t.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted transition-colors duration-500 group-hover:text-night-muted">
                      {t.audience}
                    </p>
                    <ul className="mt-4 grid max-w-lg gap-x-6 gap-y-1.5 sm:grid-cols-2">
                      {t.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex gap-2 text-sm leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-night-muted"
                        >
                          <IncludeCheck />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* the figure */}
                <div className="md:text-right">
                  <p className="display text-[clamp(2.6rem,6vw,4.5rem)] leading-none tabular-nums text-ink transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:text-gold">
                    {amount}
                    {suffix && (
                      <sup className="ml-1 align-super font-mono text-[0.62rem] uppercase tracking-wider text-muted transition-colors duration-500 group-hover:text-night-muted">
                        {suffix}
                      </sup>
                    )}
                  </p>
                  <div className="mt-5 flex md:justify-end">
                    {t.ctaLabel ? (
                      <WhatsAppButton
                        source={`pricing-${t.name.toLowerCase()}`}
                        label={t.ctaLabel}
                        variant="ghost"
                        className={GHOST_ON_NIGHT}
                      />
                    ) : (
                      <WaitlistButton
                        source={`pricing-${t.name.toLowerCase()}`}
                        variant={t.highlight ? "primary" : "ghost"}
                        className={t.highlight ? PRIMARY_ON_NIGHT : GHOST_ON_NIGHT}
                      />
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-6 text-center font-mono text-xs text-muted">
        Launch pricing — locked for a year for design partners.
      </p>
    </Container>
  );
}
