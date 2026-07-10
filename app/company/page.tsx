import type { Metadata } from "next";
import clsx from "clsx";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Compass01Icon,
  Settings01Icon,
  Megaphone01Icon,
  PaintBrush01Icon,
  QuillWrite01Icon,
  Linkedin01Icon,
} from "@hugeicons/core-free-icons";
import type { TeamGlyph } from "@/content/team";
import CTABand from "@/components/CTABand";
import PageHero from "@/components/PageHero";
import { Container, Section, Eyebrow, FigCaption } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY } from "@/content/company";
import { SITE, SOCIALS } from "@/content/site";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Equator exists so the machinery of growth reaches India's sixty million small businesses. Augmentation first, autonomy earned. Built in Mumbai.",
};

/* each officer's pass wears the glyph of their charge */
const ROLE_GLYPHS: Record<TeamGlyph, typeof Compass01Icon> = {
  compass: Compass01Icon, // Chief Executive — sets the heading
  cog: Settings01Icon, // Chief Operating — keeps the machinery turning
  megaphone: Megaphone01Icon, // Chief Marketing
  brush: PaintBrush01Icon, // Chief Creative
  quill: QuillWrite01Icon, // Chief Content
};

export default function CompanyPage() {
  return (
    <>
      <PageHero route="COMPANY" h1={COMPANY.h1} />

      {/* Manifesto — a letter, set like one: drop cap, sticky margin
          rail, thesis pulled out as a didone line, drawn signature. */}
      <section className="relative overflow-hidden bg-paper pb-16 md:pb-24">
        <Container>
          <div className="lg:grid lg:grid-cols-[9rem_1fr] lg:gap-10">
            <div className="hidden h-fit flex-col items-center gap-5 lg:sticky lg:top-32 lg:flex">
              <span className="label-vertical text-faint">
                A letter from the Equator team — Mumbai
              </span>
              <span aria-hidden className="h-24 w-px bg-line" />
            </div>

            <div className="max-w-3xl">
              <div className="space-y-7">
                {COMPANY.manifesto.map((p, i) => (
                  <Reveal key={i} delay={i * 0.04}>
                    <p
                      className={clsx(
                        "text-pretty text-lg leading-[1.75] text-ink-soft md:text-xl",
                        i === 0 && "dropcap"
                      )}
                    >
                      {p}
                    </p>
                  </Reveal>
                ))}
              </div>

              {/* the thesis, pulled out of the running text */}
              <Reveal>
                <p className="display-fashion my-8 text-[clamp(1.6rem,3.5vw,2.4rem)] italic text-ink">
                  {COMPANY.thesis}
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="text-pretty text-lg leading-[1.75] text-ink-soft md:text-xl">
                  {COMPANY.manifestoClose}
                </p>
              </Reveal>

              {/* signature */}
              <Reveal delay={0.12}>
                <div className="mt-10">
                  <p
                    className="text-2xl italic text-ink"
                    style={{ fontFamily: "var(--font-fashion)" }}
                  >
                    — Equator
                  </p>
                  <svg
                    width="120"
                    height="12"
                    viewBox="0 0 120 12"
                    fill="none"
                    aria-hidden
                    className="mt-1"
                  >
                    {/* pathLength matches .draw-check's dasharray (42) so
                        the stroke hides fully, then draws in one pass */}
                    <path
                      d="M2 8c22-5 42 3 62-2 18-4.5 36-2 54-1"
                      stroke="var(--color-saffron)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      pathLength={42}
                      className="draw-check"
                    />
                  </svg>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <FigCaption align="left" className="mt-12 border-t border-line pt-6">
                  {COMPANY.monoLine}
                </FigCaption>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Principles — a ruled ledger, article by article */}
      <Section tone="paper-2">
        <Container>
          <Reveal>
            <Eyebrow>Principles</Eyebrow>
          </Reveal>
          <div className="mt-8 border-t-2 border-ink/80">
            {COMPANY.principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="group grid grid-cols-[3.6rem_1fr] items-start gap-x-4 gap-y-1.5 border-b border-line py-6 pr-4 transition-colors duration-300 hover:bg-paper md:grid-cols-[5.5rem_16rem_1fr] md:items-baseline md:gap-x-6">
                  {/* ghost numeral — inks in on hover */}
                  <span aria-hidden className="display relative block select-none text-[3.2rem] leading-[0.9] md:text-[4rem]">
                    <span className="text-outline-paper transition-opacity duration-500 group-hover:opacity-0">
                      0{i + 1}
                    </span>
                    <span className="absolute inset-0 text-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      0{i + 1}
                    </span>
                  </span>
                  <h2 className="display flex items-baseline gap-3 pt-2 text-[1.4rem] leading-tight text-ink md:pt-0">
                    <span
                      aria-hidden
                      className="bg-sunset size-2 shrink-0 rotate-45 self-center transition-transform duration-500 group-hover:rotate-[225deg]"
                    />
                    {p.title}
                  </h2>
                  <div className="col-start-2 md:col-start-3">
                    <p className="max-w-[52ch] text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
                    <span className="mt-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.2em] text-faint">
                      Principle 0{i + 1} — non-negotiable
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Team + careers */}
      <Section>
        <Container size="narrow">
          <Reveal>
            <Eyebrow>Team</Eyebrow>
            <h2 className="display mt-5 text-[clamp(1.9rem,4.5vw,3rem)]">
              {COMPANY.teamHeading}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {COMPANY.team.map((m, i) => (
              <Reveal key={`${m.name}-${i}`} delay={i * 0.08}>
                {/* staff pass — same hardware as the agents'. The whole
                    card is the member's LinkedIn link. */}
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} on LinkedIn`}
                  className="group card card-brutal card-sheen relative block overflow-hidden"
                >
                  <span aria-hidden className="bg-sunset absolute inset-x-0 top-0 h-[3px] opacity-80" />
                  <div className="flex items-center justify-between border-b border-dashed border-line px-5 pb-2.5 pt-4">
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-faint">
                      Equator · Leadership
                    </span>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-accent">
                      EQ-0{i + 1}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 p-5">
                    <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-night text-gold">
                      <HugeiconsIcon
                        icon={ROLE_GLYPHS[m.glyph]}
                        size={22}
                        strokeWidth={1.6}
                        aria-hidden
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-ink">{m.name}</p>
                      <p className="text-sm text-muted">{m.role}</p>
                    </div>
                    <HugeiconsIcon
                      icon={Linkedin01Icon}
                      size={18}
                      strokeWidth={1.6}
                      aria-hidden
                      className="ml-auto shrink-0 text-faint transition-colors duration-300 group-hover:text-accent"
                    />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-12 border-l-2 border-saffron pl-5 leading-relaxed text-muted">
              We hire people who&apos;ve watched a small business fight to grow. Write to us:{" "}
              <a
                href={`mailto:${SITE.careersEmail}`}
                className="font-medium text-accent-deep underline-offset-4 hover:underline"
              >
                {SITE.careersEmail}
              </a>
            </p>
          </Reveal>
          {/* every way to reach us, in one row — same sources as the footer */}
          <Reveal delay={0.26}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">
                Find us
              </span>
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-medium text-accent-deep underline-offset-4 hover:underline"
              >
                {SITE.contactEmail}
              </a>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted transition-colors hover:text-ink"
                >
                  <span className="link-draw">{s.label}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTABand source="company" h2={COMPANY.cta.h2} sub={COMPANY.cta.sub} />
    </>
  );
}
