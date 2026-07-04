"use client";

import { useEffect, useRef, useState } from "react";

/**
 * CustomCursor — a two-part cursor (instant dot + lerp-trailing ring) that
 * adapts to what it's over:
 *
 *  - paper sections  → ink dot, hairline ring
 *  - night sections  → gold dot, amber-glow ring (auto-detected via .bg-night
 *    or an explicit data-cursor="night") + a streetlight torch bloom that
 *    trails the pointer and lights the section under it
 *  - links/buttons   → ring opens up, dot shrinks
 *  - [data-cursor-label="…"] zones → ring becomes a mono caption pill
 *  - [data-cursor="scan"] zones → crosshair viewfinder with a live
 *    coordinate readout (product mocks, diagrams)
 *  - text fields     → custom cursor fades out, native caret returns
 *
 * Renders nothing on coarse pointers or when the user prefers reduced
 * motion; the native cursor is only hidden while this is active.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const torchRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const wrap = wrapRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const torch = torchRef.current;
    const label = labelRef.current;
    if (!wrap || !dot || !ring || !torch || !label) return;

    document.documentElement.classList.add("eq-cursor-on");

    // Dot tracks the pointer exactly; the ring eases toward it; the torch
    // drifts behind both like a heavy lamp.
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let tx = x;
    let ty = y;
    let seen = false;
    let raf = 0;

    // Outer nodes are zero-size anchors; the inner visuals self-center.
    const place = (el: HTMLElement, px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };

    const resolveVariant = (target: Element | null) => {
      if (!target || !(target instanceof Element)) return "default";
      if (target.closest("input, textarea, select, [data-cursor='hidden']")) {
        return "hidden";
      }
      const night = !!target.closest("[data-cursor='night'], .bg-night");
      // interactive elements win over scan zones — a button inside a mock
      // should still read as a link target
      if (target.closest("a, button, [role='button'], summary")) {
        return night ? "link-night" : "link";
      }
      if (target.closest("[data-cursor='scan']")) {
        return night ? "scan-night" : "scan";
      }
      const labelled = target.closest("[data-cursor-label]");
      if (labelled) {
        label.textContent = labelled.getAttribute("data-cursor-label") ?? "";
        return night ? "label-night" : "label";
      }
      return night ? "night" : "default";
    };

    const onMove = (e: PointerEvent) => {
      // Hybrid laptops: a touch shouldn't teleport the mouse cursor.
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        // First contact: snap the ring to the pointer so it doesn't fly in.
        rx = x;
        ry = y;
        tx = x;
        ty = y;
        seen = true;
      }
      wrap.dataset.cursorAway = "false";
      const variant = resolveVariant(e.target as Element);
      wrap.dataset.cursorVariant = variant;
      // scan zones: live viewport coordinates, no layout reads
      if (variant === "scan" || variant === "scan-night") {
        label.textContent = `X ${Math.round(x)} · Y ${Math.round(y)}`;
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        // Touch took over — hide the mouse cursor until the mouse moves again.
        wrap.dataset.cursorAway = "true";
        return;
      }
      wrap.dataset.cursorPressed = "true";
    };
    const onUp = () => (wrap.dataset.cursorPressed = "false");
    const onLeaveDoc = () => (wrap.dataset.cursorAway = "true");

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      tx += (x - tx) * 0.07; // the torch is heavier than the ring
      ty += (y - ty) * 0.07;
      place(dot, x, y);
      place(ring, rx, ry);
      place(torch, tx, ty);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveDoc);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeaveDoc);
      document.documentElement.classList.remove("eq-cursor-on");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={wrapRef} data-cursor-away="true" aria-hidden>
      <div ref={torchRef} className="eq-cursor__torch" />
      <div ref={ringRef} className="eq-cursor__ring">
        <span className="eq-cursor__ring-visual">
          <span ref={labelRef} className="eq-cursor__label" />
        </span>
      </div>
      <div ref={dotRef} className="eq-cursor__dot">
        <span className="eq-cursor__dot-visual" />
      </div>
    </div>
  );
}
