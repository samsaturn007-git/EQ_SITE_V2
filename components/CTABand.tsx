"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { WaitlistButton, ContactButton } from "@/components/ui/Button";
import Magnetic from "@/components/fx/Magnetic";
import LiquidGlass from "@/components/fx/LiquidGlass";
import { FINAL_CTA } from "@/content/home";

/**
 * Closing band — every page ends on the Bandra–Worli Sea Link at golden
 * hour, under a midnight scrim so the copy stays legible and the image
 * blends into the footer's night background. The photo drifts slower than
 * the page (parallax) and a low amber orb breathes behind the copy.
 */
export default function CTABand({
  h2 = FINAL_CTA.h2,
  sub = FINAL_CTA.sub,
  source,
}: {
  h2?: string;
  sub?: string;
  source: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-8%", reduced ? "-8%" : "8%"]
  );
  // Scroll-scrubbed unmask: the photo starts inset with rounded corners and
  // opens to full bleed by 45% of the band's travel through the viewport.
  const clip = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const clipPath = useTransform(
    clip,
    (v) => `inset(${12 * v}% ${6 * v}% ${12 * v}% ${6 * v}% round ${24 * v}px)`
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-night text-night-ink">
      {/* clip-path unmask wrapper — scrims/grain above stay full-bleed; the
          parallax overscan lives on the inner layer so it isn't squeezed */}
      <motion.div
        style={reduced ? undefined : { clipPath }}
        className="absolute inset-0"
      >
        {/* the Sea Link, golden hour — drifts slower than the scroll */}
        <motion.div style={{ y: imgY }} className="absolute -inset-y-[10%] inset-x-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sealink.jpg"
            alt="The Bandra–Worli Sea Link, Mumbai, at golden hour"
            loading="lazy"
            className="img-warm pointer-events-none h-full w-full object-cover object-[center_28%]"
          />
        </motion.div>
      </motion.div>
      {/* midnight scrim: darkest top (behind copy), warm reveal low, blends to footer */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-night/95 via-night/70 to-night/90" />
      <div className="pointer-events-none absolute inset-0 bg-night/25" />
      {/* sunset horizon glow — pink low, a violet dusk settling from the right */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(70%_100%_at_50%_100%,rgba(227,34,153,0.18),transparent)]" />
      <div className="pointer-events-none absolute right-[6%] top-0 h-72 w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.12),transparent)]" />
      {/* streetlight orb behind the headline (static — an animated blur here
          would keep the compositor busy on every route) */}
      <div className="orb left-1/2 top-8 h-72 w-[36rem] -translate-x-1/2 opacity-60" />
      <div className="orb orb-ember -left-20 bottom-0 h-56 w-80 opacity-60" />
      {/* film grain */}
      <div className="grain-night pointer-events-none absolute inset-0" />

      <Container className="relative z-10 py-24 md:py-32">
        <Reveal>
          {/* the copy rides a liquid-glass panel over the Sea Link — the
              rim bends the photograph, the sheen sweeps it, and light
              pools under the pointer */}
          <LiquidGlass
            night
            className="mx-auto max-w-3xl rounded-3xl px-6 py-12 text-center md:px-14 md:py-14"
          >
            <div className="relative z-10">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-gold-soft/90">
                {FINAL_CTA.kicker}
              </p>
              <h2 className="display mt-5 text-balance text-[clamp(2rem,5vw,3.5rem)] !text-night-ink [text-shadow:0_2px_30px_rgba(5,7,15,0.7)]">
                {h2}
              </h2>
              <p className="body-tight mx-auto mt-5 max-w-xl text-pretty text-night-ink/85 [text-shadow:0_1px_16px_rgba(5,7,15,0.8)]">
                {sub}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Magnetic>
                  <ContactButton source={source} variant="cream" size="lg" />
                </Magnetic>
                <Magnetic>
                  <WaitlistButton source={source} variant="ghost-dark" size="lg" />
                </Magnetic>
              </div>
            </div>
          </LiquidGlass>
        </Reveal>
      </Container>
    </section>
  );
}
