"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container, Heading } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ } from "@/content/pricing";

export default function FAQAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24">
      <Container size="narrow">
        <Heading eyebrow="FAQ" title={FAQ.h2} align="center" />
        <Reveal>
          <div className="mt-12 divide-y divide-line border-t-2 border-ink/80 border-b border-b-line">
            {FAQ.items.map((item, i) => {
              const open = openIdx === i;
              return (
                <div key={item.q} className="transition-colors duration-300 hover:bg-paper-2">
                  <button
                    onClick={() => setOpenIdx(open ? null : i)}
                    aria-expanded={open}
                    className="grid w-full grid-cols-[2.6rem_1fr_auto] items-baseline gap-4 py-5 text-left"
                  >
                    {/* ledger numeral — outline at rest, inked when open */}
                    <span aria-hidden className="display relative select-none text-[1.6rem] leading-none">
                      <span
                        className={`text-outline-paper transition-opacity duration-500 ${open ? "opacity-0" : ""}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`absolute inset-0 text-accent transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="display text-[1.15rem] leading-snug text-ink">{item.q}</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`shrink-0 self-center transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] ${
                        open ? "rotate-45 text-saffron" : "text-muted"
                      }`}
                      aria-hidden
                    >
                      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-[3.6rem] pr-8 leading-relaxed text-muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
