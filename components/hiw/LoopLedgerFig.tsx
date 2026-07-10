import { BeamGlow, BeamPath, Pulse } from "@/components/fx/beams";

/**
 * LoopLedgerFig — "every action is logged with its outcome", drawn as
 * one day on an outcome ledger: a 24-hour axis, action lollipops
 * (saffron), outcome rings (emerald) around the measured ones, an
 * owner-edit marker feeding the training arc, and the whole day
 * feeding back over the top — tomorrow runs smarter.
 * Deterministic positions only (hydration).
 */

const H = (hour: number) => 50 + hour * 27.5; // hour → x on the axis

/* the day's actions: [hour, stemHeight, hasOutcomeRing] */
const ACTIONS: Array<[number, number, boolean]> = [
  [7.2, 24, true],
  [8.5, 34, false],
  [9.4, 28, true],
  [10.6, 38, true],
  [11.8, 26, false],
  [13.0, 34, true],
  [14.2, 24, false],
  [16.4, 38, true],
  [17.6, 28, true],
  [19.2, 36, false],
  [20.6, 26, true],
  [21.8, 34, true],
];

/* owner edits — they become training signal */
const EDITS: number[] = [12.2, 18.4];

export function LoopLedgerFig() {
  return (
    <div
      data-cursor="scan"
      className="crop-marks relative mx-auto w-full max-w-3xl"
      style={{ color: "var(--color-faint)" }}
    >
      <svg
        viewBox="0 0 760 220"
        className="w-full"
        role="img"
        aria-label="Diagram: a day of actions logged on a 24-hour ledger, outcomes measured, owner edits captured as training signal, the whole day feeding back so tomorrow runs smarter"
      >
        <defs>
          <BeamGlow id="ll-glow" />
        </defs>

        {/* the feedback arc over the top of the day */}
        <BeamPath id="ll-back" d={`M ${H(24)} 118 Q 380 26 ${H(0)} 118`} tone="emerald" opacity={0.25} dashed />
        <Pulse href="#ll-back" dur={7} delay={2} tone="emerald" glow="ll-glow" r={2.2} />
        <text x={380} y={38} textAnchor="middle" className="fill-muted" fontSize="8" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em" }}>
          OUTCOMES FEED BACK — TOMORROW RUNS SMARTER
        </text>

        {/* the axis */}
        <BeamPath id="ll-axis" d={`M ${H(0)} 128 H ${H(24)}`} tone="ink" opacity={0.35} width={1.4} />
        <Pulse href="#ll-axis" dur={9} glow="ll-glow" r={2.2} />
        {Array.from({ length: 25 }, (_, h) => (
          <line
            key={h}
            x1={H(h)}
            y1={128}
            x2={H(h)}
            y2={h % 6 === 0 ? 137 : 133}
            className="stroke-line-strong"
            strokeWidth={h % 6 === 0 ? 1.2 : 0.8}
          />
        ))}
        {[0, 6, 12, 18, 24].map((h) => (
          <text
            key={h}
            x={H(h)}
            y={152}
            textAnchor="middle"
            className="fill-faint"
            fontSize="8.5"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}
          >
            {String(h).padStart(2, "0")}:00
          </text>
        ))}

        {/* action lollipops + outcome rings */}
        {ACTIONS.map(([hour, stem, ringed], i) => (
          <g key={hour}>
            <line x1={H(hour)} y1={128} x2={H(hour)} y2={128 - stem} className="stroke-line-strong" strokeWidth="1" />
            {ringed && (
              <circle cx={H(hour)} cy={128 - stem} r={6} fill="none" className="stroke-success" strokeOpacity="0.55" strokeWidth="1.2" />
            )}
            <circle
              cx={H(hour)}
              cy={128 - stem}
              r={2.6}
              className="fill-accent twinkle"
              style={{ "--tw-d": `${(i % 5) * 0.7}s`, "--tw-o": 0.95 } as React.CSSProperties}
            />
          </g>
        ))}

        {/* owner edits — magenta ticks, flagged as training signal */}
        {EDITS.map((hour) => (
          <g key={hour}>
            <rect x={H(hour) - 2.5} y={100} width={5} height={5} transform={`rotate(45 ${H(hour)} 102.5)`} fill="#e32299" opacity="0.85" />
            <line x1={H(hour)} y1={105} x2={H(hour)} y2={128} stroke="#e32299" strokeOpacity="0.35" strokeWidth="1" />
          </g>
        ))}
        <line x1={H(18.4)} y1={99} x2={H(18.4) + 26} y2={82} className="stroke-line-strong" strokeWidth="0.8" />
        <text x={H(18.4) + 30} y={80} className="fill-muted" fontSize="8" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }}>
          YOUR EDIT → TRAINING SIGNAL
        </text>

        {/* A/B — campaigns testing themselves */}
        <rect x={H(14.2) - 26} y={68} width={22} height={15} rx={7.5} className="fill-card stroke-line" />
        <text x={H(14.2) - 15} y={79} textAnchor="middle" className="fill-ink-soft" fontSize="8.5" style={{ fontFamily: "var(--font-mono)" }}>
          A
        </text>
        <rect x={H(14.2) + 4} y={68} width={22} height={15} rx={7.5} className="fill-card stroke-line" />
        <text x={H(14.2) + 15} y={79} textAnchor="middle" className="fill-ink-soft" fontSize="8.5" style={{ fontFamily: "var(--font-mono)" }}>
          B
        </text>
        <text x={H(14.2)} y={62} textAnchor="middle" className="fill-muted" fontSize="7.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }}>
          CAMPAIGNS A/B THEMSELVES
        </text>

        {/* legend */}
        <g style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }}>
          <circle cx={62} cy={186} r={2.6} className="fill-accent" />
          <text x={72} y={189} className="fill-muted" fontSize="8">
            ACTION LOGGED
          </text>
          <circle cx={192} cy={186} r={5} fill="none" className="stroke-success" strokeOpacity="0.6" strokeWidth="1.2" />
          <text x={203} y={189} className="fill-muted" fontSize="8">
            OUTCOME MEASURED
          </text>
          <rect x={342} y={183} width={5} height={5} transform="rotate(45 344.5 185.5)" fill="#e32299" opacity="0.85" />
          <text x={354} y={189} className="fill-muted" fontSize="8">
            OWNER EDIT
          </text>
        </g>
      </svg>
    </div>
  );
}
