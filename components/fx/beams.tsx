/**
 * Beam primitives — the Cofounder-style "living wire" visual language.
 * A beam is a faint hairline path with small glowing pulses of light
 * travelling along it (SMIL animateMotion → zero JS, zero layout work,
 * runs on the compositor). Use inside any inline SVG:
 *
 *   <svg viewBox="…">
 *     <BeamGlow id="glow-x" />
 *     <BeamPath id="b1" d="M…" />
 *     <Pulse href="#b1" dur={5} glow="glow-x" />
 *   </svg>
 */

export const BEAM_TONES = {
  // pulse/core resolve via style (not attrs) so they can ride CSS custom
  // properties: the fallbacks are the pale night registers, and a
  // .night-adaptive section re-inks them for paper in light mode
  // (--beam-*-pulse/core in globals.css).
  gold: {
    line: "#e32299",
    pulse: "var(--beam-gold-pulse, #f9a8d8)",
    core: "var(--beam-gold-core, #fff0f8)",
  },
  violet: {
    line: "#8b5cf6",
    pulse: "var(--beam-violet-pulse, #c4b5fd)",
    core: "var(--beam-violet-core, #f5f3ff)",
  },
  marigold: {
    line: "#f5a623",
    pulse: "var(--beam-marigold-pulse, #fcd28a)",
    core: "var(--beam-marigold-core, #fff8ec)",
  },
  emerald: {
    line: "#34d399",
    pulse: "var(--beam-emerald-pulse, #6ee7b7)",
    core: "var(--beam-emerald-core, #ecfdf5)",
  },
  // the ink tone rides the theme tokens directly — a near-black core
  // would vanish on the dark paper.
  ink: { line: "#979da6", pulse: "var(--color-muted)", core: "var(--color-ink)" },
} as const;

export type BeamTone = keyof typeof BEAM_TONES;

/** Soft gaussian glow used by pulses. Declare once per SVG. */
export function BeamGlow({ id, dev = 2.2 }: { id: string; dev?: number }) {
  return (
    <filter id={id} x="-150%" y="-150%" width="400%" height="400%">
      <feGaussianBlur stdDeviation={dev} />
    </filter>
  );
}

/** The wire itself: a faint hairline the pulses ride on. */
export function BeamPath({
  id,
  d,
  tone = "gold",
  opacity = 0.22,
  width = 1.2,
  dashed = false,
  className,
}: {
  id?: string;
  d: string;
  tone?: BeamTone;
  opacity?: number;
  width?: number;
  dashed?: boolean;
  /** e.g. "dash-flow" to send the dashes flowing along the wire */
  className?: string;
}) {
  return (
    <path
      id={id}
      d={d}
      fill="none"
      stroke={BEAM_TONES[tone].line}
      strokeOpacity={opacity}
      strokeWidth={width}
      strokeDasharray={dashed ? "3 6" : undefined}
      strokeLinecap="round"
      className={className}
    />
  );
}

/**
 * A pulse of light travelling along a BeamPath.
 * `href` must reference the path id ("#b1"). `reverse` runs end→start.
 */
export function Pulse({
  href,
  dur = 5,
  delay = 0,
  tone = "gold",
  r = 2.4,
  glow,
  reverse = false,
}: {
  href: string;
  dur?: number;
  delay?: number;
  tone?: BeamTone;
  r?: number;
  glow?: string;
  reverse?: boolean;
}) {
  const t = BEAM_TONES[tone];
  const motionProps = reverse
    ? { keyPoints: "1;0", keyTimes: "0;1", calcMode: "linear" as const }
    : {};
  return (
    <g>
      {/* halo */}
      <circle r={r * 2.1} style={{ fill: t.pulse }} opacity={0.28} filter={glow ? `url(#${glow})` : undefined}>
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" {...motionProps}>
          <mpath href={href} />
        </animateMotion>
      </circle>
      {/* core */}
      <circle r={r * 0.55} style={{ fill: t.core }}>
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" {...motionProps}>
          <mpath href={href} />
        </animateMotion>
      </circle>
    </g>
  );
}

/** Rounded chip/node used on orchestration boards. Pass children as label. */
export function NodeChip({
  x,
  y,
  w,
  h = 34,
  label,
  sub,
  tone = "night",
  dotTone,
}: {
  x: number; // center x
  y: number; // center y
  w: number;
  h?: number;
  label: string;
  sub?: string;
  tone?: "night" | "paper" | "hub";
  dotTone?: BeamTone;
}) {
  // All tones ride CSS tokens (style, not attrs — presentation attributes
  // can't resolve var()). Night/hub chips read the night-* tokens: globally
  // those are the same in both themes, but inside a .night-adaptive section
  // they re-resolve to paper in light mode so the board follows the theme.
  const fill =
    tone === "paper"
      ? "var(--color-card)"
      : tone === "hub"
        ? "var(--color-night-2)"
        : "var(--color-night-3)";
  const strokeC =
    tone === "paper"
      ? "var(--color-line)"
      : tone === "hub"
        ? "rgba(227,34,153,0.55)"
        : "var(--color-night-line)";
  const text = tone === "paper" ? "var(--color-ink)" : "var(--color-night-ink)";
  const subText = tone === "paper" ? "var(--color-muted)" : "var(--color-night-muted)";
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={h / 2}
        style={{ fill, stroke: strokeC }}
        strokeWidth={tone === "hub" ? 1.4 : 1}
      />
      {dotTone && (
        <circle
          cx={x - w / 2 + 15}
          cy={y - (sub ? 5 : 0)}
          r={2.6}
          fill={BEAM_TONES[dotTone].line}
        />
      )}
      <text
        x={x + (dotTone ? 7 : 0)}
        y={y + (sub ? -1 : 4)}
        textAnchor="middle"
        fontSize="12"
        fontWeight={500}
        style={{ fill: text, fontFamily: "var(--font-sans)", letterSpacing: "-0.1px" }}
      >
        {label}
      </text>
      {sub && (
        <text
          x={x}
          y={y + 12}
          textAnchor="middle"
          fontSize="8.5"
          style={{
            fill: subText,
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {sub}
        </text>
      )}
    </g>
  );
}
