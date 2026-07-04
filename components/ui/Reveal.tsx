"use client";

import { motion, useInView, Variants } from "framer-motion";
import { ReactNode, useRef } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Reveal — fades + rises its children into view once.
 * Transform + opacity ONLY (both composited): animating filter/blur here
 * caused visible scroll jank on long pages, so it's deliberately absent.
 * Props: delay (s), y (px offset), once.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ willChange: "transform, opacity" }}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.55, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * RevealText — staggers each word upward. Good for big display headlines.
 * Pass plain text via `text`. Use `highlight` to color matching words.
 */
export function RevealText({
  text,
  className,
  highlight = [],
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  highlight?: string[];
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const words = text.split(" ");
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const child: Variants = {
    hidden: { opacity: 0, y: "0.5em" },
    show: {
      opacity: 1,
      y: "0em",
      transition: { duration: 0.7, ease: EASE },
    },
  };
  const norm = (w: string) => w.replace(/[^\w]/g, "").toLowerCase();
  const hl = new Set(highlight.map((h) => h.toLowerCase()));
  return (
    <motion.span
      ref={ref}
      className={className}
      variants={container}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      style={{ display: "inline" }}
    >
      {words.map((w, i) => (
        <span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", paddingBottom: "0.05em" }}
        >
          <motion.span
            variants={child}
            style={{
              display: "inline-block",
              willChange: "transform",
              paddingRight: "0.08em",
            }}
            className={hl.has(norm(w)) ? "text-accent" : undefined}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
