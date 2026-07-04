import { BeamGlow, BeamPath, Pulse } from "@/components/fx/beams";

/**
 * The org brain — a living knowledge graph: products ↔ customers ↔
 * campaigns ↔ results linked around one business. Signals ride the
 * edges (the graph is being read and written all day), the hub
 * breathes a sonar ring, and the per-business boundary stays dashed
 * around all of it.
 */
export function OrgBrainFig() {
  const node = {
    fill: "var(--color-paper)",
    stroke: "var(--color-ink)",
    strokeWidth: 1.5,
  };
  const label = {
    fontFamily: "var(--font-mono)",
    fontSize: 10.5,
    fill: "var(--color-muted)",
    letterSpacing: "0.08em",
  } as const;

  const SATS = [
    { x: 170, y: 110, t: "PRODUCTS" },
    { x: 470, y: 110, t: "CUSTOMERS" },
    { x: 170, y: 255, t: "CAMPAIGNS" },
    { x: 470, y: 255, t: "RESULTS" },
  ] as const;

  return (
    // scanned like a blueprint plate: viewfinder cursor + registration marks
    <div
      data-cursor="scan"
      className="crop-marks relative mx-auto w-full max-w-2xl"
      style={{ color: "var(--color-faint)" }}
    >
      <svg
        viewBox="0 0 640 340"
        className="w-full"
        role="img"
        aria-label="Diagram: your catalogue, customers, campaigns and results linked into one private graph"
      >
        <defs>
          <BeamGlow id="ob-brain-glow" dev={1.8} />
        </defs>

        {/* boundary — per-business isolation */}
        <rect
          x="60"
          y="24"
          width="520"
          height="292"
          rx="24"
          fill="none"
          stroke="var(--color-line-strong)"
          strokeWidth="1.2"
          strokeDasharray="5 6"
        />
        <text x="84" y="52" style={label}>
          PRIVATE · ENCRYPTED · ONE BUSINESS
        </text>

        {/* edges — signals ride them all day */}
        <BeamPath id="ob-e1" d="M 320 180 L 170 110" tone="ink" opacity={0.3} />
        <BeamPath id="ob-e2" d="M 320 180 L 470 110" tone="ink" opacity={0.3} />
        <BeamPath id="ob-e3" d="M 320 180 L 170 255" tone="ink" opacity={0.3} />
        <BeamPath id="ob-e4" d="M 320 180 L 470 255" tone="ink" opacity={0.3} />
        <BeamPath id="ob-e5" d="M 170 110 L 470 110" tone="ink" opacity={0.25} dashed />
        <BeamPath id="ob-e6" d="M 170 255 L 470 255" tone="ink" opacity={0.25} dashed />
        <Pulse href="#ob-e1" dur={4.4} glow="ob-brain-glow" r={2} tone="ink" />
        <Pulse href="#ob-e2" dur={5.2} delay={1.2} glow="ob-brain-glow" r={2} tone="ink" reverse />
        <Pulse href="#ob-e3" dur={4.8} delay={2.1} glow="ob-brain-glow" r={2} tone="ink" reverse />
        <Pulse href="#ob-e4" dur={5.6} delay={0.6} glow="ob-brain-glow" r={2} tone="ink" />
        <Pulse href="#ob-e5" dur={7} delay={1.8} glow="ob-brain-glow" r={1.7} tone="ink" />
        <Pulse href="#ob-e6" dur={7.5} delay={3.4} glow="ob-brain-glow" r={1.7} tone="ink" reverse />

        {/* hub — breathing a sonar ring */}
        {[0, 2.2].map((begin) => (
          <circle key={begin} cx="320" cy="180" r="46" fill="none" stroke="var(--color-accent)" strokeWidth="1">
            <animate attributeName="r" values="46;78" dur="4.4s" begin={`${begin}s`} repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.28;0" dur="4.4s" begin={`${begin}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <circle cx="320" cy="180" r="46" {...node} />
        <text x="320" y="176" textAnchor="middle" style={{ ...label, fill: "var(--color-ink)", fontSize: 11.5 }}>
          YOUR
        </text>
        <text x="320" y="192" textAnchor="middle" style={{ ...label, fill: "var(--color-ink)", fontSize: 11.5 }}>
          BUSINESS
        </text>

        {/* satellites — accent cores glowing at their own pace */}
        {SATS.map((n, i) => (
          <g key={n.t}>
            <circle cx={n.x} cy={n.y} r="32" {...node} />
            <circle
              cx={n.x}
              cy={n.y}
              r="3"
              fill="var(--color-accent)"
              className="twinkle"
              style={{ "--tw-d": `${i * 0.85}s`, "--tw-o": 1 } as React.CSSProperties}
            />
            <text x={n.x} y={n.y + 50} textAnchor="middle" style={label}>
              {n.t}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
