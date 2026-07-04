"use client";

import { useEffect, useRef, useState } from "react";

/**
 * TrainEasterEgg — the 12:04 Churchgate fast, summoned by triple-clicking
 * the nav logo or typing the Konami code. A little local train crosses
 * the bottom of the viewport once, with a mono departure caption.
 * Pure delight; renders nothing until summoned, never under reduced motion.
 */

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

export function Train() {
  return (
    <svg
      width="430"
      height="64"
      viewBox="0 0 430 64"
      fill="none"
      aria-hidden
      className="drop-shadow-[0_0_22px_rgba(245,185,66,0.4)]"
    >
      <defs>
        <linearGradient id="egg-streak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f5b942" stopOpacity="0" />
          <stop offset="1" stopColor="#f5b942" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="egg-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="egg-wire" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f5b942" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f5b942" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f5b942" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* window light pooling on the ballast */}
      <ellipse cx="205" cy="52" rx="160" ry="7" fill="#f5b942" opacity="0.14" />
      {/* the rail it rides */}
      <line x1="0" y1="53.5" x2="430" y2="53.5" stroke="#f5b942" strokeOpacity="0.25" strokeWidth="1.2" />

      {/* speed streaks off the tail */}
      {[16, 26, 36].map((sy, i) => (
        <rect
          key={sy}
          x={i * 6}
          y={sy}
          width={56 - i * 8}
          height="2"
          rx="1"
          fill="url(#egg-streak)"
          opacity={0.6 - i * 0.15}
        />
      ))}

      {/* catenary wire */}
      <line x1="50" y1="3" x2="424" y2="3" stroke="url(#egg-wire)" strokeWidth="1.1" />

      {/* two trailing coaches */}
      {[64, 172].map((x, c) => (
        <g key={x}>
          <rect x={x} y="10" width="100" height="30" rx="4" fill="#131d33" stroke="#f5b942" strokeOpacity="0.55" strokeWidth="1.1" />
          <rect x={x + 3} y="7.5" width="94" height="4" rx="2" fill="#0b1120" />
          {[10, 34, 58, 82].map((wx, i) => (
            <rect
              key={wx}
              x={x + wx}
              y="16"
              width="12"
              height="10"
              rx="1.8"
              fill="#f5b942"
              opacity={0.5 + ((c + i) % 3) * 0.22}
              className={(c + i) % 4 === 2 ? "tube-flicker" : undefined}
              style={
                (c + i) % 4 === 2
                  ? ({ "--tw-d": `${c * 1.3 + i * 0.7}s`, "--tw-o": 0.85 } as React.CSSProperties)
                  : undefined
              }
            />
          ))}
          <rect x={x + 26} y="13.5" width="2" height="23" fill="#0b1120" opacity="0.85" />
          <rect x={x + 72} y="13.5" width="2" height="23" fill="#0b1120" opacity="0.85" />
          <rect x={x} y="32" width="100" height="4" fill="#d97b29" opacity="0.9" />
          <circle cx={x + 20} cy="46" r="5" fill="#0b0c0e" stroke="#f5b942" strokeOpacity="0.4" strokeWidth="1.2" />
          <circle cx={x + 80} cy="46" r="5" fill="#0b0c0e" stroke="#f5b942" strokeOpacity="0.4" strokeWidth="1.2" />
        </g>
      ))}
      {/* couplers */}
      <rect x="164" y="24" width="8" height="3" fill="#3a3d44" />
      <rect x="272" y="24" width="8" height="3" fill="#3a3d44" />

      {/* pantograph + arc-spark over the second coach */}
      <path d="M214 10 L222 2.8 L230 10" stroke="#8b98b4" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <line x1="215.5" y1="2.8" x2="228.5" y2="2.8" stroke="#8b98b4" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="222" cy="2.8" r="6" fill="#cfe6ff" opacity="0" className="arc-spark" />
      <circle
        cx="222"
        cy="2.8"
        r="2.4"
        fill="#f2f8ff"
        opacity="0"
        className="arc-spark"
        style={{ "--tw-d": "0.06s" } as React.CSSProperties}
      />

      {/* cab coach, Churchgate-bound — rounded nose, destination board */}
      <path
        d="M280 10 H360 Q382 10 382 25 Q382 40 360 40 H280 Z"
        fill="#131d33"
        stroke="#f5b942"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      <rect x="283" y="7.5" width="82" height="4" rx="2" fill="#0b1120" />
      {[10, 34, 56].map((wx, i) => (
        <rect key={wx} x={280 + wx} y="16" width="12" height="10" rx="1.8" fill="#f5b942" opacity={0.62 + (i % 3) * 0.16} />
      ))}
      <rect x="280" y="32" width="98" height="4" fill="#d97b29" opacity="0.9" />
      {/* LED destination board: CCG */}
      <rect x="342" y="13" width="24" height="8" rx="1.5" fill="#0a0d14" />
      <text
        x="354"
        y="19.5"
        textAnchor="middle"
        fill="#ffb43a"
        fontSize="6.5"
        style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}
      >
        CCG
      </text>
      <circle cx="300" cy="46" r="5" fill="#0b0c0e" stroke="#f5b942" strokeOpacity="0.4" strokeWidth="1.2" />
      <circle cx="352" cy="46" r="5" fill="#0b0c0e" stroke="#f5b942" strokeOpacity="0.4" strokeWidth="1.2" />

      {/* headlight + beam up the line */}
      <g className="beam-breathe">
        <path d="M377 18 L430 6 L430 44 L377 32 Z" fill="url(#egg-beam)" />
        <circle cx="376" cy="25" r="8" fill="#f5b942" opacity="0.3" />
        <circle cx="376" cy="25" r="3.6" fill="#fff6e6" />
      </g>
    </svg>
  );
}

export default function TrainEasterEgg() {
  const [running, setRunning] = useState(false);
  const clicks = useRef<number[]>([]);
  const keys = useRef<string[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const summon = () => setRunning(true);

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest("a[aria-label='Equator home']")) return;
      const now = Date.now();
      clicks.current = [...clicks.current.filter((t) => now - t < 900), now];
      if (clicks.current.length >= 3) {
        clicks.current = [];
        summon();
      }
    };

    const onKey = (e: KeyboardEvent) => {
      keys.current = [...keys.current, e.key].slice(-KONAMI.length);
      if (KONAMI.every((k, i) => keys.current[i] === k)) {
        keys.current = [];
        summon();
      }
    };

    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!running) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-8 z-[130]"
    >
      <div
        className="train-run w-max"
        onAnimationEnd={() => setRunning(false)}
      >
        <Train />
        <p className="mt-2 whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.24em] text-accent">
          12:04 Churchgate fast — running on time
        </p>
      </div>
    </div>
  );
}
