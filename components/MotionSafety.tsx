"use client";

import { useEffect } from "react";

/**
 * MotionSafety — guarantees content is visible even when entrance
 * animations can't run.
 *
 * Framer Motion fades elements in from opacity:0 using requestAnimationFrame.
 * When the tab is backgrounded (rAF frozen) or the user prefers reduced
 * motion, that animation never completes and the page would appear blank.
 *
 * Detection is done with a rAF "watchdog": a loop stamps the time on every
 * frame; a low-frequency interval checks whether frames are still advancing.
 * If they've stalled (tab frozen) or the document is hidden / reduced-motion
 * is on, we add `.reveal-fallback` to <html>, which CSS uses to force every
 * motion-animated element to its final, visible state. In a normal focused
 * browser frames never stall, so the class is never added and the full
 * animations play with no flash.
 */
export default function MotionSafety() {
  useEffect(() => {
    const html = document.documentElement;
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let applied = false;
    let rafId = 0;
    let watchdog = 0;

    const cleanup = () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(watchdog);
      reduceMq.removeEventListener?.("change", onReduce);
      document.removeEventListener("visibilitychange", onVisible);
    };

    const apply = () => {
      if (applied) return;
      applied = true;
      html.classList.add("reveal-fallback");
      cleanup();
    };

    function onReduce() {
      if (reduceMq.matches) apply();
    }
    function onVisible() {
      if (document.visibilityState === "hidden") apply();
    }

    // Synchronous signals available the moment we mount. The embedded/
    // backgrounded preview is hidden or unfocused with no chance to run
    // animations, so reveal immediately. A normal foreground browser is
    // visible AND focused, so this is skipped and the animations play.
    (window as unknown as { __motionSafety?: string }).__motionSafety =
      `vis=${document.visibilityState} focus=${document.hasFocus()} reduce=${reduceMq.matches}`;

    if (
      reduceMq.matches ||
      document.visibilityState === "hidden" ||
      !document.hasFocus()
    ) {
      apply();
      return cleanup;
    }

    // rAF watchdog — the reliable signal: are frames actually advancing?
    let lastFrame = performance.now();
    const loop = () => {
      lastFrame = performance.now();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    watchdog = window.setInterval(() => {
      const stalled = performance.now() - lastFrame > 600;
      if (stalled || document.visibilityState === "hidden") apply();
    }, 400);

    reduceMq.addEventListener?.("change", onReduce);
    document.addEventListener("visibilitychange", onVisible);

    return cleanup;
  }, []);

  return null;
}
