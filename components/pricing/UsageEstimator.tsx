"use client";

import { useState } from "react";
import clsx from "clsx";
import { Container, Heading, FigCaption } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { TIERS, ESTIMATOR } from "@/content/pricing";

/* ------------------------------------------------------------------
   ESTIMATOR CONSTANTS — edit these in one place (PRD acceptance
   criterion). All figures in ₹/month. Pure client-side arithmetic.
   ------------------------------------------------------------------ */
/** Baseline monthly usage a "Steady" business consumes, per plan. */
const BASE_USAGE: Record<string, number> = {
  Tropic: 1600,
  Vertex: 4200,
  Meridian: 7500,
};
/** Multiplier per busy-ness level: Quiet / Steady / Busy / Peak season. */
const LEVEL_MULTIPLIER = [0.55, 1, 1.7, 2.6];
/** How estimated usage splits into breakdown lines (must sum to 1). */
const BREAKDOWN = [
  { label: "Agent actions", share: 0.2 },
  { label: "Messages", share: 0.3 },
  { label: "Model time", share: 0.5 },
];
/* ------------------------------------------------------------------ */

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function UsageEstimator() {
  const plans = TIERS.filter((t) => t.fee !== null);
  const [planIdx, setPlanIdx] = useState(1); // Vertex by default
  const [level, setLevel] = useState(1); // Steady

  const plan = plans[planIdx];
  const fee = plan.fee ?? 0;
  const estimatedUsage = BASE_USAGE[plan.name] * LEVEL_MULTIPLIER[level];
  const billableUsage = Math.max(0, estimatedUsage - plan.includedUsage);
  const total = fee + billableUsage;

  return (
    <section className="bg-paper-2 py-16 md:py-24">
      <Container>
        <Heading eyebrow="Estimator" title={ESTIMATOR.h2} align="center" />
        <Reveal>
          <div className="card card-brutal relative mx-auto mt-12 max-w-2xl overflow-hidden p-6 md:p-9">
            {/* punched left edge — the estimate is a fare ticket */}
            <span aria-hidden className="perf-y left-0 hidden bg-paper-2 md:block" />
            {/* ticket header */}
            <div className="mb-7 flex items-center justify-between gap-3 border-b border-dashed border-line-strong pb-4">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                Fare estimator — monthly
              </span>
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                EST-01
              </span>
            </div>
            {/* plan toggle */}
            <div className="flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Plan">
              {plans.map((p, i) => (
                <button
                  key={p.name}
                  role="radio"
                  aria-checked={i === planIdx}
                  onClick={() => setPlanIdx(i)}
                  className={clsx(
                    "rounded-[3px] border px-4 py-2 font-mono text-[0.7rem] uppercase tracking-wider transition-colors",
                    i === planIdx
                      ? "border-ink bg-ink text-paper"
                      : "border-line text-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {p.name}
                </button>
              ))}
            </div>

            {/* busy-ness slider */}
            <div className="mt-9">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="busy"
                  className="font-mono text-[0.7rem] uppercase tracking-wider text-ink-soft"
                >
                  {ESTIMATOR.sliderLabel}
                </label>
                <span className="font-mono text-xs uppercase tracking-wider text-accent-deep">
                  {ESTIMATOR.levels[level]}
                </span>
              </div>
              <input
                id="busy"
                type="range"
                min={0}
                max={ESTIMATOR.levels.length - 1}
                step={1}
                value={level}
                onChange={(e) => setLevel(Number(e.target.value))}
                className="fare-slider mt-4"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[0.62rem] uppercase tracking-wider text-faint">
                {ESTIMATOR.levels.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
            </div>

            {/* result — reads as a ledger: body labels, mono figures, double-ruled total */}
            <div className="mt-9 space-y-2.5 border-t border-line pt-6 text-sm">
              <div className="flex justify-between text-ink-soft">
                <span>Platform fee ({plan.name})</span>
                <span className="font-mono tabular-nums">{inr(fee)}</span>
              </div>
              <div className="flex justify-between text-ink-soft">
                <span>Estimated usage</span>
                <span className="font-mono tabular-nums">{inr(estimatedUsage)}</span>
              </div>
              {BREAKDOWN.map((b) => (
                <div key={b.label} className="flex justify-between pl-4 text-muted">
                  <span>· {b.label}</span>
                  <span className="font-mono tabular-nums">{inr(estimatedUsage * b.share)}</span>
                </div>
              ))}
              <div className="flex justify-between text-muted">
                <span>Included allowance</span>
                <span className="font-mono tabular-nums">
                  − {inr(Math.min(plan.includedUsage, estimatedUsage))}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t-[3px] border-double border-line-strong pt-4 text-base font-semibold text-ink">
                <span>Estimated total / month</span>
                <span className="display text-2xl tabular-nums">{inr(total)}</span>
              </div>
            </div>
            {/* ticket stub */}
            <div className="mt-7 flex items-center justify-between gap-4 border-t border-dashed border-line-strong pt-4">
              <span aria-hidden className="barcode h-5 w-24 text-line-strong" />
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-faint">
                Not a quote — arithmetic you can check
              </span>
            </div>
          </div>
        </Reveal>
        <FigCaption className="mx-auto mt-6 max-w-xl">{ESTIMATOR.footnote}</FigCaption>
      </Container>
    </section>
  );
}
