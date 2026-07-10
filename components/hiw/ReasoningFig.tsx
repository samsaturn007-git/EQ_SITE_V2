import { BeamGlow, BeamPath, NodeChip, Pulse } from "@/components/fx/beams";

/**
 * ReasoningFig — the routing story drawn as a signal diagram:
 * a task arrives, the brain routes it — routine drafting takes the
 * fast lane, hard judgment escalates to frontier reasoning — and
 * beneath it, the loop every agent walks: plan → retrieve → act →
 * observe, with the observation feeding back to the start.
 * Paper register: hairlines, white chips, saffron/gold pulses.
 */

const LOOP_PILLS = ["Plan", "Retrieve", "Act", "Observe"] as const;

export function ReasoningFig() {
  return (
    <div
      data-cursor="scan"
      className="crop-marks relative mx-auto w-full max-w-3xl"
      style={{ color: "var(--color-faint)" }}
    >
      <svg
        viewBox="0 0 760 380"
        className="w-full"
        role="img"
        aria-label="Diagram: a task arrives, the brain routes it — routine drafting to fast models, hard judgment to frontier reasoning — and every agent works the loop: plan, retrieve, act, observe"
      >
        <defs>
          <BeamGlow id="rs-glow" />
        </defs>

        {/* ---- the routing switchyard ---- */}
        <BeamPath id="rs-in" d="M 178 170 H 250" tone="ink" opacity={0.35} />
        <BeamPath id="rs-fast" d="M 318 148 Q 392 90 464 90" tone="gold" opacity={0.4} />
        <BeamPath id="rs-deep" d="M 318 192 Q 392 250 464 250" tone="gold" opacity={0.4} />
        <BeamPath id="rs-fast-out" d="M 658 90 H 714" tone="ink" opacity={0.3} />
        <BeamPath id="rs-deep-out" d="M 658 250 H 714" tone="ink" opacity={0.3} />
        <polygon points="714,85.5 723,90 714,94.5" className="fill-faint" />
        <polygon points="714,245.5 723,250 714,254.5" className="fill-faint" />
        <text x={738} y={80} textAnchor="middle" className="fill-faint" fontSize="7.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}>
          WORK
        </text>
        <text x={738} y={90} textAnchor="middle" className="fill-faint" fontSize="7.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}>
          OUT
        </text>
        <text x={738} y={240} textAnchor="middle" className="fill-faint" fontSize="7.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}>
          WORK
        </text>
        <text x={738} y={250} textAnchor="middle" className="fill-faint" fontSize="7.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}>
          OUT
        </text>

        {/* frequent small pulses on the fast lane; rare heavy ones on the deep */}
        <Pulse href="#rs-in" dur={3} glow="rs-glow" r={2.2} tone="ink" />
        <Pulse href="#rs-fast" dur={2.1} delay={0.5} glow="rs-glow" r={1.7} />
        <Pulse href="#rs-fast" dur={2.1} delay={1.55} glow="rs-glow" r={1.7} />
        <Pulse href="#rs-fast-out" dur={2.3} delay={0.2} glow="rs-glow" r={1.7} />
        <Pulse href="#rs-deep" dur={4.6} delay={1.1} glow="rs-glow" r={3} />
        <Pulse href="#rs-deep-out" dur={4.2} delay={2.4} glow="rs-glow" r={3} />

        {/* the task, in from WhatsApp */}
        <NodeChip x={103} y={170} w={150} h={44} label="A task arrives" sub="WhatsApp · any hour" tone="paper" dotTone="emerald" />

        {/* the router — the brain as an interlocking diamond */}
        <rect
          x={262}
          y={142}
          width={56}
          height={56}
          rx={10}
          transform="rotate(45 290 170)"
          fill="#141016"
          stroke="rgba(227,34,153,0.55)"
          strokeWidth={1.3}
        />
        <text x={290} y={166} textAnchor="middle" fill="#e32299" fontSize="8" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.18em" }}>
          THE
        </text>
        <text x={290} y={178} textAnchor="middle" fill="#f2f0e9" fontSize="8" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.18em" }}>
          BRAIN
        </text>
        <text x={290} y={224} textAnchor="middle" className="fill-muted" fontSize="8" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em" }}>
          ROUTES EVERY TASK
        </text>

        {/* the two lanes */}
        <NodeChip x={560} y={90} w={192} h={44} label="Fast models" sub="Routine drafting" tone="paper" dotTone="gold" />
        <NodeChip x={560} y={250} w={192} h={44} label="Frontier reasoning" sub="Hard judgment · Claude" tone="hub" dotTone="gold" />

        {/* ---- the loop every agent walks ---- */}
        <text x={170} y={278} className="fill-muted" fontSize="8" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em" }}>
          EVERY AGENT WORKS THE SAME LOOP
        </text>
        <BeamPath id="rs-loop" d="M 170 300 H 688" tone="ink" opacity={0.28} />
        <BeamPath id="rs-loop-back" d="M 688 313 Q 429 354 170 313" tone="ink" opacity={0.22} dashed />
        <Pulse href="#rs-loop" dur={6} glow="rs-glow" r={2.2} tone="ink" />
        <Pulse href="#rs-loop-back" dur={6} delay={3} tone="emerald" glow="rs-glow" r={2} />
        {LOOP_PILLS.map((l, i) => {
          const x = 222 + i * 138;
          return (
            <g key={l}>
              <rect x={x - 52} y={287} width={104} height={26} rx={13} className="fill-card stroke-line" />
              <text
                x={x}
                y={304}
                textAnchor="middle"
                className="fill-ink-soft"
                fontSize="10.5"
                style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}
              >
                {l.toUpperCase()}
              </text>
            </g>
          );
        })}
        <text x={429} y={368} textAnchor="middle" className="fill-faint" fontSize="8" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em" }}>
          WHAT IT OBSERVES FEEDS THE NEXT PLAN
        </text>
      </svg>
    </div>
  );
}
