import { StationHead, Container } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppMock } from "@/components/mocks/WhatsAppMock";
import { CountUp } from "@/components/fx/CountUp";
import { ISTClock } from "@/components/fx/LiveClock";
import LiquidGlass from "@/components/fx/LiquidGlass";
import { BeamGlow, BeamPath, NodeChip, Pulse } from "@/components/fx/beams";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  HeadsetIcon,
  Edit02Icon,
  FilterIcon,
  StarIcon,
  RupeeIcon,
  Activity01Icon,
  Loading03Icon,
  Tick02Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { AGENTS, HERO, ORCHESTRATION } from "@/content/home";

/**
 * Section D — the product, Cofounder register on Mumbai midnight.
 * Four figures in sequence: the orchestration board (with a legend),
 * the night shift console (feed + day report), the staff roster, and
 * the control surface (WhatsApp + the approval rules).
 */

/* ================= orchestration board ================= */
/*
 * Geometry (viewBox 640×430):
 *  - "You · WhatsApp" node left-center; Equator OS hub center.
 *  - Five department chips fan out on the right.
 *  - Three tool chips feed the hub from the bottom-left.
 *  - Gold pulses flow you→hub→departments; emerald pulses return
 *    (reports/approvals) hub→you.
 */

const HUB = { x: 268, y: 200 };
const YOU = { x: 88, y: 200 };
const DEPTS = [
  { label: "Marketing", x: 520, y: 60 },
  { label: "Sales", x: 552, y: 130 },
  { label: "Support", x: 564, y: 200 },
  { label: "Finance", x: 552, y: 270 },
  { label: "Ops", x: 520, y: 340 },
];
const TOOLS = [
  { label: "Instagram", x: 96, y: 330 },
  { label: "Tally", x: 208, y: 368 },
  { label: "Razorpay", x: 330, y: 352 },
];

// gentle S-curves from hub to each department
function hubToDept(d: { x: number; y: number }) {
  const mx = (HUB.x + d.x) / 2 + 30;
  return `M ${HUB.x + 52} ${HUB.y + (d.y - HUB.y) * 0.18} Q ${mx} ${d.y} ${d.x - 58} ${d.y}`;
}

/** Numbered waypoint — the board reads in order, like a figure caption. */
function Waypoint({
  n,
  x,
  y,
  label,
  anchor = "start",
}: {
  n: string;
  x: number;
  y: number;
  label: string;
  anchor?: "start" | "middle";
}) {
  const tx = anchor === "middle" ? x : x + 12;
  return (
    <g>
      <circle cx={x} cy={y} r={7} className="fill-night-2" stroke="rgba(227,34,153,0.5)" strokeWidth="1" />
      <text x={x} y={y + 2.6} textAnchor="middle" fill="#e32299" fontSize="7.5" style={{ fontFamily: "var(--font-mono)" }}>
        {n}
      </text>
      <text
        x={tx}
        y={anchor === "middle" ? y - 13 : y + 2.6}
        textAnchor={anchor}
        className="fill-night-muted"
        fontSize="7.5"
        style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em" }}
      >
        {label}
      </text>
    </g>
  );
}

function OrchestrationBoard() {
  return (
    <svg
      viewBox="0 0 640 430"
      className="w-full max-w-[640px]"
      role="img"
      aria-label="You command Equator OS from WhatsApp; it coordinates department agents and operates your tools"
    >
      <defs>
        <BeamGlow id="ob-glow" />
        <radialGradient id="ob-hubglow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e32299" stopOpacity="0.25" />
          <stop offset="1" stopColor="#e32299" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* radar backdrop — faint polar rings centred on the brain */}
      {[110, 152, 196].map((r, i) => (
        <circle
          key={r}
          cx={HUB.x}
          cy={HUB.y}
          r={r}
          fill="none"
          className="stroke-night-muted"
          strokeOpacity={0.09 - i * 0.025}
          strokeWidth="1"
        />
      ))}
      {/* a satellite on patrol — the OS is never idle */}
      <circle
        cx={HUB.x}
        cy={HUB.y}
        r={82}
        fill="none"
        stroke="rgba(227,34,153,0.12)"
        strokeWidth="0.8"
        strokeDasharray="1.5 7"
      />
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from={`0 ${HUB.x} ${HUB.y}`}
          to={`360 ${HUB.x} ${HUB.y}`}
          dur="30s"
          repeatCount="indefinite"
        />
        <circle cx={HUB.x + 82} cy={HUB.y} r={2.2} className="fill-accent dark:fill-[#f9a8d8]" opacity="0.9" filter="url(#ob-glow)" />
        <circle cx={HUB.x + 82} cy={HUB.y} r={1} className="fill-white dark:fill-[#fff0f8]" />
      </g>

      {/* wires */}
      <BeamPath id="ob-you" d={`M ${YOU.x + 58} ${YOU.y - 6} L ${HUB.x - 56} ${HUB.y - 6}`} />
      <BeamPath id="ob-you-back" d={`M ${HUB.x - 56} ${HUB.y + 8} L ${YOU.x + 58} ${YOU.y + 8}`} tone="emerald" />
      {DEPTS.map((d, i) => (
        <BeamPath key={d.label} id={`ob-d${i}`} d={hubToDept(d)} />
      ))}
      {TOOLS.map((t, i) => (
        <BeamPath
          key={t.label}
          id={`ob-t${i}`}
          d={`M ${t.x} ${t.y - 18} Q ${t.x + (HUB.x - t.x) * 0.4} ${HUB.y + 60} ${HUB.x - 20} ${HUB.y + 44}`}
          dashed
          className="dash-flow"
          opacity={0.2}
        />
      ))}

      {/* micro labels on the command/report wires — the board explains itself */}
      <text x={(YOU.x + HUB.x) / 2} y={YOU.y - 16} textAnchor="middle" fill="#e32299" fontSize="7.5" opacity="0.85" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em" }}>
        COMMAND →
      </text>
      <text x={(YOU.x + HUB.x) / 2} y={YOU.y + 26} textAnchor="middle" className="fill-success dark:fill-[#34d399]" fontSize="7.5" opacity="0.85" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em" }}>
        ← REPORT
      </text>

      {/* pulses: command out (gold), reports back (emerald), departments
          carry alternating pink/violet light, tools sync in marigold */}
      <Pulse href="#ob-you" dur={3.2} glow="ob-glow" />
      <Pulse href="#ob-you-back" dur={3.6} delay={1.6} tone="emerald" glow="ob-glow" />
      {DEPTS.map((_, i) => (
        <Pulse
          key={i}
          href={`#ob-d${i}`}
          dur={4.2 + i * 0.5}
          delay={0.5 + i * 0.7}
          tone={i % 2 === 1 ? "violet" : "gold"}
          glow="ob-glow"
          r={2}
        />
      ))}
      {TOOLS.map((_, i) => (
        <Pulse key={i} href={`#ob-t${i}`} dur={5 + i} delay={i * 1.4} tone="marigold" glow="ob-glow" r={1.7} />
      ))}

      {/* hub — sonar breathing out from the brain */}
      <circle cx={HUB.x} cy={HUB.y} r={95} fill="url(#ob-hubglow)" className="glow-pulse" />
      {[0, 2].map((begin) => (
        <circle key={begin} cx={HUB.x} cy={HUB.y} r={52} fill="none" stroke="#e32299" strokeWidth="1">
          <animate attributeName="r" values="52;100" dur="4s" begin={`${begin}s`} repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.3;0" dur="4s" begin={`${begin}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx={HUB.x} cy={HUB.y} r={52} className="fill-night-2" stroke="rgba(227,34,153,0.55)" strokeWidth="1.4" />
      <circle cx={HUB.x} cy={HUB.y} r={60} fill="none" stroke="rgba(227,34,153,0.16)" strokeWidth="1" />
      <circle cx={HUB.x} cy={HUB.y} r={70} fill="none" stroke="rgba(227,34,153,0.07)" strokeWidth="1" />
      <text x={HUB.x} y={HUB.y - 2} textAnchor="middle" className="fill-night-ink" fontSize="16" style={{ fontFamily: "var(--font-display)" }}>
        Equator
      </text>
      <text x={HUB.x} y={HUB.y + 16} textAnchor="middle" fill="#e32299" fontSize="14" style={{ fontFamily: "var(--font-display)" }}>
        OS
      </text>

      {/* you */}
      <NodeChip x={YOU.x} y={YOU.y} w={108} h={44} label="You" sub="WhatsApp" dotTone="emerald" />

      {/* departments */}
      {DEPTS.map((d, i) => (
        <g key={d.label}>
          <NodeChip x={d.x} y={d.y} w={104} label={d.label} />
          <circle
            cx={d.x - 52 + 15}
            cy={d.y}
            r={2.4}
            fill={i % 2 === 1 ? "#8b5cf6" : "#e32299"}
            className="twinkle"
            style={{ "--tw-d": `${i * 0.55}s`, "--tw-o": 1 } as React.CSSProperties}
          />
        </g>
      ))}

      {/* tools */}
      {TOOLS.map((t) => (
        <NodeChip key={t.label} x={t.x} y={t.y} w={96} h={28} label={t.label} tone="night" />
      ))}

      {/* the reading path — three numbered waypoints */}
      <Waypoint n="1" x={YOU.x} y={YOU.y - 46} label="YOU TEXT IT" anchor="middle" />
      <Waypoint n="2" x={HUB.x} y={HUB.y - 116} label="THE BRAIN ROUTES" anchor="middle" />
      <Waypoint n="3" x={556} y={26} label="AGENTS EXECUTE" anchor="middle" />
      <text x={92} y={396} className="fill-night-muted" fontSize="9" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em" }}>
        YOUR TOOLS, OPERATED — NOT REPLACED
      </text>
    </svg>
  );
}

/** Reading key under the board — gold out, emerald back, dashed tools. */
function BoardLegend() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5">
      {ORCHESTRATION.legend.map((l) => (
        <span
          key={l.label}
          className="flex items-center gap-2.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-night-muted"
        >
          {l.tone === "dashed" ? (
            <span aria-hidden className="h-0 w-7 border-t border-dashed border-night-muted/70" />
          ) : (
            <span
              aria-hidden
              className={`h-[2.5px] w-7 rounded-full ${
                l.tone === "gold"
                  ? "bg-gold shadow-[0_0_8px_rgba(227,34,153,0.7)]"
                  : "bg-success dark:bg-[#34d399] shadow-[0_0_8px_rgba(52,211,153,0.6)]"
              }`}
            />
          )}
          {l.label}
        </span>
      ))}
    </div>
  );
}

/* ================= night console: feed + report, one desk ================= */

const STATE_STYLE: Record<string, string> = {
  done: "border-success/30 bg-success/10 text-success dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300",
  running: "border-gold/30 bg-gold/10 text-gold-soft",
  approval: "border-saffron/40 bg-saffron/10 text-[#8a4c14] dark:text-[#f3b177]",
};

function TaskFeed() {
  return (
    <div className="p-5 md:p-6">
      <div className="flex items-center justify-between border-b border-night-line pb-3.5">
        <p className="display text-[1.25rem] text-night-ink">{ORCHESTRATION.feedTitle}</p>
        <span className="flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-night-muted">
          live
        </span>
      </div>
      <ul className="divide-y divide-night-line/70">
        {ORCHESTRATION.tasks.map((t, i) => (
          <Reveal key={t.label} delay={i * 0.07} y={8}>
            <li className="py-3">
              {/* mobile: dept + state on the first line, task below;
                  sm+: one ruled row — dept | task | state */}
              <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1.5 sm:grid-cols-[4.4rem_1fr_auto]">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-night-muted">
                  {t.dept}
                </span>
                <span
                  className={`flex w-fit items-center gap-1.5 justify-self-end rounded-full border px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.08em] sm:order-last ${STATE_STYLE[t.state]}`}
                >
                  {t.state === "running" && (
                    <HugeiconsIcon
                      icon={Loading03Icon}
                      size={11}
                      strokeWidth={2}
                      className="shrink-0"
                      aria-hidden
                    />
                  )}
                  {ORCHESTRATION.states[t.state as keyof typeof ORCHESTRATION.states]}
                </span>
                <span className="body-tight col-span-2 text-night-ink/90 sm:col-span-1 sm:col-start-2 sm:row-start-1">
                  {t.label}
                </span>
              </div>
              {t.state === "running" && (
                <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-night-line/80 sm:ml-[4.4rem]" aria-hidden>
                  <div className="progress-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent" />
                </div>
              )}
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

function ReportCard() {
  const r = ORCHESTRATION.report;
  return (
    <div className="p-5 md:p-6">
      <div className="flex items-center justify-between border-b border-night-line pb-3.5">
        <p className="display text-[1.25rem] text-night-ink">{r.title}</p>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-night-muted">
          {r.sent}
        </span>
      </div>
      <div className="flex items-end justify-between pt-4">
        <div>
          <p className="display text-[2.3rem] leading-none !text-night-ink">
            <CountUp value={r.revenue} prefix="₹" />
          </p>
          <p className="body-tight mt-1.5 text-night-muted">{r.revenueLabel}</p>
        </div>
        <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-success dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
          {r.weekDelta}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-night-line/70 pt-4">
        {r.stats.map((s) => (
          <div key={s.label}>
            <p className="display text-[1.4rem] leading-none text-gold-soft">
              <CountUp value={s.value} />
            </p>
            <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-night-muted">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** One liquid-glass desk: header with the live clock, feed left, report right. */
function NightConsole() {
  const c = ORCHESTRATION.console;
  return (
    <div className="relative">
      {/* streetlight pooling behind the glass so the lens has light to bend */}
      <div aria-hidden className="orb -left-24 -top-20 h-72 w-96 opacity-80" />
      <div aria-hidden className="orb orb-violet -right-16 -top-24 h-64 w-80 opacity-70" />
      <div aria-hidden className="orb orb-ember -bottom-24 -right-16 h-64 w-80 opacity-60" />
      <LiquidGlass night streak={false} className="rounded-2xl">
        {/* console header */}
        <div className="relative z-10 flex items-center justify-between gap-4 border-b border-night-line dark:border-white/10 px-5 py-3.5 md:px-6">
          <span className="flex items-baseline gap-3">
            <span className="display text-[1.1rem] text-night-ink">{c.title}</span>
            <span className="hidden font-mono text-[0.58rem] uppercase tracking-[0.2em] text-night-muted sm:inline">
              {c.sub}
            </span>
          </span>
          <span className="flex items-center gap-2 font-mono text-xs text-gold-soft">
            <ISTClock />
            <span className="text-[0.6rem] uppercase tracking-[0.14em] text-night-muted">IST</span>
          </span>
        </div>
        {/* two instruments on one desk */}
        <div className="relative z-10 grid divide-y divide-night-line/60 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <TaskFeed />
          <ReportCard />
        </div>
        {/* delivery strip */}
        <div className="relative z-10 flex items-center gap-2.5 border-t border-night-line dark:border-white/10 px-5 py-3 md:px-6">
          <HugeiconsIcon
            icon={WhatsappIcon}
            size={14}
            strokeWidth={1.8}
            className="shrink-0 text-wa dark:text-[#34d399]"
            aria-hidden
          />
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-night-muted">
            {c.footer}
          </span>
        </div>
      </LiquidGlass>
    </div>
  );
}

/* ================= agent icons (stroke-only, amber) ================= */

const AGENT_ICONS = [
  HeadsetIcon, // support
  Edit02Icon, // content
  FilterIcon, // sales funnel
  StarIcon, // reviews
  RupeeIcon, // finance
  Activity01Icon, // ops
];

function AgentIcon({ index }: { index: number }) {
  return (
    <HugeiconsIcon
      icon={AGENT_ICONS[index]}
      size={26}
      strokeWidth={1.5}
      style={{ color: "var(--color-gold)" }}
      aria-hidden
    />
  );
}

/* ================= staff pass ================= */

function StaffPass({
  agent,
  index,
}: {
  agent: (typeof AGENTS.agents)[number];
  index: number;
}) {
  return (
    <div className="card-night card-brutal card-sheen relative flex h-full flex-col overflow-hidden">
      {/* holographic foil strip — the pass is laminated */}
      <span aria-hidden className="bg-sunset absolute inset-x-0 top-0 h-[3px] opacity-80" />
      {/* lanyard slot */}
      <div className="flex justify-center pt-3" aria-hidden>
        <span className="h-1.5 w-12 rounded-full bg-night shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.9)] ring-1 ring-night-line" />
      </div>
      {/* pass header */}
      <div className="mx-5 flex items-center justify-between border-b border-dashed border-night-line pb-3 pt-3">
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-night-muted">
          {AGENTS.pass.header}
        </span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-gold-soft">
          {agent.code}
        </span>
      </div>
      {/* identity */}
      <div className="flex-1 p-5">
        <div className="flex size-11 items-center justify-center rounded-xl border border-night-line bg-night-2">
          <AgentIcon index={index} />
        </div>
        <h4 className="display mt-4 text-[1.3rem] !text-night-ink">{agent.name}</h4>
        <p className="body-tight mt-2 text-night-muted">{agent.body}</p>
      </div>
      {/* pass footer: barcode + reporting line */}
      <div className="flex items-center justify-between gap-4 border-t border-night-line px-5 py-3">
        <span aria-hidden className="barcode h-6 w-24 text-night-muted/60" />
        <span className="whitespace-nowrap font-mono text-[0.55rem] uppercase tracking-[0.16em] text-night-muted">
          {AGENTS.pass.footer}
        </span>
      </div>
    </div>
  );
}

/* ================= section ================= */

export default function AgentCity() {
  return (
    <section className="night-adaptive relative overflow-hidden bg-night py-20 text-night-ink md:py-32">
      {/* midnight atmosphere — a sunset sky settling over shadow black */}
      <div className="pointer-events-none absolute inset-0 bg-grid-night opacity-25" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(227,34,153,0.14),transparent)]" />
      <div className="pointer-events-none absolute -top-24 right-[8%] h-[360px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.1),transparent)]" />
      <div className="pointer-events-none absolute bottom-[12%] -left-32 h-[320px] w-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(245,166,35,0.06),transparent)]" />

      {/* editorial margin rail — xl+ only so it never overlaps the container */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-24 left-6 hidden flex-col items-center gap-5 xl:flex"
      >
        <span className="w-px flex-1 bg-night-line" />
        <span className="label-vertical whitespace-nowrap text-night-muted">
          YOUR BACK-OFFICE — RUN BY AI — BOMBAY
        </span>
        <span className="w-px flex-1 bg-night-line" />
      </div>

      <Container className="relative">
        <Reveal>
          <StationHead
            label={ORCHESTRATION.eyebrow}
            glyph="mast"
            meta="AFTER DARK"
            tone="night"
          />
        </Reveal>

        <div className="relative">
          <Reveal delay={0.08}>
            {/* ORCHESTRATION.h2, split so "AI" carries the didone accent */}
            <h2 className="display relative z-10 mt-10 max-w-3xl text-balance text-[clamp(2.4rem,6vw,4.6rem)] leading-[0.95] !text-night-ink">
              Your whole back-office, run by{" "}
              <span className="word-fashion text-gold-grad">AI</span> — from
              WhatsApp.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="body-tight relative z-10 mt-6 max-w-[58ch] text-night-muted">
              {ORCHESTRATION.intro}
            </p>
          </Reveal>
        </div>

        {/* the board */}
        <div className="mt-16">
          <Reveal y={22}>
            <div className="mt-10 flex justify-center">
              <div
                data-cursor="scan"
                className="crop-marks relative w-full max-w-[640px]"
                style={{ color: "rgba(227,34,153,0.5)" }}
              >
                <OrchestrationBoard />
              </div>
            </div>
            <BoardLegend />
          </Reveal>
        </div>

        {/* the night shift, one console */}
        <div className="mt-20">
          <Reveal delay={0.08} y={20}>
            <div data-cursor="scan">
              <NightConsole />
            </div>
          </Reveal>
        </div>

        {/* the staff */}
        <div className="mt-20">
          <Reveal delay={0.06}>
            <h3 className="display text-[clamp(1.5rem,3vw,2.1rem)] !text-night-ink">
              {AGENTS.h2}
            </h3>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AGENTS.agents.map((a, i) => (
              <Reveal key={a.name} delay={(i % 3) * 0.08}>
                <StaffPass agent={a} index={i} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="fig-caption mt-7 !text-night-muted">{AGENTS.footnote}</p>
          </Reveal>
        </div>

        {/* the control surface */}
        <div className="mt-20">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <h3 className="display text-balance text-[clamp(1.7rem,3.4vw,2.5rem)] !text-night-ink">
                  {ORCHESTRATION.control.h3}
                </h3>
                <p className="body-tight mt-5 max-w-[52ch] text-night-muted">
                  {ORCHESTRATION.control.body}
                </p>
                {/* the house rules, as gate lights */}
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {ORCHESTRATION.control.rules.map((r) => (
                    <li
                      key={r.label}
                      className="flex items-center gap-2 rounded-full border border-night-line bg-night-2/80 px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-night-muted"
                    >
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={12}
                        strokeWidth={2.2}
                        className={`shrink-0 ${
                          r.tone === "gold" ? "text-gold" : "text-success dark:text-[#34d399]"
                        }`}
                        aria-hidden
                      />
                      {r.label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.12} y={24}>
              <div data-cursor="scan" className="flex justify-center lg:justify-end">
                <WhatsAppMock messages={HERO.mock} />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
