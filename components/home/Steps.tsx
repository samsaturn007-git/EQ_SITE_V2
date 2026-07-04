"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Container,
  Section,
  Heading,
  FigCaption,
  StationHead,
} from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { BeamGlow, BeamPath, Pulse } from "@/components/fx/beams";
import { HOW_IT_WORKS } from "@/content/home";

/**
 * Section F — how it works, as four stops on one line.
 * No card boxes: each step is an open column with a station dot
 * sitting on a shared wire (desktop) or a vertical line (mobile),
 * a ghost numeral that inks in on hover, a grounded mono meta
 * ("Day one", "One tap"…), a self-drawing icon, and the copy.
 * The learning loop closes the section as an orbiting cycle.
 */

/* ---- stroke-drawn step icons ---- */

const ICON_PATHS: string[][] = [
  // 1 Connect — nodes joining a hub
  [
    "M24 18a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z",
    "M8 6.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z",
    "M40 6.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z",
    "M8 34.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z",
    "M40 34.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z",
    "M11 12.5 19.5 20 M36.9 12.6 28.5 20 M11 35.5 19.5 28 M37 35.4 28.5 28",
  ],
  // 2 Agents at work — overlapping panels
  [
    "M6 14h20a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V14Z",
    "M22 8h16a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4h-4",
    "M12 24h8 M26 14h8",
    "M16 40c4 3 12 3 16 0",
  ],
  // 3 Approve — chat bubble with a check
  [
    "M8 12a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H22l-9 8v-8h-1a6 6 0 0 1-6-6V12Z",
    "M17 19.5l5 5 9-10",
  ],
  // 4 Learning loop — circular arrows
  [
    "M38 24a14 14 0 1 1-4.1-9.9",
    "M38 8v8h-8",
    "M24 21a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z",
  ],
];

function DrawnIcon({ index, delay = 0 }: { index: number; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden>
      {ICON_PATHS[index].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? undefined : { pathLength: 0, opacity: 0 }}
          whileInView={reduced ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.9, delay: delay + i * 0.12, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/* ---- the line the stops sit on (desktop) ---- */

function PipelineWire() {
  return (
    <div className="pointer-events-none absolute inset-x-10 top-[7px] hidden lg:block" aria-hidden>
      <svg viewBox="0 0 1000 8" className="w-full" preserveAspectRatio="none">
        <defs>
          <BeamGlow id="pipe-glow" dev={1.6} />
        </defs>
        <BeamPath id="pipe" d="M 0 4 L 1000 4" tone="ink" opacity={0.3} dashed />
        <Pulse href="#pipe" dur={7} glow="pipe-glow" r={2.4} />
        <Pulse href="#pipe" dur={7} delay={3.5} glow="pipe-glow" r={1.8} />
      </svg>
    </div>
  );
}

/* ---- one stop ---- */

function Stop({ step, i }: { step: (typeof HOW_IT_WORKS.steps)[number]; i: number }) {
  const n = `0${i + 1}`;
  return (
    <div className="group relative pl-10 lg:pl-0 lg:pt-12">
      {/* station dot — on the vertical line (mobile) / the wire (desktop) */}
      <span
        aria-hidden
        className="absolute left-0 top-1 grid size-4 place-items-center rounded-full border-[2.5px] border-accent bg-paper-2 transition-colors duration-300 group-hover:bg-accent lg:left-1/2 lg:top-0 lg:-translate-x-1/2"
      >
        <span className="size-1 rounded-full bg-accent transition-colors duration-300 group-hover:bg-paper" />
      </span>
      {/* ghost numeral — inks in when the column is hovered */}
      <span
        aria-hidden
        className="display pointer-events-none absolute right-0 top-1 select-none text-[3.4rem] leading-none lg:top-12"
      >
        <span className="text-outline-paper transition-opacity duration-500 group-hover:opacity-0">
          {n}
        </span>
        <span className="absolute inset-0 text-accent/90 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          {n}
        </span>
      </span>

      <DrawnIcon index={i} delay={i * 0.15} />
      <p className="relative z-10 mt-4 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-saffron">
        Stop {n} · {step.meta}
      </p>
      <h3 className="display relative z-10 mt-2 text-[1.35rem] text-ink">{step.title}</h3>
      <p className="relative z-10 mt-2.5 max-w-[38ch] text-[0.92rem] leading-relaxed text-muted">
        {step.body}
      </p>
    </div>
  );
}

/* ---- the learning loop ---- */

const LOOP_LABELS = ["Act", "Measure", "Learn", "Repeat"];

function LearningLoop() {
  // closed circle centred at (110,110), r=78, for animateMotion to orbit
  const d = "M 110 32 A 78 78 0 1 1 109.9 32.001";
  return (
    <svg
      viewBox="0 0 220 220"
      className="w-full max-w-[220px]"
      role="img"
      aria-label="The learning loop: act, measure, learn, repeat"
    >
      <defs>
        <BeamGlow id="loop-glow" />
      </defs>
      <BeamPath id="loop" d={d} tone="ink" opacity={0.3} dashed />
      <Pulse href="#loop" dur={8} glow="loop-glow" r={2.6} />
      <Pulse href="#loop" dur={8} delay={4} tone="emerald" glow="loop-glow" r={2} />
      {LOOP_LABELS.map((l, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 2;
        const x = 110 + 78 * Math.cos(a);
        const y = 110 + 78 * Math.sin(a);
        return (
          <g key={l}>
            <rect x={x - 34} y={y - 13} width={68} height={26} rx={13} fill="#fff" stroke="#e1e4dd" />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              fill="#17181a"
              fontSize="11.5"
              fontWeight={500}
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {l}
            </text>
          </g>
        );
      })}
      <text x={110} y={106} textAnchor="middle" fill="#5d636b" fontSize="10" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}>
        EVERY ACTION
      </text>
      <text x={110} y={120} textAnchor="middle" fill="#5d636b" fontSize="10" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}>
        MEASURED
      </text>
    </svg>
  );
}

/* ---- section ---- */

export default function Steps() {
  const loopRef = useRef<HTMLDivElement>(null);
  const loopInView = useInView(loopRef, { once: true, margin: "-10% 0px" });

  return (
    <Section tone="paper-2">
      <Container>
        <StationHead label="How it works" glyph="loop" meta="FOUR STOPS" />
        <div className="relative mt-10">
          <Heading
            eyebrow="How it works"
            title={HOW_IT_WORKS.h2}
            align="center"
            className="relative z-10"
          />
        </div>
        <div className="relative mt-16">
          <PipelineWire />
          {/* mobile: one vertical line the stops hang off */}
          <span
            aria-hidden
            className="absolute bottom-4 left-[7px] top-1 w-px bg-line-strong lg:hidden"
          />
          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {HOW_IT_WORKS.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <Stop step={s} i={i} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* the learning loop, finally drawn */}
        <div ref={loopRef} className="mt-16 flex flex-col items-center gap-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={loopInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <LearningLoop />
          </motion.div>
          <FigCaption>{HOW_IT_WORKS.figCaption}</FigCaption>
        </div>
      </Container>
    </Section>
  );
}
