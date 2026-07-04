"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * SmoothScroll — the site's single scroll engine.
 *
 * One rAF source drives everything: GSAP's ticker advances Lenis, Lenis
 * reports its position to ScrollTrigger, and ScrollTrigger updates every
 * scroll-linked animation on the page. Funnelling all of it through a single
 * loop (instead of Lenis + Framer + GSAP each running their own rAF) keeps
 * the smoothing responsive and free of micro-jank.
 *
 * Deliberately NO transform on <main>: a page-wide skew/translate promotes the
 * entire 8,500px document to one layer that must repaint on every frame, which
 * shows up as the scroll "stalling" on heavy pages. We keep <main> untouched
 * so only the viewport composites while scrolling.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    // escape hatch for tooling/inspection: /?still disables smooth scroll
    if (window.location.search.includes("still")) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      // lerp = fraction of the remaining distance covered each frame. Higher
      // tracks the wheel more closely (responsive); lower coasts longer
      // (floaty). 0.12 reads as smooth-but-immediate without lag.
      lerp: 0.12,
      // slightly >1 so a fast flick keeps up with the cursor instead of
      // feeling like it's dragging behind.
      wheelMultiplier: 1.15,
      touchMultiplier: 1.8,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false, // GSAP's ticker is our single rAF source (below)
    });

    // Lenis owns the scroll position → keep ScrollTrigger in lock-step with it.
    lenis.on("scroll", ScrollTrigger.update);

    // Single rAF: advance Lenis each frame. Nothing else runs here, so the
    // scroll loop stays cheap and never stutters.
    const update = (time: number) => {
      lenis.raf(time * 1000); // gsap ticker time is seconds; Lenis wants ms
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Recompute every trigger's start/end once layout is stable. The 'load'
    // event has usually already fired by hydration, so refresh on the next
    // frame too, and again when any late image/font finishes shifting things.
    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    window.addEventListener("load", refresh);

    // expose for tooling/debug
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    // Smooth, eased jumps for in-page anchor links (nav, CTAs).
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a[href^='#']");
      if (!target) return;
      const id = target.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, {
          offset: -90,
          duration: 1.4,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
        });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      gsap.ticker.remove(update);
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
