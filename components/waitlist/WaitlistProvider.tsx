"use client";

import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WaitlistContext } from "./waitlist-context";
import { WaitlistForm } from "./WaitlistForm";
import { WAITLIST } from "@/content/waitlist";

/**
 * Global waitlist modal, reachable from every page via useWaitlist().open().
 */
export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <WaitlistContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            // data-lenis-prevent: Lenis owns wheel events globally; without it
            // the modal's own overflow can't be wheel-scrolled on short screens
            data-lenis-prevent
            className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-ink-deep/50 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Join the waitlist"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-2xl bg-paper p-1.5 shadow-2xl">
                <div className="px-5 pb-1 pt-5 sm:px-7 sm:pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="display text-2xl sm:text-3xl">{WAITLIST.h1}</h2>
                      <p className="mt-2 max-w-md text-sm text-muted">{WAITLIST.sub}</p>
                    </div>
                    <button
                      onClick={close}
                      aria-label="Close"
                      className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="p-2 sm:p-3">
                  <WaitlistForm className="!border-0 !shadow-none" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </WaitlistContext.Provider>
  );
}
