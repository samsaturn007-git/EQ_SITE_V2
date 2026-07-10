"use client";

import { useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Sun03Icon, Moon02Icon } from "@hugeicons/core-free-icons";

/**
 * ThemeToggle — the day/night switch, top right of the nav pill.
 * The current theme lives as a `dark` class on <html> (set before first
 * paint by the bootstrap script in layout.tsx); this button just flips
 * it and persists the choice. Both icons are always rendered and CSS
 * (`dark:` variants) picks the visible one, so the server markup never
 * mismatches whatever theme the client wakes up in.
 *
 * `hero` restyles the button for the painted homepage hero, where the
 * nav rides dark glass regardless of theme.
 */
export default function ThemeToggle({ hero = false }: { hero?: boolean }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    const apply = () => {
      root.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("eq-theme", next);
      } catch {
        /* private mode — the toggle still works for this page view */
      }
    };
    // One soft crossfade instead of a hundred per-property transitions.
    if (
      document.startViewTransition &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  };

  // Follow theme flips made in another tab.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "eq-theme" || !e.newValue) return;
      document.documentElement.classList.toggle("dark", e.newValue === "dark");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`group flex size-10 items-center justify-center rounded-full border transition-colors duration-300 ${
        hero
          ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
          : "border-line bg-card text-ink hover:border-line-strong hover:bg-paper-2"
      }`}
    >
      {/* sun — shown in light mode */}
      <HugeiconsIcon
        icon={Sun03Icon}
        size={17}
        strokeWidth={1.7}
        aria-hidden
        className="transition-transform duration-500 group-hover:rotate-45 dark:hidden"
      />
      {/* moon — shown in dark mode */}
      <HugeiconsIcon
        icon={Moon02Icon}
        size={17}
        strokeWidth={1.7}
        aria-hidden
        className="hidden transition-transform duration-500 group-hover:-rotate-12 dark:block"
      />
    </button>
  );
}
