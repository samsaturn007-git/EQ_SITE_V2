"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * ScrollProgress — a hairline sunset rail (gold → coral → wordmark magenta)
 * along the very top of the viewport that fills as the reader moves down
 * the page. Sits above the nav pill but below modals and the custom cursor.
 */
export default function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden
      style={{
        scaleX,
        backgroundImage: "linear-gradient(90deg, #f5b942, #e05033 55%, #e32299)",
      }}
      className="eq-progress fixed inset-x-0 top-0 z-[70] h-[2px] origin-left"
    />
  );
}
