"use client";

import { useId, useState } from "react";
import clsx from "clsx";
import { useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { BoardGlyph, Sticker, type BoardGlyphName } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { WaitlistButton, ContactButton } from "@/components/ui/Button";
import { PACKS } from "@/content/industries";

/* each pack gets a station-board glyph — same set as the section heads */
const PACK_GLYPHS: BoardGlyphName[] = [
  "chai", // Restaurants & Cafés
  "rupee", // Retail & Fashion
  "shield", // Clinics & Wellness
  "bulb", // Coaching & Education
  "loop", // Salons & Studios — the rebooking loop
  "stack", // Real Estate & Brokerages — floors
  "dabba", // Hotels & Resorts — room service
  "train", // Auto Dealers & Service
  "plug", // D2C & E-commerce — the integrations
  "graph", // Manufacturing & Distribution — the supply chain
];

/** Zero-padded row numeral — "01" … "10". */
const nn = (i: number) => String(i + 1).padStart(2, "0");

function Bullet() {
  return (
    <HugeiconsIcon
      icon={Tick02Icon}
      size={14}
      strokeWidth={2}
      className="mt-[0.3em] shrink-0 text-accent"
      aria-hidden
    />
  );
}

/** Plus glyph — rotates 45° into a × when the row is open. */
function PlusGlyph({ open }: { open: boolean }) {
  return (
    <HugeiconsIcon
      icon={PlusSignIcon}
      size={20}
      strokeWidth={1.5}
      aria-hidden
      className={clsx(
        "shrink-0 text-muted transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] motion-reduce:transition-none",
        open && "rotate-45 text-saffron"
      )}
    />
  );
}

/**
 * PacksIndex — the industries index. Full-width ruled rows, one per pack,
 * that expand in place (grid-template-rows 0fr→1fr) instead of a card
 * grid. First row open by default; collapsed panels are inert so their
 * WhatsApp CTAs never catch a stray Tab.
 */
export default function PacksIndex() {
  const packs = PACKS.filter((p) => !p.custom);
  const custom = PACKS.find((p) => p.custom);
  const reduced = useReducedMotion();
  const baseId = useId();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <Reveal>
      <div role="list" aria-label="Industry packs">
        {packs.map((pack, i) => {
          const open = openIdx === i;
          const panelId = `${baseId}-pack-${i}`;
          return (
            <div
              role="listitem"
              key={pack.name}
              className={clsx(
                "border-t border-line-strong transition-colors hover:bg-paper-2",
                i === packs.length - 1 && "border-b"
              )}
            >
              <h2>
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : i)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="grid w-full grid-cols-[1fr_auto] items-center gap-4 py-7 text-left sm:grid-cols-[4.5rem_1fr_auto] sm:gap-6"
                >
                  {/* platform numeral — outline at rest, inked when open */}
                  <span
                    aria-hidden
                    className="display relative hidden select-none text-[3rem] leading-[0.9] sm:block"
                  >
                    <span
                      className={clsx(
                        "text-outline-paper transition-opacity duration-500",
                        open && "opacity-0"
                      )}
                    >
                      {nn(i)}
                    </span>
                    <span
                      className={clsx(
                        "absolute inset-0 text-accent transition-opacity duration-500",
                        open ? "opacity-100" : "opacity-0"
                      )}
                    >
                      {nn(i)}
                    </span>
                  </span>

                  <span className="flex min-w-0 items-center gap-4">
                    {/* the pack's station glyph */}
                    <span
                      className={clsx(
                        "hidden size-11 shrink-0 place-items-center rounded-xl border transition-colors duration-500 md:grid",
                        open
                          ? "border-saffron/60 bg-saffron-soft text-[#8a4c14] dark:text-marigold"
                          : "border-line bg-card text-muted"
                      )}
                    >
                      <BoardGlyph name={PACK_GLYPHS[i % PACK_GLYPHS.length]} />
                    </span>
                    <span className="min-w-0">
                      <span className="display block text-[clamp(1.7rem,4vw,2.8rem)] leading-none text-ink">
                        <span className="link-draw-gold">{pack.name}</span>
                      </span>
                      {/* first bullet doubles as the collapsed teaser; it
                          fades out once the full list is on the table */}
                      {pack.bullets[0] && (
                        <span
                          className={clsx(
                            "mt-1.5 block truncate font-sans text-sm font-normal tracking-normal text-muted transition-opacity duration-300",
                            open ? "opacity-0" : "opacity-100"
                          )}
                          aria-hidden={open}
                        >
                          {pack.bullets[0]}
                        </span>
                      )}
                    </span>
                  </span>

                  <span className="flex items-center gap-4">
                    <span
                      className={clsx(
                        "hidden font-mono text-[0.6rem] uppercase tracking-[0.2em] text-saffron transition-opacity duration-500 md:block",
                        open ? "opacity-100" : "opacity-0"
                      )}
                      aria-hidden
                    >
                      PF {nn(i)} · Now boarding
                    </span>
                    <PlusGlyph open={open} />
                  </span>
                </button>
              </h2>

              <div
                id={panelId}
                className="grid"
                style={{
                  gridTemplateRows: open ? "1fr" : "0fr",
                  transition: reduced
                    ? "none"
                    : "grid-template-rows 0.5s var(--ease-out-expo)",
                }}
              >
                <div className="overflow-hidden" inert={!open}>
                  <div className="flex flex-col gap-8 pb-8 sm:pl-24 md:grid md:grid-cols-2">
                    <div>
                      <ul className="space-y-2.5">
                        {pack.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex gap-2.5 leading-relaxed text-ink-soft"
                          >
                            <Bullet />
                            {b}
                          </li>
                        ))}
                      </ul>
                      {/* the range of businesses this pack serves */}
                      {pack.examples && (
                        <p className="mt-5 text-sm leading-relaxed text-muted">
                          <span className="mr-2 font-mono text-[0.62rem] uppercase tracking-wider text-faint">
                            Who it fits
                          </span>
                          {pack.examples}
                        </p>
                      )}
                      {pack.chips.length > 0 && (
                        <div className="mt-6 flex flex-wrap items-center gap-2">
                          <span className="mr-1 font-mono text-[0.62rem] uppercase tracking-wider text-faint">
                            Runs on
                          </span>
                          {pack.chips.map((c, ci) => (
                            <Sticker key={c} rotate={(ci % 5) - 2}>
                              {c}
                            </Sticker>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-start gap-5 md:items-end">
                      {pack.mockLine && (
                        <div data-cursor-label="From your phone">
                          <span className="wa-scope block max-w-xs rounded-xl rounded-tr-sm bg-[var(--color-wa-out)] p-4 text-sm text-[#111b21] shadow-sm dark:text-[#e9edef]">
                            {pack.mockLine}
                          </span>
                        </div>
                      )}
                      <WaitlistButton
                        source={`industries-${pack.name.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {custom && (
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-y border-dashed border-line-strong py-8 md:flex-row md:items-center">
          <div>
            <h2 className="display text-[clamp(1.4rem,3vw,2rem)] leading-none text-ink">
              {custom.name}
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">
              {custom.body}
            </p>
          </div>
          <ContactButton source="industries-custom" className="shrink-0" />
        </div>
      )}
    </Reveal>
  );
}
