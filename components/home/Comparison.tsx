import clsx from "clsx";
import {
  StationHead,
  Container,
  FigCaption,
  Section,
} from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { COMPARISON } from "@/content/home";

/**
 * Section G — why now, as three railway tickets on a fare board.
 * The old options are ordinary cardboard singles, tilted and slashed;
 * Equator is a first-class monthly pass — night stock, gold rules,
 * punched, stamped "THE NEW MATH" and barcoded. Same copy as before,
 * printed on better paper.
 */

/**
 * Splits a price point on "/mo" so the figure can set at ledger size while
 * the unit (and any trailing copy) stays small mono. Copy is never altered —
 * both halves render verbatim.
 */
function splitFigure(point: string): [string, string] {
  const at = point.indexOf("/mo");
  return at === -1 ? [point, ""] : [point.slice(0, at), point.slice(at)];
}

type Column = (typeof COMPARISON.columns)[number];

/** An ordinary single — worn paper stock: tilted, torn, creased, stained. */
function OrdinaryTicket({ col, tilt }: { col: Column; tilt: number }) {
  const [figure, unit] = splitFigure(col.points[0]);
  const rest = col.points.slice(1);
  return (
    <div
      className="ticket-worn-wrap h-full transition-transform duration-500 hover:!rotate-0"
      style={{ rotate: `${tilt}deg` }}
    >
      <div className="ticket-worn relative flex h-full flex-col overflow-hidden rounded-lg border border-line-strong bg-card">
      {/* punched edge — colored with the section paper so it reads cut-out */}
      <span aria-hidden className="perf-y left-0 hidden bg-paper md:block" />
      {/* ticket header */}
      <div className="flex items-center justify-between gap-3 border-b border-dashed border-line-strong px-5 py-3 md:pl-7">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-faint">
          {col.ticket.klass}
        </span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-faint">
          {col.ticket.code}
        </span>
      </div>
      <h3 className="px-5 pt-5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted md:pl-7">
        {col.title}
      </h3>
      {/* the fare */}
      <p className="px-5 pt-3 md:pl-7">
        <span className="display relative inline-block whitespace-nowrap text-[clamp(1.7rem,2.3vw,2.5rem)] leading-none text-faint">
          {figure}
          <span
            aria-hidden
            className="absolute -left-[5%] top-1/2 h-px w-[110%] rotate-[-4deg] bg-ink/30"
          />
        </span>
        {unit && (
          <span className="mt-1.5 block font-mono text-[0.72rem] tracking-wide text-muted">
            {unit}
          </span>
        )}
      </p>
      {/* the small print */}
      <ul className="mt-5 flex-1 border-t border-dashed border-line-strong">
        {rest.map((p) => (
          <li
            key={p}
            className="border-b border-dashed border-line px-5 py-3 text-[0.85rem] leading-relaxed text-muted last:border-b-0 md:pl-7"
          >
            {p}
          </li>
        ))}
      </ul>
      {/* stub */}
      <div className="flex items-center justify-between gap-4 border-t border-dashed border-line-strong px-5 py-3 pb-4 md:pl-7">
        <span aria-hidden className="barcode h-5 w-20 text-line-strong" />
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-faint">
          {col.ticket.note}
        </span>
      </div>
      </div>
    </div>
  );
}

/** The first-class monthly pass — night stock, gold rules, stamped. */
function FirstClassPass({ col }: { col: Column }) {
  const [figure, unit] = splitFigure(col.points[0]);
  const rest = col.points.slice(1);
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-gold/50 bg-night text-night-ink shadow-[0_30px_80px_-30px_rgba(227,34,153,0.4),0_18px_44px_-20px_rgba(0,0,0,0.55)] md:-translate-y-3 md:scale-[1.03]">
      {/* sunset foil strip along the top edge */}
      <span aria-hidden className="bg-sunset absolute inset-x-0 top-0 h-1" />
      {/* punched edge + punch hole */}
      <span aria-hidden className="perf-y left-0 hidden bg-paper md:block" />
      <span
        aria-hidden
        className="absolute right-4 top-1/2 size-3.5 -translate-y-1/2 rounded-full bg-paper shadow-[inset_0_1px_2px_rgba(0,0,0,0.55)] ring-1 ring-night-line"
      />
      {/* the stamp — inked beside the fare */}
      <span
        aria-hidden
        className="stamp stamp-gold absolute right-4 top-[3.4rem] z-10"
        style={{ "--stamp-r": "7deg" } as React.CSSProperties}
      >
        {COMPARISON.stamp[0]}
        <br />
        {COMPARISON.stamp[1]}
      </span>
      {/* ticket header */}
      <div className="flex items-center justify-between gap-3 border-b border-dashed border-gold/30 px-5 py-3 pt-4 md:pl-7">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gold-soft">
          {col.ticket.klass}
        </span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-gold-soft">
          {col.ticket.code}
        </span>
      </div>
      <h3 className="px-5 pt-5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-night-muted md:pl-7">
        {col.title}
      </h3>
      {/* the fare */}
      <p className="px-5 pt-3 md:pl-7">
        <span className="display text-gold-grad inline-block text-[clamp(2.4rem,3.2vw,3.4rem)] leading-[0.95]">
          {figure}
        </span>
        {unit && (
          <span className="mt-1.5 block font-mono text-[0.72rem] tracking-wide text-night-muted">
            {unit}
          </span>
        )}
      </p>
      {/* the privileges */}
      <ul className="mt-5 flex-1 border-t border-dashed border-gold/30">
        {rest.map((p) => (
          <li
            key={p}
            className="flex items-center gap-2.5 border-b border-dashed border-night-line px-5 py-3 text-[0.88rem] leading-relaxed text-night-ink/90 last:border-b-0 md:pl-7"
          >
            <span
              aria-hidden
              className="size-1.5 shrink-0 rotate-45 bg-gold shadow-[0_0_6px_rgba(227,34,153,0.8)]"
            />
            {p}
          </li>
        ))}
      </ul>
      {/* stub */}
      <div className="flex items-center justify-between gap-4 border-t border-dashed border-gold/30 px-5 py-3 md:pl-7">
        <span aria-hidden className="barcode h-5 w-24 text-gold/60" />
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-gold-soft">
          {col.ticket.note}
        </span>
      </div>
    </div>
  );
}

export default function Comparison() {
  return (
    <Section className="overflow-hidden">
      {/* punched chads — confetti under the fare board */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-perf-dots opacity-35 mask-fade-t"
      />
      <Container className="relative">
        <StationHead label="Why now" glyph="rupee" meta="THE NEW MATH" />

        <div className="relative mt-12 md:mt-16">
          {/* COMPARISON.h2, split verbatim for the pixel/didone mix */}
          <Reveal>
            <h2 className="display relative z-10 mx-auto max-w-4xl text-balance text-center text-[clamp(2.2rem,5.5vw,4rem)] leading-[0.98]">
              The math has <span className="word-fashion">never</span> worked
              for small business.{" "}
              <span className="word-fashion text-sunset-grad">Now it does.</span>
            </h2>
          </Reveal>
        </div>

        {/* fare board rule */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 flex max-w-3xl items-center gap-4">
            <span aria-hidden className="h-px flex-1 bg-line-strong" />
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted">
              {COMPARISON.fareBoard}
            </span>
            <span aria-hidden className="h-px flex-1 bg-line-strong" />
          </div>
        </Reveal>

        {/* the three tickets */}
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3 md:gap-5 lg:gap-7">
          {COMPARISON.columns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.1} className="h-full">
              {col.highlight ? (
                <FirstClassPass col={col} />
              ) : (
                <OrdinaryTicket col={col} tilt={i === 0 ? -1.4 : 1.2} />
              )}
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.25}>
          <FigCaption className="mx-auto mt-10 max-w-2xl">
            <span className="uppercase tracking-[0.14em]">
              {COMPARISON.conditions} —{" "}
            </span>
            {COMPARISON.footnote}
          </FigCaption>
        </Reveal>
      </Container>
    </Section>
  );
}
