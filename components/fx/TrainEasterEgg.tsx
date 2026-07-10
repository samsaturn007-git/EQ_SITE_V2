"use client";

import { CSSProperties, useEffect, useRef, useState, useId } from "react";

/**
 * TrainEasterEgg — the 12:04 Churchgate fast, summoned by triple-clicking
 * the nav logo or typing the Konami code. A whole right-of-way materialises
 * at the bottom of the viewport — ballast, rails, catenary masts and wire —
 * and a three-coach EMU crosses it once: spoked wheels spinning, coach
 * bodies swaying on their bogies, doorways open with commuters standing in
 * the warm light, sparks off the rail, the pantograph arcing on the wire.
 * Pure delight; renders nothing until summoned, never under reduced motion.
 */

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

/* Shared geometry: rail head at y=75.5, wheel centres at y=68 (r=6.5),
   catenary wire at y=6.2 — the TrackBed and Train agree on these. */
const RAIL_Y = 75.5;
const WHEEL_Y = 68;
const WIRE_Y = 6.2;

/** One spoked wheel — the spokes spin, the tyre and hub stay put. */
function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={WHEEL_Y} r="6.5" fill="#0d0a10" stroke="#e32299" strokeOpacity="0.45" strokeWidth="1" />
      <g className="wheel-spin">
        <line x1={cx - 4.4} y1={WHEEL_Y} x2={cx + 4.4} y2={WHEEL_Y} stroke="#ff9ed6" strokeOpacity="0.55" strokeWidth="1" />
        <line x1={cx} y1={WHEEL_Y - 4.4} x2={cx} y2={WHEEL_Y + 4.4} stroke="#ff9ed6" strokeOpacity="0.55" strokeWidth="1" />
      </g>
      <circle cx={cx} cy={WHEEL_Y} r="1.5" fill="#ff9ed6" />
    </g>
  );
}

/** Bogie frame + two wheels; sparks optionally fly off the trailing wheel. */
function Bogie({ x, spark, sparkDelay = 0 }: { x: number; spark?: boolean; sparkDelay?: number }) {
  return (
    <g>
      <rect x={x} y="60.5" width="34" height="5" rx="2" fill="#120d15" stroke="#e32299" strokeOpacity="0.25" strokeWidth="0.7" />
      <Wheel cx={x + 8} />
      <Wheel cx={x + 26} />
      {spark && (
        <path
          d={`M${x + 3} 74 l-4 -2 m1.5 3.5 l-5.5 -1.5 m2 3 l-4.5 0`}
          stroke="#ffce8a"
          strokeWidth="1.1"
          strokeLinecap="round"
          className="rail-spark"
          style={{ "--tw-d": `${sparkDelay}s` } as CSSProperties}
        />
      )}
    </g>
  );
}

/**
 * The 12:04 fast itself. 680×100 viewBox: two trailing coaches + the cab,
 * shadow-black bodies with the wordmark-pink livery band and a dusk-violet
 * pinstripe, open doorways with standing silhouettes, flickering tube-lit
 * windows, a double-arm pantograph and a breathing headlight beam.
 * Standalone-safe (404 page): carries its own ground glow, no track needed.
 */
export function Train() {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  // trailing + middle coach frames [x]; the cab (x=350) is drawn apart
  const coaches = [42, 196];

  const coachBody = (x: number, sway: number, isCab = false) => (
    <g key={x} className="coach-sway" style={{ "--tw-d": `${sway}s` } as CSSProperties}>
      {/* body shell */}
      {isCab ? (
        <path
          d={`M${x} 22 H${x + 120} Q${x + 150} 22 ${x + 150} 40 Q${x + 150} 58 ${x + 120} 58 H${x} Z`}
          fill={`url(#${uid}-body)`}
          stroke="#e32299"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
      ) : (
        <rect x={x} y="22" width="150" height="36" rx="5" fill={`url(#${uid}-body)`} stroke="#e32299" strokeOpacity="0.5" strokeWidth="1" />
      )}
      {/* roofline + vents */}
      <rect x={x + 4} y="18.5" width={isCab ? 128 : 142} height="5" rx="2.5" fill="#0f0b12" />
      {[34, 74, 114].slice(0, isCab ? 2 : 3).map((vx) => (
        <rect key={vx} x={x + vx} y="19.6" width="11" height="2.6" rx="1.3" fill="#251b2c" />
      ))}

      {/* windows left of the doorway */}
      {[10, 28, 46].map((wx, i) => (
        <g key={wx}>
          <rect
            x={x + wx}
            y="29"
            width="13"
            height="11"
            rx="2"
            fill={i === 1 ? "#f5a623" : "#e32299"}
            opacity={0.55 + (i % 3) * 0.16}
            className={i === 2 ? "tube-flicker" : undefined}
            style={i === 2 ? ({ "--tw-d": `${x * 0.01}s`, "--tw-o": 0.8 } as CSSProperties) : undefined}
          />
          {/* a commuter in the middle window */}
          {i === 1 && (
            <>
              <circle cx={x + wx + 6.5} cy="34.5" r="2.1" fill="#140f18" opacity="0.92" />
              <rect x={x + wx + 3} y="36.5" width="7" height="3.5" rx="1.7" fill="#140f18" opacity="0.92" />
            </>
          )}
        </g>
      ))}

      {/* the open doorway — warm light, grab pole, someone standing in it */}
      <rect x={x + 66} y="27" width="16" height="31" rx="2" fill={`url(#${uid}-door)`} opacity="0.95" />
      <line x1={x + 70} y1="27.5" x2={x + 70} y2="57.5" stroke="#0d0a0f" strokeWidth="1.1" />
      <circle cx={x + 76} cy="35" r="2.6" fill="#0d0a0f" />
      <rect x={x + 73} y="38" width="6" height="15" rx="3" fill="#0d0a0f" />

      {/* windows right of the doorway */}
      {(isCab ? [90] : [90, 108, 126]).map((wx, i) => (
        <rect
          key={wx}
          x={x + wx}
          y="29"
          width="13"
          height="11"
          rx="2"
          fill="#e32299"
          opacity={0.6 + ((i + 1) % 3) * 0.15}
          className={i === 1 ? "tube-flicker" : undefined}
          style={i === 1 ? ({ "--tw-d": `${1.4 + x * 0.008}s`, "--tw-o": 0.82 } as CSSProperties) : undefined}
        />
      ))}

      {/* cab extras: windshield, destination LED, marker light */}
      {isCab && (
        <>
          <path d={`M${x + 112} 27 H${x + 130} Q${x + 141} 28 ${x + 142} 39 Q${x + 141} 43 ${x + 134} 43 H${x + 112} Z`} fill="#2a1e33" stroke="#e32299" strokeOpacity="0.4" strokeWidth="0.8" />
          <path d={`M${x + 115} 29 L${x + 136} 29`} stroke="#f9a8d8" strokeOpacity="0.4" strokeWidth="1" />
          <rect x={x + 94} y="45.5" width="40" height="9" rx="1.5" fill="#0c0910" stroke="#e32299" strokeOpacity="0.4" strokeWidth="0.6" />
          <text
            x={x + 114}
            y="52.3"
            textAnchor="middle"
            fill="#ff4db3"
            fontSize="6"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}
          >
            CCG·FAST
          </text>
          <circle cx={x + 148} cy="27.5" r="1.6" fill="#ff6a4d" opacity="0.9" />
        </>
      )}

      {/* the livery: pink band over a dusk-violet pinstripe */}
      <rect x={x} y="46" width={isCab ? 148 : 150} height="5" fill={`url(#${uid}-livery)`} opacity="0.95" />
      <rect x={x} y="52" width={isCab ? 146 : 150} height="1.3" fill="#8b5cf6" opacity="0.75" />
      {/* coach number */}
      {!isCab && (
        <text x={x + 137} y="56.6" textAnchor="end" fill="#f2f0e9" opacity="0.4" fontSize="4.4" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
          EQ-{2042 + Math.round(x / 100)}
        </text>
      )}
      {/* underframe boxes */}
      <rect x={x + 4} y="58" width={isCab ? 138 : 142} height="3.2" fill="#0a080c" />
      <rect x={x + 34} y="58.4" width="15" height="4.6" rx="1" fill="#17111c" />
      <rect x={x + 102} y="58.4" width="15" height="4.6" rx="1" fill="#17111c" />
    </g>
  );

  return (
    <svg
      width="680"
      height="100"
      viewBox="0 0 680 100"
      fill="none"
      aria-hidden
      className="drop-shadow-[0_0_26px_rgba(227,34,153,0.4)]"
    >
      <defs>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#221a29" />
          <stop offset="0.55" stopColor="#161019" />
          <stop offset="1" stopColor="#100c13" />
        </linearGradient>
        <linearGradient id={`${uid}-livery`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f5a623" />
          <stop offset="0.45" stopColor="#e32299" />
          <stop offset="1" stopColor="#c01f7d" />
        </linearGradient>
        <linearGradient id={`${uid}-door`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffce8a" />
          <stop offset="0.5" stopColor="#ff9ed6" />
          <stop offset="1" stopColor="#e32299" />
        </linearGradient>
        <linearGradient id={`${uid}-streak`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e32299" stopOpacity="0" />
          <stop offset="0.7" stopColor="#e32299" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* window light pooling on the ballast (also grounds the 404 train) */}
      <ellipse cx="290" cy={RAIL_Y + 5} rx="270" ry="8" fill="#e32299" opacity="0.13" />
      <ellipse cx="500" cy={RAIL_Y + 3} rx="110" ry="6" fill="#f5a623" opacity="0.08" />

      {/* speed streaks off the tail */}
      {[26, 36, 46].map((sy, i) => (
        <rect
          key={sy}
          x={i * 7}
          y={sy}
          width={64 - i * 10}
          height="2"
          rx="1"
          fill={`url(#${uid}-streak)`}
          opacity={0.65 - i * 0.16}
        />
      ))}

      {/* bogies + wheels ride the rail; bodies sway above them */}
      <Bogie x={64} />
      <Bogie x={148} spark sparkDelay={0.4} />
      <Bogie x={218} />
      <Bogie x={302} spark sparkDelay={1.0} />
      <Bogie x={372} spark sparkDelay={0.15} />
      <Bogie x={456} />

      {/* couplers */}
      <rect x="190" y="41" width="8" height="3.2" rx="1" fill="#3a3440" />
      <rect x="344" y="41" width="8" height="3.2" rx="1" fill="#3a3440" />

      {coachBody(42, 0)}
      {coachBody(196, 0.28)}
      {coachBody(350, 0.14, true)}

      {/* double-arm pantograph on the middle coach, kissing the wire */}
      <g>
        <rect x="252" y="16.5" width="4" height="2.4" rx="1" fill="#2b2135" />
        <rect x="266" y="16.5" width="4" height="2.4" rx="1" fill="#2b2135" />
        <path d={`M254 16.5 L268 10 L261 ${WIRE_Y + 1.6}`} stroke="#a596a9" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <line x1="254" y1={WIRE_Y} x2="268" y2={WIRE_Y} stroke="#a596a9" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="261" cy={WIRE_Y} r="6" fill="#ffd9ef" opacity="0" className="arc-spark" />
        <circle
          cx="261"
          cy={WIRE_Y}
          r="2.4"
          fill="#fff6fb"
          opacity="0"
          className="arc-spark"
          style={{ "--tw-d": "0.06s" } as CSSProperties}
        />
      </g>

      {/* headlight: glow, twin core, and the beam thrown up the line */}
      <g className="beam-breathe">
        <path d={`M500 32 L680 12 L680 72 L500 50 Z`} fill={`url(#${uid}-beam)`} />
        <circle cx="499" cy="41" r="8" fill="#e32299" opacity="0.3" />
        <circle cx="499" cy="38" r="3" fill="#fff3e8" />
        <circle cx="499" cy="45" r="3" fill="#fff3e8" />
      </g>
    </svg>
  );
}

/**
 * The right-of-way that materialises under the summoned local: catenary
 * masts with violet insulators, the contact wire, rail, sleepers and a
 * faint ballast glow. Patterns tile across any viewport width; the whole
 * bed fades in ahead of the crossing and out again after (track-fade).
 */
function TrackBed() {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  return (
    <svg aria-hidden className="absolute inset-0 h-full w-full" style={{ overflow: "visible" }}>
      <defs>
        <pattern id={`${uid}-masts`} width="290" height="100" patternUnits="userSpaceOnUse">
          {/* post, bracket arm, strut, insulator, drop to the wire */}
          <path d="M46 100 V10" stroke="rgba(165,150,169,0.5)" strokeWidth="2.4" />
          <path d="M46 13 h32" stroke="rgba(165,150,169,0.45)" strokeWidth="1.4" />
          <path d="M46 26 L70 13" stroke="rgba(165,150,169,0.3)" strokeWidth="1" />
          <circle cx="78" cy="13" r="2" fill="rgba(139,92,246,0.85)" />
          <path d={`M78 13 V${WIRE_Y}`} stroke="rgba(165,150,169,0.4)" strokeWidth="0.9" />
        </pattern>
        <pattern id={`${uid}-sleepers`} width="19" height="100" patternUnits="userSpaceOnUse">
          <rect x="4" y={RAIL_Y + 1.5} width="3" height="4.5" rx="0.8" fill="rgba(165,150,169,0.28)" />
        </pattern>
        <linearGradient id={`${uid}-ballast`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e32299" stopOpacity="0.09" />
          <stop offset="1" stopColor="#e32299" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-wire`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e32299" stopOpacity="0" />
          <stop offset="0.15" stopColor="#e32299" stopOpacity="0.4" />
          <stop offset="0.85" stopColor="#e32299" stopOpacity="0.4" />
          <stop offset="1" stopColor="#e32299" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="100%" height="100%" fill={`url(#${uid}-masts)`} />
      <line x1="0" y1={WIRE_Y} x2="100%" y2={WIRE_Y} stroke={`url(#${uid}-wire)`} strokeWidth="1" />
      <rect x="0" y="0" width="100%" height="100%" fill={`url(#${uid}-sleepers)`} />
      <line x1="0" y1={RAIL_Y} x2="100%" y2={RAIL_Y} stroke="rgba(227,34,153,0.38)" strokeWidth="1.5" />
      <line x1="0" y1={RAIL_Y + 6.5} x2="100%" y2={RAIL_Y + 6.5} stroke="rgba(227,34,153,0.14)" strokeWidth="1" />
      <rect x="0" y={RAIL_Y + 1} width="100%" height="22" fill={`url(#${uid}-ballast)`} />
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
      className="pointer-events-none fixed inset-x-0 bottom-14 z-[130]"
    >
      <div className="relative h-[100px]">
        <div className="track-fade absolute inset-0">
          <TrackBed />
        </div>
        <div
          className="train-run absolute left-0 top-0 w-max"
          onAnimationEnd={(e) => {
            if (e.animationName === "train-run") setRunning(false);
          }}
        >
          <Train />
          <p
            className="mt-3 whitespace-nowrap font-mono text-[0.6rem] uppercase tracking-[0.24em]"
            style={{ color: "#ff4db3", textShadow: "0 0 12px rgba(255,77,179,0.55)" }}
          >
            12:04 Churchgate fast — running on time
          </p>
        </div>
      </div>
    </div>
  );
}
