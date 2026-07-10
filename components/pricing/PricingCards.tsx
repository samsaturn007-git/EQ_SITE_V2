import { CSSProperties } from "react";
import clsx from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { WaitlistButton, ContactButton } from "@/components/ui/Button";
import { TIERS, type Tier } from "@/content/pricing";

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

function IncludeCheck({ night }: { night: boolean }) {
  return (
    <HugeiconsIcon
      icon={Tick02Icon}
      size={13}
      strokeWidth={2}
      aria-hidden
      className={clsx("mt-[0.28em] shrink-0", night ? "text-gold" : "text-accent")}
    />
  );
}

/**
 * One fare ticket per tier. The popular fare (Vertex) is printed on the
 * night register — same hardware, different ink — with a gold stamp.
 */
function TierCard({ tier, index }: { tier: Tier; index: number }) {
  const night = !!tier.highlight;
  const { amount, suffix } = splitPrice(tier.price, tier.priceNote);

  return (
    <div
      className={clsx(
        "card-brutal card-sheen relative flex h-full flex-col overflow-hidden",
        night ? "card-night" : "card"
      )}
    >
      {/* punched left edge — every tier is a fare ticket */}
      <span aria-hidden className="perf-y left-0 hidden bg-paper md:block" />
      {/* the popular fare gets the sunset livery stripe */}
      {night && <span aria-hidden className="bg-sunset absolute inset-x-0 top-0 h-[3px]" />}

      {/* ticket header — the line on the map this fare rides */}
      <div
        className={clsx(
          "flex items-center justify-between gap-3 border-b border-dashed px-5 pb-2.5 pt-4 md:pl-7",
          night ? "border-night-line" : "border-line"
        )}
      >
        <span
          className={clsx(
            "font-mono text-[0.58rem] uppercase tracking-[0.18em]",
            night ? "text-night-muted" : "text-faint"
          )}
        >
          {tier.code}
        </span>
        <span
          className={clsx(
            "font-mono text-[0.58rem] uppercase tracking-[0.14em]",
            night ? "text-gold" : "text-accent"
          )}
        >
          0{index + 1}
        </span>
      </div>

      {tier.badge && (
        <span
          className="stamp stamp-gold absolute right-4 top-[3.3rem] z-10"
          style={{ "--stamp-r": "8deg" } as CSSProperties}
        >
          Early
          <br />
          {tier.badge}
        </span>
      )}

      <div className="flex flex-1 flex-col p-5 md:pl-7">
        {/* the stamp sits top-right on the popular fare — keep clear of it */}
        <h3
          className={clsx(
            "display text-[1.65rem]",
            night ? "text-night-ink" : "text-ink",
            tier.badge && "pr-24"
          )}
        >
          {tier.name}
        </h3>
        <p
          className={clsx(
            "mt-1 text-sm",
            night ? "text-night-muted" : "text-muted",
            tier.badge && "pr-24"
          )}
        >
          {tier.audience}
        </p>

        <p
          className={clsx(
            "display mt-6 text-[clamp(2.3rem,2.8vw,2.8rem)] leading-none tabular-nums",
            night ? "text-gold" : "text-ink"
          )}
        >
          {amount}
          {suffix && (
            <sup
              className={clsx(
                "ml-1 align-super font-mono text-[0.6rem] uppercase tracking-wider",
                night ? "text-night-muted" : "text-muted"
              )}
            >
              {suffix}
            </sup>
          )}
        </p>

        <ul className={clsx("mt-6 space-y-2 border-t pt-5", night ? "border-night-line" : "border-line")}>
          {tier.includes.map((inc) => (
            <li
              key={inc}
              className={clsx(
                "flex gap-2 text-sm leading-relaxed",
                night ? "text-night-muted" : "text-ink-soft"
              )}
            >
              <IncludeCheck night={night} />
              {inc}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          {tier.ctaLabel ? (
            <ContactButton
              source={`pricing-${tier.name.toLowerCase()}`}
              label={tier.ctaLabel}
              variant="ghost"
              className="w-full justify-center"
            />
          ) : (
            <WaitlistButton
              source={`pricing-${tier.name.toLowerCase()}`}
              variant={night ? "cream" : "ghost"}
              className="w-full justify-center"
            />
          )}
        </div>
      </div>

      {/* ticket stub */}
      <div
        className={clsx(
          "flex items-center justify-between gap-4 border-t border-dashed px-5 py-3 md:pl-7",
          night ? "border-night-line" : "border-line"
        )}
      >
        <span
          aria-hidden
          className={clsx("barcode h-4 w-16", night ? "text-night-line" : "text-line-strong")}
        />
        <span
          className={clsx(
            "font-mono text-[0.55rem] uppercase tracking-[0.18em]",
            night ? "text-night-muted" : "text-faint"
          )}
        >
          {tier.tagline}
        </span>
      </div>
    </div>
  );
}

export default function PricingCards() {
  return (
    <Container size="wide">
      <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
        {TIERS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06} className="h-full">
            <TierCard tier={t} index={i} />
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-center font-mono text-xs text-muted">
        Launch pricing — locked for a year for design partners.
      </p>
    </Container>
  );
}
