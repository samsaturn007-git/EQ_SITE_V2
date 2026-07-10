"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { WaitlistButton, ContactButton } from "@/components/ui/Button";
import Magnetic from "@/components/fx/Magnetic";
import { ISTClock } from "@/components/fx/LiveClock";
import { HERO } from "@/content/home";

// Hero backdrops — swapped by the local time of day so the masthead always
// matches Mumbai's light. All four live in /assets and are bundled at build time.
import morningClean from "@/assets/morning-clean.webp";
import eveningClean from "@/assets/evening-clean.webp";
import nightClean from "@/assets/night-clean.webp";
import sunriseClean from "@/assets/sunrise-clean.webp";

const EASE = [0.16, 1, 0.3, 1] as const;

type DayPhase = "sunrise" | "morning" | "evening" | "night";

/** Backdrop for each phase, with an alt-text fragment describing the light. */
const HERO_BG: Record<DayPhase, { src: string; when: string }> = {
  sunrise: { src: sunriseClean.src, when: "before dawn" },
  morning: { src: morningClean.src, when: "in the morning" },
  evening: { src: eveningClean.src, when: "at dusk" },
  night: { src: nightClean.src, when: "at night" },
};

/**
 * Pick the backdrop from the local hour (0–23):
 *   00:00–05:59  after midnight, before sunrise → sunrise
 *   06:00–11:59  morning                        → morning
 *   12:00–17:59  afternoon into evening         → evening
 *   18:00–23:59  night                          → night
 */
function phaseForHour(hour: number): DayPhase {
  if (hour < 6) return "sunrise";
  if (hour < 12) return "morning";
  if (hour < 18) return "evening";
  return "night";
}

/**
 * Section A — the hero. A full-bleed photographic view of Marine Drive
 * (the Queen's Necklace) whose backdrop follows the viewer's local time of
 * day — sunrise before dawn, then morning, dusk, and night — crossfading
 * between them. The masthead is set like a fashion cover: a hairline-flanked
 * kicker and a high-contrast Bodoni headline. The image parallaxes slower
 * than the page and the copy lifts away on scroll.
 */
export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, reduced ? 1.04 : 1.14]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-40%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Time-of-day backdrop. Starts null so the server and first client render
  // agree (no hydration mismatch), then resolves to the viewer's local time on
  // mount and re-checks every minute so it flips across boundaries if left open.
  const [phase, setPhase] = useState<DayPhase | null>(null);
  useEffect(() => {
    const sync = () => setPhase(phaseForHour(new Date().getHours()));
    sync();
    const id = setInterval(sync, 60_000);
    return () => clearInterval(id);
  }, []);
  const bg = phase ? HERO_BG[phase] : null;

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-night"
    >
      {/* photographic backdrop — crossfades as the local time of day changes */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <AnimatePresence>
          {bg && (
            <motion.img
              key={bg.src}
              src={bg.src}
              alt={`Marine Drive, Mumbai — the Queen's Necklace ${bg.when}`}
              className="img-warm absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: "center 40%" }}
              fetchPriority="high"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 1.1, ease: "easeInOut" }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* legibility scrims: soft pool behind the type, plus top/bottom fades */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_44%,rgba(4,6,14,0.5),transparent_74%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-night/85 to-transparent" />

      {/* editorial masthead */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="flex items-center gap-3.5"
        >
          <span className="h-px w-8 bg-white/45 md:w-12" />
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.34em] text-white/80 md:text-[0.66rem]">
            {HERO.eyebrow}
          </p>
          <span className="h-px w-8 bg-white/45 md:w-12" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
          className="display-fashion mx-auto mt-7 max-w-[22ch] text-balance text-[clamp(2.5rem,5.6vw,4.8rem)] !text-white [text-shadow:0_2px_44px_rgba(4,6,14,0.7)]"
        >
          {HERO.h1}{" "}
          <span className="italic !text-[#ff4db3] [text-shadow:0_1px_2px_rgba(4,6,14,0.55),0_2px_14px_rgba(4,6,14,0.65),0_2px_44px_rgba(4,6,14,0.7)]">
            {HERO.h1Accent}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.55 }}
          className="body-tight mx-auto mt-6 max-w-[46ch] text-pretty text-white/90 [text-shadow:0_1px_18px_rgba(4,6,14,0.85)]"
        >
          {HERO.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Magnetic>
            <ContactButton source="hero" variant="cream" size="lg" />
          </Magnetic>
          <Magnetic>
            <WaitlistButton source="hero" variant="glass" size="lg" />
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* bottom rail — manifesto left, live scene caption right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.0 }}
        className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-5 pb-6 md:px-10 md:pb-8"
      >
        <p className="body-tight max-w-[26ch] text-left text-white/80">
          {HERO.manifesto}
        </p>
        {/* live scene caption — the scene is timestamped in real IST */}
        <p className="hidden max-w-[34ch] text-right font-mono text-[0.66rem] leading-relaxed tracking-[0.06em] text-white/55 sm:block">
          Marine Drive, <ISTClock seconds={false} className="text-white/75" /> IST.
          The lights come on; the city keeps working.
        </p>
      </motion.div>
    </section>
  );
}
