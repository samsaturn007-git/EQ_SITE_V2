import { StationHead, Container, Section } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardMock } from "@/components/mocks/DashboardMock";
import { WHAT_IS } from "@/content/home";

/**
 * Section C — What Equator is: text + DashboardMock, pillars as a
 * numbered editorial index. Each pillar carries a ghost numeral that
 * inks itself in on hover, a mono margin annotation, and a rubber
 * stamp that prints when the row is hovered — the memorandum of a
 * company being founded, article by article.
 */

/** Two-layer numeral: outline at rest, inked on row hover. */
function GhostIndex({ n }: { n: number }) {
  const label = `0${n}`;
  return (
    <span
      aria-hidden
      className="display relative block select-none text-[3.2rem] leading-[0.9] md:text-[4rem]"
    >
      <span className="text-outline-paper transition-opacity duration-500 group-hover:opacity-0">
        {label}
      </span>
      <span className="absolute inset-0 text-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        {label}
      </span>
    </span>
  );
}

export default function WhatIs() {
  return (
    <Section className="overflow-hidden">
      {/* blueprint crosshatch — the company being drafted */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-crosshatch opacity-30 mask-fade-b"
      />
      <Container className="relative">
        <StationHead label="What Equator is" glyph="dabba" meta="ALL STOPS" />

        <div className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <h2 className="display relative z-10 text-balance text-[clamp(1.9rem,4.5vw,3.25rem)]">
                {WHAT_IS.h2}
              </h2>
              <p className="relative z-10 mt-6 text-pretty text-lg leading-relaxed text-muted">
                {WHAT_IS.body}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15} y={24}>
            {/* scan cursor: crosshair viewfinder sells the specimen read */}
            <div data-cursor="scan">
              <DashboardMock />
            </div>
          </Reveal>
        </div>

        {/* the articles of incorporation — a numbered, ruled index */}
        <div className="mt-16 border-t-2 border-ink/80">
          {WHAT_IS.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="group relative grid grid-cols-[3.6rem_1fr] items-start gap-x-4 gap-y-1.5 border-b border-line py-6 pr-4 transition-colors duration-300 hover:bg-paper-2 md:grid-cols-[5.5rem_15rem_1fr_auto] md:items-baseline md:gap-x-6">
                <GhostIndex n={i + 1} />
                <h3 className="display flex items-baseline gap-3 pt-2 text-[1.4rem] leading-tight text-ink md:pt-0">
                  <span
                    aria-hidden
                    className="bg-sunset size-2 shrink-0 rotate-45 self-center transition-transform duration-500 group-hover:rotate-[225deg]"
                  />
                  {p.title}
                </h3>
                <div className="col-start-2 md:col-start-3">
                  <p className="text-[0.95rem] leading-relaxed text-muted">
                    {p.body}
                  </p>
                  <span className="mt-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.2em] text-faint">
                    {p.annot}
                  </span>
                </div>
                {/* the stamp prints on hover — desk-officer approval */}
                <span
                  aria-hidden
                  className="hidden self-center opacity-0 transition-all duration-300 [transform:scale(1.3)] group-hover:opacity-100 group-hover:[transform:scale(1)] md:block"
                >
                  <span className="stamp">{p.stamp}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
