"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";
import { ISTClock, istHour, cityStatus } from "@/components/fx/LiveClock";

const EASE = [0.16, 1, 0.3, 1] as const;
const LETTERS = ["E", "Q", "U", "A", "T", "O", "R"] as const;

/*
 * Per-letter hover: fast ignite (300ms) to amber stroke + lift, slow
 * 1.2s cool-down on leave. Tailwind 4 translate utilities use the CSS
 * `translate` property, so the hover lift never fights framer-motion's
 * inline `transform` from the entrance stagger — transition-property
 * deliberately excludes `transform` for the same reason.
 */
const LETTER_CLASS = [
  "display text-outline-night inline-block text-[clamp(5rem,17vw,15rem)] leading-none",
  "[transition-property:-webkit-text-stroke-color,translate,color]",
  "duration-[1200ms] hover:duration-300 ease-[var(--ease-out-expo)]",
  "[-webkit-text-stroke-color:rgba(139,152,180,0.25)]",
  "hover:[-webkit-text-stroke-color:rgba(245,185,66,0.9)]",
  "hover:-translate-y-[0.05em]",
].join(" ");

/**
 * FooterWordmark — the site's closing signature. Giant outline EQUATOR
 * split into hoverable letters that ignite streetlight-amber, with a
 * once-only per-letter rise on scroll into view.
 */
export function FooterWordmark() {
  const reduced = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.045 } },
  };
  const letter: Variants = {
    hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: "0.12em" },
    show: {
      opacity: 1,
      y: 0,
      transition: reduced ? { duration: 0 } : { duration: 0.7, ease: EASE },
    },
  };

  return (
    <>
      <span className="sr-only">Equator</span>
      <motion.div
        aria-hidden
        data-cursor-label="BOMBAY, INDIA"
        className="relative -mb-[0.34em] select-none text-center"
        variants={container}
        initial={reduced ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {LETTERS.map((l, i) => (
          <motion.span key={i} variants={letter} className={LETTER_CLASS}>
            {l}
          </motion.span>
        ))}
      </motion.div>
    </>
  );
}

/**
 * FooterStatus — the clock + day-part cells of the footer status bar.
 * Client-only because both depend on wall-clock time; the day-part line
 * mounts as a stable placeholder and refreshes every minute.
 */
export function FooterStatus() {
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setStatus(cityStatus(istHour()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <ISTClock prefix="IST " className="text-gold" />
      <span suppressHydrationWarning>{status ?? "The city is —"}</span>
    </>
  );
}
