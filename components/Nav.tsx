"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS } from "@/content/site";
import { WhatsAppButton, WaitlistButton } from "@/components/ui/Button";
import { EqMark } from "@/components/ui/Logo";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  // On the homepage the nav rides the hero painting — frosted smoke,
  // white text — until the reader scrolls past it. Everywhere else: light.
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!overHero) return;
    const onScroll = () =>
      setScrolled(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);
  const dark = overHero && !scrolled && !open;

  // Hide the whole header when scrolling down past 200px, bring it back on
  // any upward scroll. Separate from the overHero listener above. Skipped
  // entirely under prefers-reduced-motion (no surprise translations).
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < lastY) setHidden(false);
      else if (y > lastY && y > 200) setHidden(true);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Feed the liquid-glass specular hotspot the cursor position.
  const onMove = (e: React.MouseEvent) => {
    const el = pillRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--nav-mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--nav-my", `${((e.clientY - r.top) / r.height) * 100}%`);
    el.style.setProperty("--nav-spec", "1");
  };
  const onLeave = () => pillRef.current?.style.setProperty("--nav-spec", "0");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${
        hidden && !open ? "-translate-y-[120%]" : "translate-y-0"
      }`}
      style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
      // Keyboard focus inside a hidden header must bring it back on-screen.
      onFocusCapture={() => setHidden(false)}
    >
      <div
        ref={pillRef}
        data-state={dark ? "dark" : "light"}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="liquid-nav mx-3 mt-3 flex h-14 max-w-[1160px] items-center justify-between gap-4 px-3 pl-5 md:mx-auto md:mt-4"
      >
        <Link
          href="/"
          aria-label="Equator home"
          className="flex items-center gap-2.5 rounded-full py-1 transition-transform duration-300 hover:scale-[1.02]"
        >
          <EqMark dark={dark} className="h-6" />
        </Link>

        <nav
          className="hidden items-center gap-0.5 sm:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href;
            const isHovered = hovered === l.href;
            const pixel = `absolute bottom-1 left-1/2 size-[5px] -translate-x-1/2 rounded-[1px] ${
              dark ? "bg-white" : "bg-accent"
            }`;
            return (
              <Link
                key={l.href}
                href={l.href}
                onMouseEnter={() => setHovered(l.href)}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-2.5 py-2 text-sm transition-colors duration-300 lg:px-3.5 ${
                  active
                    ? dark
                      ? "font-medium text-white"
                      : "font-medium text-ink"
                    : dark
                      ? "text-white/70 hover:text-white"
                      : "text-muted hover:text-ink"
                }`}
              >
                {/* liquid-glass capsule that glides between hovered items */}
                {isHovered &&
                  (reduced ? (
                    <span aria-hidden className={`nav-blob${dark ? " is-dark" : ""}`} />
                  ) : (
                    <motion.span
                      layoutId="nav-blob"
                      aria-hidden
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                        opacity: { duration: 0.2 },
                      }}
                      className={`nav-blob${dark ? " is-dark" : ""}`}
                    />
                  ))}
                <span className="relative z-[1]">{l.label}</span>
                {active &&
                  (reduced ? (
                    <span className={pixel} />
                  ) : (
                    <motion.span
                      layoutId="nav-pixel"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className={pixel}
                    />
                  ))}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton
            source="nav"
            variant={dark ? "cream" : "primary"}
            className="hidden text-sm md:inline-flex !px-4 !py-2.5"
          />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className={`flex size-10 items-center justify-center rounded-full border transition-colors duration-300 sm:hidden ${
              dark ? "border-white/25 bg-white/10" : "border-line bg-card"
            }`}
          >
            <div className="flex flex-col gap-[5px]">
              <span
                className={`h-[1.5px] w-4 transition-all ${dark ? "bg-white" : "bg-ink"} ${open ? "translate-y-[6.5px] rotate-45" : ""}`}
              />
              <span className={`h-[1.5px] w-4 transition-all ${dark ? "bg-white" : "bg-ink"} ${open ? "opacity-0" : ""}`} />
              <span
                className={`h-[1.5px] w-4 transition-all ${dark ? "bg-white" : "bg-ink"} ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="liquid-nav mx-3 mt-2 !rounded-3xl p-3 sm:hidden"
            data-state="light"
          >
            {NAV_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`display flex items-baseline gap-3 rounded-2xl px-4 py-3 text-2xl transition-colors hover:bg-ink/[0.05] ${
                    active ? "bg-ink/[0.04] text-ink" : "text-ink/80"
                  }`}
                >
                  {l.label}
                  {active && (
                    <span
                      aria-hidden
                      className="ml-auto size-[6px] self-center rounded-[1px] bg-accent"
                    />
                  )}
                </Link>
              );
            })}
            <div className="flex flex-col gap-2 p-2 pt-3">
              <WhatsAppButton source="nav-mobile" className="w-full" />
              <WaitlistButton source="nav-mobile" className="w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
