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
  gold: { line: "#f5b942", pulse: "#ffd98a", core: "#fff6dd" },
  emerald: { line: "#34d399", pulse: "#6ee7b7", core: "#ecfdf5" },
  ink: { line: "#979da6", pulse: "#5d636b", core: "#2b2e33" },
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
      <circle r={r * 2.1} fill={t.pulse} opacity={0.28} filter={glow ? `url(#${glow})` : undefined}>
        <animateMotion dur={`${dur}s`} begin={`${delay}s`} repeatCount="indefinite" {...motionProps}>
          <mpath href={href} />
        </animateMotion>
      </circle>
      {/* core */}
      <circle r={r * 0.55} fill={t.core}>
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
  const fill = tone === "paper" ? "#ffffff" : tone === "hub" ? "#0d1526" : "#131d33";
  const strokeC = tone === "paper" ? "#e1e4dd" : tone === "hub" ? "rgba(245,185,66,0.55)" : "#1d2942";
  const text = tone === "paper" ? "#17181a" : "#f2f0e9";
  const subText = tone === "paper" ? "#5d636b" : "#8b98b4";
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={fill}
        stroke={strokeC}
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
        fill={text}
        fontSize="12"
        fontWeight={500}
        style={{ fontFamily: "var(--font-sans)", letterSpacing: "-0.1px" }}
      >
        {label}
      </text>
      {sub && (
        <text
          x={x}
          y={y + 12}
          textAnchor="middle"
          fill={subText}
          fontSize="8.5"
          style={{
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
