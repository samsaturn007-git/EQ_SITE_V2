"use client";

import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { RailTrack } from "@/components/ui/atoms";

/**
 * NightTicker — a full-bleed midnight interlude strip for subpages: one
 * marquee line of giant outline pixel type, every third phrase filled in
 * gold. Gives every route the home page's paper/midnight pulse.
 * Decorative (aria-hidden) with an sr-only list + WCAG pause control,
 * mirroring the MumbaiStory marquee.
 */
export default function NightTicker({
  phrases,
  label = "Non-stop",
}: {
  phrases: readonly string[];
  label?: string;
}) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <section
      data-cursor="night"
      className="grain-night relative overflow-hidden border-y border-night-line bg-night pb-16 pt-12 md:pb-20 md:pt-14"
    >
      <div className="bg-dots-night pointer-events-none absolute inset-0 opacity-40" />
      {/* LED scanlines — the band reads as a giant platform indicator */}
      <div className="led-scanlines pointer-events-none absolute inset-0 z-[1]" />
      {/* the night local, crossing beneath the board */}
      <RailTrack tone="night" delay={7} className="absolute inset-x-0 bottom-2" />
      <ul className="sr-only">
        {phrases.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <div
        aria-hidden
        data-cursor-label={label}
        className="mask-fade-x relative overflow-hidden"
      >
        <div
          className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {[...phrases, ...phrases].map((p, i) => (
            <span key={i} className="flex items-center gap-10">
              <span
                className={
                  i % 3 === 2
                    ? "display text-gold-grad glow-gold text-[clamp(2rem,5.5vw,3.6rem)] leading-none"
                    : "display text-outline-night text-[clamp(2rem,5.5vw,3.6rem)] leading-none"
                }
              >
                {p}
              </span>
              <span className="size-1.5 rotate-45 bg-gold/70" />
            </span>
          ))}
        </div>
      </div>
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          aria-label={paused ? "Play the ticker" : "Pause the ticker"}
          className="absolute right-3 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-night-line bg-night-2/90 text-night-muted transition-colors hover:border-gold hover:text-gold"
        >
          {paused ? (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden>
              <path d="M2 1l7 4-7 4V1z" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden>
              <rect x="1.5" y="1" width="2.4" height="8" rx="0.6" />
              <rect x="6.1" y="1" width="2.4" height="8" rx="0.6" />
            </svg>
          )}
        </button>
      )}
    </section>
  );
}
