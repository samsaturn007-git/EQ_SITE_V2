"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, MotionValue } from "framer-motion";
import { StationHead, Container, Sticker } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { cityStatus, istHour } from "@/components/fx/LiveClock";
import { CityClock24 } from "@/components/fx/CityClock24";
import { MUMBAI } from "@/content/home";

/**
 * Section B — the Mumbai story, staged as the page's manifesto chapter.
 * A scroll-driven statement inks in word by word beside a sticky mono
 * rail, then the city's whole day drawn as a live 24-hour strip (the
 * facts pinned at their real times, a marker at Mumbai's actual now),
 * and a sticker-chip marquee of who this is for.
 */

function Word({
  word,
  progress,
  range,
  gold,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  gold: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={gold ? "word-fashion text-accent" : undefined}
    >
      {word}{" "}
    </motion.span>
  );
}

/**
 * Day-part status line. Computed only after mount (same guard as
 * ISTClock) so server and client can't disagree across a boundary hour.
 */
function CityStatus({ className }: { className?: string }) {
  const [status, setStatus] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setStatus(cityStatus(istHour()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className} suppressHydrationWarning>
      {status ?? "—"}
    </span>
  );
}

export default function MumbaiStory() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [tickerPaused, setTickerPaused] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.82", "end 0.45"],
  });

  const words = MUMBAI.statement.split(" ");
  // mark the run of highlighted words ("never stops to rest.")
  const hl = MUMBAI.highlight as readonly string[];
  const hlStart = words.findIndex(
    (w, i) => hl.every((h, j) => words[i + j] === h)
  );

  // split the flagship headline so the last word can go didone,
  // exactly like HomeHero does with "Mumbai" — full string stays intact
  const h2Lead = MUMBAI.h2.replace(/\s*serves\.\s*$/, "");

  return (
    <section className="relative overflow-hidden bg-paper py-20 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-dots opacity-40 mask-fade-b" />
      <Container className="relative">
        <Reveal>
          <StationHead
            label="Why Mumbai"
            glyph="train"
            deva="मुंबई"
            meta="CHURCHGATE — VIRAR"
          />
        </Reveal>

        <div className="relative mt-10">
          <Reveal delay={0.08}>
            <h2 className="display relative z-10 text-[clamp(2.6rem,7vw,5rem)] leading-[0.95]">
              {h2Lead} <span className="word-fashion text-sunset-grad">serves.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 lg:grid lg:grid-cols-[72px_1fr] lg:gap-10">
          {/* sticky mono rail — editorial margin note, lg and up only */}
          <div
            aria-hidden
            className="hidden h-fit flex-col items-center gap-3 self-start lg:sticky lg:top-32 lg:flex"
          >
            <span className="min-h-20 w-px flex-1 bg-line" />
            <span className="label-vertical text-faint">
              Manifesto — 18.94°N 72.82°E
            </span>
          </div>

          <div ref={ref} className="relative max-w-5xl">
            <p className="display text-pretty text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.14] text-ink">
              {reduced
                ? words.map((w, i) => (
                    <span
                      key={i}
                      className={
                        hlStart >= 0 && i >= hlStart && i < hlStart + hl.length
                          ? "word-fashion text-accent"
                          : undefined
                      }
                    >
                      {w}{" "}
                    </span>
                  ))
                : words.map((w, i) => (
                    <Word
                      key={i}
                      word={w}
                      progress={scrollYProgress}
                      range={[i / words.length, Math.min((i + 6) / words.length, 1)]}
                      gold={hlStart >= 0 && i >= hlStart && i < hlStart + hl.length}
                    />
                  ))}
            </p>
          </div>
        </div>

        {/* the city's clock — the whole day as one live 24-hour line */}
        <div className="mt-16">
          <Reveal>
            <CityClock24
              facts={MUMBAI.facts}
              title={MUMBAI.clockTitle}
              nowLabel={MUMBAI.nowLabel}
            />
          </Reveal>
        </div>
      </Container>

      {/* who it's for — marquee of sticker chips, GIC's agent-list move */}
      <div
        data-cursor-label="Non-stop"
        className="relative mt-16 border-y border-line bg-paper-2 py-4"
      >
        {/* the readable version: a plain list for screen readers */}
        <ul className="sr-only">
          {MUMBAI.ticker.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {/* the visual version: decorative, doubled for the seamless loop */}
        <div aria-hidden className="mask-fade-x overflow-hidden">
          <div
            className="flex w-max animate-marquee items-center gap-6 whitespace-nowrap py-2"
            style={tickerPaused ? { animationPlayState: "paused" } : undefined}
          >
            {[...MUMBAI.ticker, ...MUMBAI.ticker].map((t, i) => (
              <Sticker
                key={i}
                rotate={(i % 5) - 2}
                className={
                  // deterministic tone scatter; 4th-chip rule wins overlaps
                  i % 4 === 3
                    ? "!bg-saffron-soft"
                    : i % 3 === 2
                      ? "!bg-accent-soft"
                      : undefined
                }
              >
                <span className="display text-[1.2rem] leading-none">{t}</span>
              </Sticker>
            ))}
          </div>
        </div>
        {/* pause control — WCAG 2.2.2: moving content needs a non-hover stop */}
        {!reduced && (
          <button
            type="button"
            onClick={() => setTickerPaused((v) => !v)}
            aria-pressed={tickerPaused}
            aria-label={tickerPaused ? "Play the ticker" : "Pause the ticker"}
            className="absolute right-3 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-card/90 text-muted transition-colors hover:border-ink hover:text-ink"
          >
            {tickerPaused ? (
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
      </div>
      <Container>
        <p className="fig-caption mt-5 text-center">
          {MUMBAI.tickerCaption}
          <span aria-hidden className="mx-2 text-faint">
            ·
          </span>
          <CityStatus className="whitespace-nowrap text-faint" />
        </p>
      </Container>
    </section>
  );
}
