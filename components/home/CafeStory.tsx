import clsx from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import { SunriseIcon, Sun03Icon, Moon02Icon } from "@hugeicons/core-free-icons";
import {
  Container,
  Section,
  Heading,
  ArrowLink,
  StationHead,
} from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppMock } from "@/components/mocks/WhatsAppMock";
import { CAFE_STORY } from "@/content/home";

/**
 * Section F — a day with Equator, told down one day-rail.
 * A vertical line tinted like the day itself (dawn gold → noon
 * saffron → night ink) with three stations: morning, afternoon,
 * evening. Each station pairs its paragraph with the artefact that
 * period produces — a WhatsApp nudge, a drafted review reply, the
 * evening number. The rail terminates on the owner's closing line.
 */

const PERIODS = [
  { time: "08:00", label: "Morning", color: "#e8930c" },
  { time: "14:00", label: "Afternoon", color: "#e32299" },
  { time: "21:30", label: "Evening", color: "#6d3ee0" },
] as const;

/* small sky glyphs — sunrise, high sun, moon */
const PERIOD_ICONS = [SunriseIcon, Sun03Icon, Moon02Icon];

function PeriodGlyph({ i, color }: { i: number; color: string }) {
  return (
    <HugeiconsIcon
      icon={PERIOD_ICONS[i]}
      size={18}
      strokeWidth={1.6}
      style={{ color }}
      aria-hidden
    />
  );
}

/** The afternoon's artefact: a review lands, a reply is already drafted. */
function ReviewCard() {
  const r = CAFE_STORY.review;
  return (
    <div className="card w-full max-w-xs p-4" role="img" aria-label="A new Google review with a drafted reply">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
          {r.header}
        </span>
        <span aria-hidden className="text-[0.72rem] tracking-[0.1em] text-saffron">
          {r.stars}
        </span>
      </div>
      <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-soft">{r.text}</p>
      <div className="mt-3 flex items-center gap-2 rounded-lg bg-paper-2 px-3 py-2">
        <span className="text-[0.78rem] font-medium text-muted">{r.drafted}</span>
      </div>
    </div>
  );
}

export default function CafeStory() {
  return (
    <Section tone="paper-2" className="overflow-hidden">
      {/* security print — fine ticket diagonals over the café's day */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-diag opacity-40 mask-fade-b"
      />
      <Container className="relative">
        <StationHead label="A day with Equator" glyph="chai" meta="BOMBAY, 24H" />
        <div className="relative mt-10">
          <Heading
            eyebrow="A day with Equator"
            title={CAFE_STORY.h2}
            className="relative z-10"
          />
        </div>

        <div className="relative mt-14">
          {/* the day-rail: marigold dawn → pink afternoon → violet dusk → night */}
          <span
            aria-hidden
            className="absolute bottom-10 left-[9px] top-2 w-[3px] rounded-full opacity-80"
            style={{
              background:
                "linear-gradient(180deg, #f5a623 0%, #ff6a4d 28%, #e32299 52%, #8b5cf6 78%, #1d1621 100%)",
            }}
          />

          <div className="space-y-16">
            {CAFE_STORY.moments.map((m, i) => {
              const period = PERIODS[i];
              return (
                <div
                  key={period.label}
                  className="relative grid gap-8 pl-10 md:pl-14 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-14"
                >
                  {/* station dot on the rail */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-1.5 grid size-[21px] place-items-center rounded-full border-[2.5px] bg-paper-2"
                    style={{ borderColor: period.color }}
                  >
                    <span
                      className="size-[7px] rounded-full"
                      style={{ background: period.color }}
                    />
                  </span>

                  {/* the hour */}
                  <div>
                    <div className="flex items-baseline gap-3">
                      <p
                        aria-hidden
                        className="display text-[2rem] leading-none tabular-nums text-accent"
                      >
                        {period.time}
                      </p>
                      <span className="translate-y-[1px]">
                        <PeriodGlyph i={i} color={i === 2 ? "#5d636b" : period.color} />
                      </span>
                      <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-saffron">
                        {period.label}
                      </span>
                    </div>
                    <Reveal delay={0.05}>
                      <h3 className="display mt-4 text-[clamp(1.35rem,2.6vw,1.8rem)] leading-tight text-ink">
                        {m.lead}
                      </h3>
                      <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-faint">
                        On shift — {m.depts}
                      </p>
                      <p
                        className={clsx(
                          "mt-3 max-w-[58ch] text-pretty leading-relaxed text-ink-soft",
                          i === 0 && "dropcap"
                        )}
                      >
                        {m.body}
                      </p>
                    </Reveal>
                  </div>

                  {/* the period's artefact */}
                  <div data-cursor="scan" className="lg:w-[320px]">
                    <Reveal delay={0.12} y={20}>
                      {i === 0 && (
                        <WhatsAppMock messages={CAFE_STORY.mocks.morning} compact time="7:58" />
                      )}
                      {i === 1 && <ReviewCard />}
                      {i === 2 && (
                        <WhatsAppMock messages={CAFE_STORY.mocks.evening} compact time="21:30" />
                      )}
                    </Reveal>
                  </div>
                </div>
              );
            })}

            {/* terminus — the day, closed out */}
            <div className="relative pl-10 md:pl-14">
              <span
                aria-hidden
                className="absolute left-[3px] top-2 size-[15px] rotate-45 border-2 border-night bg-night"
              />
              <Reveal>
                <p className="max-w-2xl font-serif text-xl italic leading-relaxed text-ink">
                  {CAFE_STORY.close}
                </p>
                <ArrowLink href={CAFE_STORY.cta.href} className="mt-6">
                  {CAFE_STORY.cta.label}
                </ArrowLink>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
