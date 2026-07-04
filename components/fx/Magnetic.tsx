"use client";

import { ReactNode, useEffect, useRef } from "react";

/**
 * Magnetic — the wrapped element leans toward the pointer while hovered and
 * springs back on leave. Fine pointers only; no-op under reduced motion.
 * Keep strength subtle (0.15–0.3): the effect should be felt, not seen.
 *
 * will-change is only set while hovered (a permanent hint would hold every
 * CTA in its own GPU layer for the page's lifetime), and the center is
 * measured once per hover — reading the rect on every move would both force
 * layout and chase the element's own translation.
 */
export default function Magnetic({
  children,
  strength = 0.22,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let cx = 0;
    let cy = 0;
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      cx = r.left + r.width / 2;
      cy = r.top + r.height / 2;
      el.style.willChange = "transform";
      el.style.transition = "transform 0.2s ease-out";
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.transform = `translate(${(e.clientX - cx) * strength}px, ${(e.clientY - cy) * strength}px)`;
    };
    const onLeave = () => {
      el.style.transition = "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = "translate(0px, 0px)";
      el.style.willChange = "";
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={className} style={{ display: "inline-block" }}>
      {children}
    </div>
  );
}
