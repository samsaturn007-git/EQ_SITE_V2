import clsx from "clsx";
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
  { time: "08:00", label: "Morning", color: "#f5b942" },
  { time: "14:00", label: "Afternoon", color: "#d97b29" },
  { time: "21:30", label: "Evening", color: "#131d33" },
] as const;

/* small sky glyphs — sunrise, high sun, moon */
function PeriodGlyph({ i, color }: { i: number; color: string }) {
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const glyphs = [
    // sunrise over a line
    <svg key="0" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path d="M4 17h16M8 17a4 4 0 0 1 8 0" {...common} />
      <path d="M12 8V5M6.5 10.5 5 9M17.5 10.5 19 9" {...common} />
    </svg>,
    // full sun
    <svg key="1" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <circle cx="12" cy="12" r="4" {...common} />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" {...common} />
    </svg>,
    // crescent
    <svg key="2" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" {...common} />
    </svg>,
  ];
  return glyphs[i];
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
        <span aria-hidden className="size-1.5 shrink-0 animate-pulse rounded-full bg-accent" />
        <span className="text-[0.78rem] font-medium text-muted">{r.drafted}</span>
      </div>
    </div>
  );
}

export default function CafeStory() {
  return (
    <Section tone="paper-2">
      <Container>
        <StationHead label="A day with Equator" glyph="chai" meta="BOMBAY, 24H" />
        <div className="relative mt-10">
          <Heading
            eyebrow="A day with Equator"
            title={CAFE_STORY.h2}
            className="relative z-10"
          />
        </div>

        <div className="relative mt-14">
          {/* the day-rail: dawn gold → saffron noon → night */}
          <span
            aria-hidden
            className="absolute bottom-10 left-[9px] top-2 w-[3px] rounded-full opacity-80"
            style={{
              background:
                "linear-gradient(180deg, #f5b942 0%, #d97b29 42%, #e05033 66%, #131d33 100%)",
            }}
          />

          <div className="space-y-16">
            {CAFE_STORY.paragraphs.map((p, i) => {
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
                    </div>
                    <p className="mt-1.5 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-saffron">
                      {period.label}
                    </p>
                    <Reveal delay={0.05}>
                      <p
                        className={clsx(
                          "mt-3 max-w-[58ch] text-pretty leading-relaxed text-ink-soft",
                          i === 0 && "dropcap"
                        )}
                      >
                        {p.replace(/^(Morning|Afternoon|Evening):\s*/, "")}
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
