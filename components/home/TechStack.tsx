import { StationHead, Container } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { BeamGlow, Pulse } from "@/components/fx/beams";
import { TECH_STACK } from "@/content/home";

/**
 * Section E — the stack, drawn as a suburban junction map.
 * Your tools are stations on the in-bound line (saffron), Equator OS
 * is the interchange, and finished work departs on the out-bound line
 * (green). A dashed spur off the interchange carries custom
 * connectors. Pure SVG + SMIL pulses — no JS.
 */

const LINE_IN = "#c01f7d"; // saffron — data in
const LINE_OUT = "#2f7d4f"; // success green — work out

const ROWS = [64, 118, 172, 226, 280, 334];
const IN_X = 170;
const OUT_X = 790;
const HUB = { x: 480, y: 210, w: 212, h: 84 };

/* in-bound: down the station column, bend, arrive under the interchange */
const IN_PATH = `M ${IN_X} 52 V 346 Q ${IN_X} 384 ${IN_X + 38} 384 H 398 Q 436 384 436 346 V ${HUB.y + HUB.h / 2 + 4}`;
/* out-bound: leave the interchange, bend, up the departure column */
const OUT_PATH = `M 524 ${HUB.y + HUB.h / 2 + 4} V 346 Q 524 384 562 384 H ${OUT_X - 38} Q ${OUT_X} 384 ${OUT_X} 346 V 52`;

function Station({
  x,
  y,
  label,
  line,
  anchor,
}: {
  x: number;
  y: number;
  label: string;
  line: string;
  anchor: "start" | "end";
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={5.5} className="fill-card" stroke={line} strokeWidth={2.4} />
      <text
        x={anchor === "end" ? x - 18 : x + 18}
        y={y + 4}
        textAnchor={anchor}
        className="fill-ink-soft"
        fontSize="12.5"
        fontWeight={500}
        style={{ fontFamily: "var(--font-sans)", letterSpacing: "-0.1px" }}
      >
        {label}
      </text>
    </g>
  );
}

function JunctionMap() {
  const j = TECH_STACK.junction;
  return (
    <svg
      viewBox="0 0 960 420"
      className="hidden w-full md:block"
      role="img"
      aria-label="Your existing tools ride the in-bound line into Equator OS, the interchange; finished work departs on the out-bound line"
    >
      <defs>
        <BeamGlow id="jn-glow" />
      </defs>

      {/* terminus boards */}
      <text x={IN_X} y={26} textAnchor="middle" className="fill-faint" fontSize="9.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.18em" }}>
        {j.inTerminus.toUpperCase()}
      </text>
      <text x={OUT_X} y={26} textAnchor="middle" className="fill-faint" fontSize="9.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.18em" }}>
        {j.outTerminus.toUpperCase()}
      </text>

      {/* route lines, metro register */}
      <path id="jn-in" d={IN_PATH} fill="none" stroke={LINE_IN} strokeWidth={4.5} strokeLinecap="round" opacity={0.85} />
      <path id="jn-out" d={OUT_PATH} fill="none" stroke={LINE_OUT} strokeWidth={4.5} strokeLinecap="round" opacity={0.85} />

      {/* custom-connector spur off the interchange — its own violet line */}
      <path d={`M ${HUB.x} ${HUB.y - HUB.h / 2} V 120`} fill="none" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="3 7" strokeLinecap="round" opacity={0.75} />
      <circle cx={HUB.x} cy={114} r={5} className="fill-card" stroke="#8b5cf6" strokeWidth={2} />
      <text x={HUB.x} y={98} textAnchor="middle" fill="#6d3ee0" fontSize="8.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}>
        {j.spur.toUpperCase()}
      </text>

      {/* pulses: data rides in, work rides out */}
      <Pulse href="#jn-in" dur={7} glow="jn-glow" r={2.6} />
      <Pulse href="#jn-in" dur={7} delay={3.5} glow="jn-glow" r={2} />
      <Pulse href="#jn-out" dur={7} delay={1.2} tone="emerald" glow="jn-glow" r={2.6} />
      <Pulse href="#jn-out" dur={7} delay={4.7} tone="emerald" glow="jn-glow" r={2} />

      {/* stations */}
      {TECH_STACK.tools.map((t, i) => (
        <Station key={t} x={IN_X} y={ROWS[i]} label={t} line={LINE_IN} anchor="end" />
      ))}
      {TECH_STACK.outputs.map((t, i) => (
        <Station key={t} x={OUT_X} y={ROWS[i]} label={t} line={LINE_OUT} anchor="start" />
      ))}

      {/* the interchange */}
      <rect
        x={HUB.x - HUB.w / 2 - 10}
        y={HUB.y - HUB.h / 2 - 10}
        width={HUB.w + 20}
        height={HUB.h + 20}
        rx={50}
        fill="none"
        stroke="rgba(227,34,153,0.16)"
      />
      <rect
        x={HUB.x - HUB.w / 2}
        y={HUB.y - HUB.h / 2}
        width={HUB.w}
        height={HUB.h}
        rx={40}
        fill="#141016"
        stroke="rgba(227,34,153,0.5)"
        strokeWidth={1.4}
      />
      <text x={HUB.x} y={HUB.y - 16} textAnchor="middle" fill="#e32299" fontSize="7.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.24em" }}>
        {j.interchange.toUpperCase()}
      </text>
      <text x={HUB.x} y={HUB.y + 6} textAnchor="middle" fill="#f2f0e9" fontSize="19" style={{ fontFamily: "var(--font-display)" }}>
        {TECH_STACK.core}
      </text>
      <text x={HUB.x} y={HUB.y + 26} textAnchor="middle" fill="#a596a9" fontSize="8.5" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.06em" }}>
        {TECH_STACK.coreSub.toUpperCase()}
      </text>

      {/* interchange rings where the lines meet the concourse */}
      <circle cx={436} cy={HUB.y + HUB.h / 2 + 4} r={6.5} className="fill-paper stroke-ink" strokeWidth={2.2} />
      <circle cx={524} cy={HUB.y + HUB.h / 2 + 4} r={6.5} className="fill-paper stroke-ink" strokeWidth={2.2} />
    </svg>
  );
}

/** Reading key beneath the map. */
function JunctionLegend() {
  const j = TECH_STACK.junction;
  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5">
      <span className="flex items-center gap-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
        <span aria-hidden className="h-[3px] w-7 rounded-full" style={{ background: LINE_IN }} />
        {j.legendIn}
      </span>
      <span className="flex items-center gap-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
        <span aria-hidden className="h-[3px] w-7 rounded-full" style={{ background: LINE_OUT }} />
        {j.legendOut}
      </span>
      <span className="flex items-center gap-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
        <span aria-hidden className="h-0 w-7 border-t-2 border-dashed border-[#8b5cf6]/70" />
        {j.spur}
      </span>
    </div>
  );
}

/** Compact vertical line for small screens — same journey, stacked. */
function JunctionMobile() {
  const j = TECH_STACK.junction;
  return (
    <div className="relative md:hidden">
      {/* the through line: saffron in, green out */}
      <span
        aria-hidden
        className="absolute bottom-3 left-[7px] top-3 w-[3px] rounded-full"
        style={{ background: `linear-gradient(180deg, ${LINE_IN} 0%, ${LINE_IN} 42%, ${LINE_OUT} 58%, ${LINE_OUT} 100%)` }}
      />
      <p className="pl-8 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-faint">
        {j.inTerminus}
      </p>
      <ul className="mt-3 space-y-2.5">
        {TECH_STACK.tools.map((t) => (
          <li key={t} className="relative pl-8 text-[0.9rem] font-medium text-ink">
            <span
              aria-hidden
              className="absolute left-0 top-1/2 size-[17px] -translate-y-1/2 rounded-full border-[2.5px] bg-card"
              style={{ borderColor: LINE_IN }}
            />
            {t}
          </li>
        ))}
      </ul>
      {/* the interchange */}
      <div className="relative my-5 pl-8">
        <span
          aria-hidden
          className="absolute left-[-2px] top-1/2 size-[21px] -translate-y-1/2 rounded-full border-[3px] border-ink bg-paper"
        />
        <div className="w-fit rounded-2xl border border-gold/40 bg-night px-7 py-4">
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.24em] text-gold">
            {j.interchange}
          </p>
          <p className="display mt-1 text-xl text-night-ink">{TECH_STACK.core}</p>
          <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-night-muted">
            {TECH_STACK.coreSub}
          </p>
        </div>
      </div>
      <ul className="space-y-2.5">
        {TECH_STACK.outputs.map((t) => (
          <li key={t} className="relative pl-8 text-[0.9rem] font-medium text-ink">
            <span
              aria-hidden
              className="absolute left-0 top-1/2 size-[17px] -translate-y-1/2 rounded-full border-[2.5px] bg-card"
              style={{ borderColor: LINE_OUT }}
            />
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-3 pl-8 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-faint">
        {j.outTerminus}
      </p>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="relative overflow-hidden bg-paper py-20 md:py-28">
      {/* survey grid — the junction map's drafting paper */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-grid opacity-45 mask-fade-b" />
      <Container className="relative">
        <Reveal>
          <StationHead label={TECH_STACK.eyebrow} glyph="stack" meta="JUNCTION — NO MIGRATIONS" />
        </Reveal>

        <div className="relative mx-auto mt-10 max-w-3xl text-center">
          <Reveal delay={0.08}>
            <h2 className="display relative z-10 text-balance text-[clamp(2rem,4.6vw,3.4rem)]">
              {TECH_STACK.h2}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="body-tight relative z-10 mx-auto mt-5 max-w-[60ch] text-muted">
              {TECH_STACK.intro}
            </p>
          </Reveal>
        </div>

        <Reveal y={22}>
          <div className="mt-12 md:mt-14">
            {/* zero-height on mobile (svg hidden), so the scan zone only exists md+ */}
            <div data-cursor="scan">
              <JunctionMap />
            </div>
            <div className="hidden md:block">
              <JunctionLegend />
            </div>
            <JunctionMobile />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="fig-caption mx-auto mt-10 max-w-xl text-center">
            {TECH_STACK.extensible}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
