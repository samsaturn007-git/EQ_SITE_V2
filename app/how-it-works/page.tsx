import type { Metadata } from "next";
import type { CSSProperties } from "react";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import NightTicker from "@/components/NightTicker";
import {
  StationHead,
  Container,
  FigCaption,
  Section,
} from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppMock } from "@/components/mocks/WhatsAppMock";
import { OrgBrainFig } from "@/components/hiw/OrgBrainFig";
import { ReasoningFig } from "@/components/hiw/ReasoningFig";
import { LoopLedgerFig } from "@/components/hiw/LoopLedgerFig";
import {
  HIW_HERO,
  KNOWLEDGE,
  REASONING,
  HANDS,
  LOOP,
  GUARDRAILS,
  HIW_TICKER,
  HIW_CTA,
} from "@/content/how-it-works";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Equator's architecture in plain language: a private knowledge layer, the right model for each job, your tools as hands — and an honest note on what AI agents can and can't yet do.",
};

/* Shared chapter headline — the sibling pages' Heading scale, with the
   architecture verbs (learns → thinks → acts) carrying the didone accent. */
const H2 = "display relative z-10 max-w-2xl text-balance text-[clamp(1.9rem,4.5vw,3.25rem)]";

/* The line's stations, in running order — anchors for the hero route map. */
const CHAPTERS = [
  { id: "knowledge", label: "The knowledge layer" },
  { id: "reasoning", label: "Reasoning" },
  { id: "hands", label: "Hands" },
  { id: "loop", label: "The loop" },
  { id: "guardrails", label: "Guardrails" },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <PageHero route="HOW IT WORKS" eyebrow="How it works" h1={HIW_HERO.h1} sub={HIW_HERO.sub}>
        <nav aria-label="Chapters" className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
          {CHAPTERS.map((c, i) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="group flex items-baseline gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
            >
              <span className="text-accent">0{i + 1}</span>
              <span className="border-b border-dotted border-line-strong pb-0.5 transition-colors group-hover:border-accent">
                {c.label}
              </span>
            </a>
          ))}
        </nav>
      </PageHero>

      {/* The knowledge layer */}
      <Section id="knowledge">
        <Container>
          <StationHead label="The knowledge layer" glyph="graph" meta="THE ORG BRAIN" />
          <div className="relative mt-10">
            {/* KNOWLEDGE.h2, split so "learns" carries the didone accent */}
            <h2 className={H2}>
              First, Equator <span className="word-fashion text-sunset-grad">learns</span> your
              business inside out.
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
              {KNOWLEDGE.body}
            </p>
          </Reveal>
          <Reveal delay={0.15} y={24}>
            <div className="mt-14">
              <OrgBrainFig />
              <FigCaption className="mt-6">{KNOWLEDGE.figCaption}</FigCaption>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Reasoning */}
      <Section id="reasoning" tone="paper-2">
        <Container>
          <StationHead label="Reasoning" glyph="bulb" meta="PLAN · RETRIEVE · ACT · OBSERVE" />
          <div className="relative mt-10">
            {/* REASONING.h2, split so "thinks" carries the didone accent */}
            <h2 className={H2}>
              Then it <span className="word-fashion text-sunset-grad">thinks</span> — with the
              right brain for each job.
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
              {REASONING.body}
            </p>
          </Reveal>
          {/* the routing switchyard + the loop every agent walks */}
          <Reveal delay={0.15} y={24}>
            <div className="mt-14">
              <ReasoningFig />
              <FigCaption className="mt-6">
                Routine work rides the fast lane; judgment escalates. The routing is the economics.
              </FigCaption>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Hands */}
      <Section id="hands">
        <Container>
          <StationHead label="Hands" glyph="plug" meta="APIS · BRIDGE · CSV" />
          <div className="relative mt-10">
            {/* HANDS.h2, split so "acts" carries the didone accent */}
            <h2 className={H2}>
              Then it <span className="word-fashion text-sunset-grad">acts</span> — on the tools
              you already trust.
            </h2>
          </div>
          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <Reveal>
              <div>
                <div className="card card-brutal overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-line bg-paper-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
                        <th className="px-5 py-3 font-medium">Tier</th>
                        <th className="hidden px-5 py-3 font-medium sm:table-cell">Tools</th>
                        <th className="px-5 py-3 font-medium">How Equator operates it</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line bg-card">
                      {HANDS.tiers.map((t) => (
                        <tr key={t.tier} className="align-top">
                          <td className="px-5 py-4 font-medium text-ink">{t.tier}</td>
                          <td className="hidden px-5 py-4 text-muted sm:table-cell">{t.tools}</td>
                          <td className="px-5 py-4 leading-relaxed text-ink-soft">{t.how}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <FigCaption align="left" className="mt-4">
                  Three tiers of tools, one operator.
                </FigCaption>
              </div>
            </Reveal>
            <Reveal delay={0.15} y={24}>
              <div className="flex justify-center lg:justify-end">
                <WhatsAppMock messages={HANDS.mock} compact time="12:05" />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* The loop */}
      <Section id="loop" tone="paper-2">
        <Container>
          <StationHead label="The loop" glyph="loop" meta="EVERY ACTION LOGGED" />
          <div className="relative mt-10">
            <h2 className={H2}>{LOOP.h2}</h2>
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
              {LOOP.body}
            </p>
          </Reveal>
          <Reveal delay={0.15} y={24}>
            <div className="mt-14">
              <LoopLedgerFig />
              <FigCaption className="mt-6">
                One day on the outcome ledger — every action, its result, and your edits as signal.
              </FigCaption>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Guardrails — the trust weapon; do not soften. */}
      <Section id="guardrails">
        <Container>
          <StationHead label="Guardrails" glyph="shield" meta="THE HONEST NOTE" />
          <div className="relative mx-auto mt-10 max-w-3xl text-center">
            <h2 className="display relative z-10 text-balance text-[clamp(1.9rem,4.5vw,3.25rem)]">
              {GUARDRAILS.h2}
            </h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 md:gap-5">
            {GUARDRAILS.bullets.map((b, i) => (
              <Reveal key={i} delay={i * 0.07}>
                {/* each rule is a signal post: numbered plate + breathing lamp */}
                <div className="card card-brutal relative h-full p-6 pt-5">
                  <div className="mb-3.5 flex items-center justify-between border-b border-dashed border-line pb-3">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-faint">
                      Rule 0{i + 1}
                    </span>
                    <span
                      aria-hidden
                      className="size-2 rounded-full"
                      style={{
                        background: i % 2 === 0 ? "var(--color-gold)" : "var(--color-success)",
                        boxShadow: `0 0 8px ${i % 2 === 0 ? "rgba(245,185,66,0.8)" : "rgba(47,125,79,0.6)"}`,
                        animation: "signal-breathe 3.2s ease-in-out infinite",
                        animationDelay: `${i * 0.8}s`,
                      }}
                    />
                  </div>
                  <p className="relative leading-relaxed text-ink-soft">{b}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {/* the second bullet, restated as a rubber stamp */}
          <Reveal delay={0.28}>
            <div className="mt-12 flex justify-center">
              <span className="stamp" style={{ "--stamp-r": "-6deg" } as CSSProperties}>
                Autonomy
                <br />
                is earned
              </span>
            </div>
          </Reveal>
        </Container>
      </Section>

      <NightTicker phrases={HIW_TICKER.phrases} label={HIW_TICKER.label} />
      <CTABand source="how-it-works" h2={HIW_CTA.h2} sub={HIW_CTA.sub} />
    </>
  );
}
