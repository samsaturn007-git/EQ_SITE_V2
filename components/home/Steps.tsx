"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  HierarchyIcon,
  UserGroupIcon,
  BubbleChatDoneIcon,
  RepeatIcon,
} from "@hugeicons/core-free-icons";
import { Container, Section, Heading, StationHead } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { BeamGlow, BeamPath, Pulse } from "@/components/fx/beams";
import { HOW_IT_WORKS } from "@/content/home";

/**
 * Section F — how it works, as four stops on one line.
 * No card boxes: each step is an open column with a station dot
 * sitting on a shared wire (desktop) or a vertical line (mobile),
 * a ghost numeral that inks in on hover, a grounded mono meta
 * ("Day one", "One tap"…), a stroke icon, and the copy.
 */

/* ---- stroke-drawn step icons ---- */

const STEP_ICONS = [
  HierarchyIcon, // 1 Connect — nodes joining a hub
  UserGroupIcon, // 2 Agents at work
  BubbleChatDoneIcon, // 3 Approve — chat bubble with a check
  RepeatIcon, // 4 Learning loop
];

function DrawnIcon({ index, delay = 0 }: { index: number; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      className="inline-block"
      initial={reduced ? undefined : { opacity: 0, y: 6 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      <HugeiconsIcon
        icon={STEP_ICONS[index]}
        size={40}
        strokeWidth={1.5}
        style={{ color: "var(--color-accent)" }}
        aria-hidden
      />
    </motion.span>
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

/* ---- section ---- */

export default function Steps() {
  return (
    <Section tone="paper-2" className="overflow-hidden">
      {/* ledger rules — the account book, ruled and waiting */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-ledger opacity-45 mask-fade-t"
      />
      <Container className="relative">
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
      </Container>
    </Section>
  );
}
