import { CSSProperties, ReactNode, useId } from "react";
import clsx from "clsx";

/** Centered max-width container. PRD max content width: 1120px. */
export function Container({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}) {
  const max =
    size === "wide" ? "max-w-[1280px]" : size === "narrow" ? "max-w-3xl" : "max-w-[1120px]";
  return (
    <div className={clsx("container-px mx-auto w-full", max, className)}>
      {children}
    </div>
  );
}

/** Mono uppercase kicker with an accent dot. */
export function Eyebrow({
  children,
  className,
  dot = true,
  tone = "accent",
}: {
  children: ReactNode;
  className?: string;
  dot?: boolean;
  tone?: "accent" | "saffron" | "muted";
}) {
  const dotColor = {
    accent: "bg-sunset",
    saffron: "bg-sunset",
    muted: "bg-faint",
  }[tone];
  return (
    <span className={clsx("eyebrow inline-flex items-center gap-2", className)}>
      {dot && (
        <span className={clsx("inline-block size-1.5 rounded-full", dotColor)} />
      )}
      {children}
    </span>
  );
}

/** Small rounded tag/chip. */
export function Tag({
  children,
  className,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "accent" | "saffron" | "dark";
}) {
  const tones: Record<string, string> = {
    default: "bg-paper-2 text-muted border-line",
    accent: "bg-accent-soft text-accent-deep border-accent/25",
    saffron: "bg-saffron-soft text-[#8a4c14] border-saffron/30",
    dark: "bg-night text-night-ink border-night-line",
  };
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Section wrapper with consistent vertical rhythm. */
export function Section({
  children,
  id,
  className,
  tone = "paper",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  tone?: "paper" | "paper-2" | "night" | "transparent";
}) {
  const bg = {
    paper: "bg-paper text-text",
    "paper-2": "bg-paper-2 text-text",
    night: "bg-night text-night-ink",
    transparent: "",
  }[tone];
  return (
    <section
      id={id}
      className={clsx("relative scroll-mt-24 py-14 md:py-24 lg:py-32", bg, className)}
    >
      {children}
    </section>
  );
}

/** Arrow link with sliding chevron. */
export function ArrowLink({
  children,
  href = "#",
  className,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={clsx(
        "group inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent-deep",
        className
      )}
    >
      {children}
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="translate-x-0 transition-transform duration-300 group-hover:translate-x-1"
      >
        <path
          d="M3 8h10M9 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

/** Section heading block: eyebrow + serif H2 + optional lede. */
export function Heading({
  eyebrow,
  title,
  lede,
  align = "left",
  className,
  tone = "accent",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
  tone?: "accent" | "saffron" | "muted";
}) {
  return (
    <div
      className={clsx(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <Eyebrow tone={tone} className="mb-5">
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className="display text-balance text-[clamp(1.9rem,4.5vw,3.25rem)]">
        {title}
      </h2>
      {lede && (
        <p
          className={clsx(
            "mt-5 text-pretty text-lg leading-relaxed text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------
   Bombay Local — the section system rides the railway. A section
   opens at a "station": a chrome-yellow enamel board (label, with a
   line-art glyph) and an LED train indicator (meta), both mounted
   on a running track that a miniature local crosses on loop.
   ---------------------------------------------------------------- */

export type BoardGlyphName =
  | "train"
  | "dabba"
  | "chai"
  | "mast"
  | "stack"
  | "loop"
  | "rupee"
  | "graph"
  | "shield"
  | "plug"
  | "bulb";

/* Hand-drawn 24px stroke glyphs — Mumbai objects + product verbs. */
const BOARD_GLYPHS: Record<BoardGlyphName, ReactNode> = {
  // local train, face-on
  train: (
    <>
      <rect x="4.5" y="3" width="15" height="14.5" rx="3.5" />
      <rect x="7.5" y="6" width="9" height="3.5" rx="1" />
      <circle cx="12" cy="13.5" r="1.3" />
      <path d="M7 17.5 5.5 20.5M17 17.5l1.5 3M8.5 20.5h7" />
    </>
  ),
  // dabbawala tiffin stack
  dabba: (
    <>
      <path d="M9.5 5.5c0-2.6 5-2.6 5 0" />
      <rect x="6.5" y="5.5" width="11" height="4" rx="1" />
      <rect x="6.5" y="10" width="11" height="4" rx="1" />
      <rect x="6.5" y="14.5" width="11" height="4" rx="1" />
    </>
  ),
  // cutting-chai glass
  chai: (
    <>
      <path d="M7.5 4.5h9l-1.2 15h-6.6l-1.2-15z" />
      <path d="M8.3 9.5h7.4" />
      <path d="M10.3 1c.7.6.7 1.1 0 1.7M13.7 1c.7.6.7 1.1 0 1.7" />
    </>
  ),
  // signal mast, broadcasting
  mast: (
    <>
      <path d="M12 21V7.5" />
      <circle cx="12" cy="5" r="2" />
      <path d="M16.5 2.5a7 7 0 0 1 0 5M7.5 2.5a7 7 0 0 0 0 5" />
      <path d="M8 21h8" />
    </>
  ),
  // the stack — layered plates
  stack: (
    <>
      <path d="M12 3.5 20 8l-8 4.5L4 8l8-4.5z" />
      <path d="M4 12.5l8 4.5 8-4.5" />
      <path d="M4 16.5 12 21l8-4.5" />
    </>
  ),
  // learning loop
  loop: (
    <>
      <path d="M18.5 12a6.5 6.5 0 1 1-1.9-4.6" />
      <path d="M18.8 3.6v4.2h-4.2" />
    </>
  ),
  // rupee
  rupee: (
    <>
      <path d="M7.5 4.5h9M7.5 8.5h9" />
      <path d="M9 4.5c5.5 0 5.5 8-1 8H7.5l7.5 8" />
    </>
  ),
  // the org brain — hub + linked nodes
  graph: (
    <>
      <circle cx="12" cy="12" r="2.6" />
      <circle cx="5" cy="6" r="1.6" />
      <circle cx="19" cy="6" r="1.6" />
      <circle cx="5" cy="18" r="1.6" />
      <circle cx="19" cy="18" r="1.6" />
      <path d="M6.3 7.1 9.9 10M17.7 7.1 14.1 10M6.3 16.9 9.9 14M17.7 16.9 14.1 14" />
    </>
  ),
  // guardrails
  shield: (
    <>
      <path d="M12 2.5l7.5 3v6c0 4.8-3.2 8-7.5 9.5-4.3-1.5-7.5-4.7-7.5-9.5v-6l7.5-3z" />
      <path d="M8.8 11.8l2.3 2.3 4.4-4.6" />
    </>
  ),
  // hands — plugs into your tools
  plug: (
    <>
      <path d="M9 2.5v4M15 2.5v4" />
      <path d="M6.5 6.5h11v3.5a5.5 5.5 0 0 1-11 0V6.5z" />
      <path d="M12 15.5V21" />
    </>
  ),
  // reasoning
  bulb: (
    <>
      <path d="M12 2.5a6.5 6.5 0 0 1 4.2 11.4c-.9.8-1.2 1.7-1.2 2.6h-6c0-.9-.3-1.8-1.2-2.6A6.5 6.5 0 0 1 12 2.5z" />
      <path d="M9.5 19.5h5M10.5 22h3" />
    </>
  ),
};

export function BoardGlyph({ name }: { name: BoardGlyphName }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {BOARD_GLYPHS[name]}
    </svg>
  );
}

/**
 * The miniature local that crosses a RailTrack — a proper three-coach
 * Western Railway EMU this time: rounded cab with a lit destination
 * board, fluorescent windows that stutter like old tube lights, a
 * saffron livery stripe, bogies riding the bottom rail, a pantograph
 * kissing a catenary wire (with the night-local's arc-spark), a
 * breathing headlight beam thrown ahead, gold speed streaks trailing
 * behind, and a soft light-spill pooling under the coaches.
 * All motion is CSS/SMIL-free opacity work — the crossing itself is
 * one transform on the runner strip.
 */
function RunnerTrain({ night = false }: { night?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const body = night ? "#131d33" : "#1a1b1e";
  const roof = night ? "#0b1120" : "#0e0f11";
  const stroke = night ? 0.5 : 0.4;
  // coach frames: [x, width]; the cab is drawn separately for its nose
  const coaches: Array<[number, number]> = [
    [30, 43],
    [76, 43],
  ];
  return (
    <svg
      width="190"
      height="26"
      viewBox="0 0 190 26"
      fill="none"
      aria-hidden
      className="absolute left-0 top-1/2 -translate-y-1/2"
    >
      <defs>
        <linearGradient id={`${uid}-streak`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f5b942" stopOpacity="0" />
          <stop offset="1" stopColor="#f5b942" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-wire`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f5b942" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f5b942" stopOpacity="0.4" />
          <stop offset="1" stopColor="#f5b942" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* light spilling from the windows onto the track bed */}
      <ellipse cx="100" cy="18.5" rx="64" ry="3.6" fill="#f5b942" opacity="0.12" />

      {/* speed streaks trailing the last coach */}
      {[8, 11.5, 14.5].map((sy, i) => (
        <rect
          key={sy}
          x={i * 3}
          y={sy}
          width={27 - i * 3}
          height="0.9"
          rx="0.45"
          fill={`url(#${uid}-streak)`}
          opacity={0.55 - i * 0.14}
        />
      ))}

      {/* catenary wire — gradient-faded so it reads as ambient, not moving */}
      <line x1="24" y1="1.1" x2="186" y2="1.1" stroke={`url(#${uid}-wire)`} strokeWidth="0.7" />

      {/* trailing + middle coaches */}
      {coaches.map(([cx, cw], c) => (
        <g key={cx}>
          <rect x={cx} y="4" width={cw} height="11.5" rx="2" fill={body} stroke="#f5b942" strokeOpacity={stroke} strokeWidth="0.7" />
          <rect x={cx + 1.5} y="3" width={cw - 3} height="1.6" rx="0.8" fill={roof} />
          {/* windows — two of them run on tired tube lights */}
          {[5, 15, 25, 35].map((wx, i) => (
            <rect
              key={wx}
              x={cx + wx}
              y="6.5"
              width="5.5"
              height="4"
              rx="0.8"
              fill="#f5b942"
              opacity={0.5 + ((c + i) % 3) * 0.18}
              className={(c + i) % 4 === 1 ? "tube-flicker" : undefined}
              style={
                (c + i) % 4 === 1
                  ? ({ "--tw-d": `${c * 1.7 + i * 0.9}s`, "--tw-o": 0.78 } as CSSProperties)
                  : undefined
              }
            />
          ))}
          {/* door slits */}
          <rect x={cx + 12} y="5.5" width="0.9" height="9" fill={roof} opacity="0.8" />
          <rect x={cx + 32} y="5.5" width="0.9" height="9" fill={roof} opacity="0.8" />
          {/* the Western-line livery stripe */}
          <rect x={cx} y="12.9" width={cw} height="1.7" fill="#d97b29" opacity="0.9" />
          {/* bogies */}
          <circle cx={cx + 9} cy="17" r="2.1" fill="#0b0c0e" stroke="#f5b942" strokeOpacity="0.4" strokeWidth="0.6" />
          <circle cx={cx + 34} cy="17" r="2.1" fill="#0b0c0e" stroke="#f5b942" strokeOpacity="0.4" strokeWidth="0.6" />
        </g>
      ))}
      {/* couplers */}
      <rect x="73" y="9.5" width="3" height="1.2" fill="#3a3d44" />
      <rect x="119" y="9.5" width="3" height="1.2" fill="#3a3d44" />

      {/* pantograph on the middle coach, arcing against the wire */}
      <path d="M92.5 4 L95 1.2 L97.5 4" stroke="#8b98b4" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <line x1="92.8" y1="1.2" x2="97.2" y2="1.2" stroke="#8b98b4" strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="95" cy="1.2" r="2.8" fill="#cfe6ff" opacity="0" className="arc-spark" />
      <circle
        cx="95"
        cy="1.2"
        r="1.2"
        fill="#f2f8ff"
        opacity="0"
        className="arc-spark"
        style={{ "--tw-d": "0.06s" } as CSSProperties}
      />

      {/* cab coach — rounded nose, destination board, headlight */}
      <path
        d="M122 4 H160 Q169 4 169 9.75 Q169 15.5 160 15.5 H122 Z"
        fill={body}
        stroke="#f5b942"
        strokeOpacity={stroke}
        strokeWidth="0.7"
      />
      <rect x="123.5" y="3" width="38" height="1.6" rx="0.8" fill={roof} />
      {[5, 15, 25].map((wx, i) => (
        <rect
          key={wx}
          x={122 + wx}
          y="6.5"
          width="5.5"
          height="4"
          rx="0.8"
          fill="#f5b942"
          opacity={0.62 + (i % 3) * 0.14}
        />
      ))}
      <rect x="122" y="12.9" width="43" height="1.7" fill="#d97b29" opacity="0.9" />
      {/* LED destination board over the cab window */}
      <rect x="152" y="5.4" width="9" height="2.6" rx="0.6" fill="#0a0d14" />
      <rect x="153" y="6.2" width="7" height="1" rx="0.5" fill="#ffb43a" opacity="0.95" />
      <circle cx="131" cy="17" r="2.1" fill="#0b0c0e" stroke="#f5b942" strokeOpacity="0.4" strokeWidth="0.6" />
      <circle cx="156" cy="17" r="2.1" fill="#0b0c0e" stroke="#f5b942" strokeOpacity="0.4" strokeWidth="0.6" />

      {/* headlight: glow, core, and the beam thrown up the line */}
      <g className="beam-breathe">
        <path d="M167 7.2 L190 2.5 L190 17 L167 12.3 Z" fill={`url(#${uid}-beam)`} />
        <circle cx="166.8" cy="9.75" r="3.6" fill="#f5b942" opacity="0.3" />
        <circle cx="166.8" cy="9.75" r="1.6" fill="#fff6e6" />
      </g>
    </svg>
  );
}

/**
 * RailTrack — two rails + sleepers with a miniature local running across.
 * `delay` offsets the crossing (negative animation-delay) so trains on one
 * page aren't in sync; deterministic values only (hydration).
 */
export function RailTrack({
  tone = "paper",
  delay = 0,
  className,
}: {
  tone?: "paper" | "night";
  delay?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={clsx("rail-track", tone === "night" && "rail-track-night", className)}
    >
      <div
        className="rail-runner motion-reduce:hidden"
        style={delay ? { animationDelay: `-${delay}s` } : undefined}
      >
        <RunnerTrain night={tone === "night"} />
      </div>
    </div>
  );
}

/**
 * StationHead — every section opens at a station. Enamel station board
 * left (label + glyph, hard magenta drop), LED train indicator right
 * (meta), mounted over a live RailTrack.
 */
export function StationHead({
  label,
  meta,
  glyph,
  deva,
  tone = "paper",
  className,
}: {
  label: ReactNode;
  meta?: ReactNode;
  /** Line-art glyph on the board, e.g. "train", "chai", "dabba". */
  glyph?: BoardGlyphName;
  /** Small Devanagari sub-line under the label (use sparingly). */
  deva?: string;
  tone?: "paper" | "night";
  className?: string;
}) {
  // Deterministic per-section stagger so page trains aren't in lockstep.
  const delay = typeof label === "string" ? (label.length * 1.9) % 13 : 0;
  return (
    <div className={clsx("relative", className)}>
      <RailTrack
        tone={tone}
        delay={delay}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2"
      />
      <div className="relative flex items-center justify-between gap-4">
        <span className="stn-board">
          {glyph && <BoardGlyph name={glyph} />}
          <span>
            {label}
            {deva && <span className="stn-deva">{deva}</span>}
          </span>
        </span>
        {meta && <span className="led-indicator hidden sm:inline-flex">{meta}</span>}
      </div>
    </div>
  );
}

/**
 * Sticker — a hard-shadow chip that jiggles on hover. Pass `rotate`
 * (deg, small: -2…2) to scatter a row; deterministic values only, no
 * randomness (hydration).
 */
export function Sticker({
  children,
  className,
  tone = "paper",
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  tone?: "paper" | "night";
  rotate?: number;
}) {
  return (
    <span
      className={clsx("sticker", tone === "night" && "sticker-night", className)}
      style={{ "--stk-r": `${rotate}deg` } as CSSProperties}
    >
      {children}
    </span>
  );
}

/** Small mono caption set beneath a figure or diagram. Use sparingly. */
export function FigCaption({
  children,
  className,
  align = "center",
}: {
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <p
      className={clsx(
        "fig-caption",
        align === "center" && "text-center",
        className
      )}
    >
      {children}
    </p>
  );
}
