"use client";

import { ReactNode, useRef } from "react";
import clsx from "clsx";

/**
 * LiquidGlass — the site's glass panel, made to behave like glass.
 * Wraps .glass-liq (lens center, refracting rim, curved-surface
 * reflection) and adds the two live layers CSS alone can't do:
 *
 *  - a pointer-tracked specular hotspot (light pools under the cursor,
 *    fed via --gx/--gy custom props; transform/opacity only)
 *  - a travelling sheen that sweeps the pane every few seconds
 *
 * Use over imagery or night gradients only — glass over flat paper is
 * invisible and not worth the compositor cost.
 */
export default function LiquidGlass({
  children,
  className,
  night = false,
  streak = true,
  streakDelay = 0,
}: {
  children: ReactNode;
  className?: string;
  night?: boolean;
  /** Set false to drop the travelling sheen (busy instrument panels). */
  streak?: boolean;
  /** Stagger the sheen when several panes share a viewport (seconds). */
  streakDelay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`);
    el.style.setProperty("--spec", "1");
  };
  const onLeave = () => ref.current?.style.setProperty("--spec", "0");

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={clsx(
        "glass-liq relative overflow-hidden",
        night && "glass-liq-night",
        className
      )}
    >
      {/* travelling sheen + pointer specular ride under the content */}
      {streak && (
        <span
          aria-hidden
          className="glass-streak"
          style={streakDelay ? ({ "--tw-d": `${streakDelay}s` } as React.CSSProperties) : undefined}
        />
      )}
      <span aria-hidden className={clsx("glass-spec", night && "glass-spec-warm")} />
      {children}
    </div>
  );
}
