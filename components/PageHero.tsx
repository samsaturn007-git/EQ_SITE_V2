import { ReactNode } from "react";
import clsx from "clsx";
import { Container, Eyebrow, RailTrack } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Shared sub-page hero — a station entrance. Pass `route` ("COMPANY") to
 * get the enamel station board + LED indicator up top and the closing
 * rail track (with the miniature local crossing); without it it degrades
 * to the plain eyebrow + h1 + lede block, so existing callers keep
 * working unchanged.
 */
export default function PageHero({
  eyebrow,
  h1,
  sub,
  route,
  children,
}: {
  eyebrow?: string;
  h1: string;
  sub?: string;
  /** Route slug for the masthead station board, e.g. "COMPANY". */
  route?: string;
  children?: ReactNode;
}) {
  const rails = Boolean(route);

  return (
    <section className="relative overflow-hidden bg-paper pb-12 pt-32 md:pb-16 md:pt-44">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-dots opacity-40 mask-fade-b" />
      <Container className="relative">
        <div className="relative z-10">
          {/* top rail — station board + LED destination indicator */}
          {rails && (
            <Reveal>
              <div className="flex items-center justify-between gap-4">
                <span className="stn-board">{route}</span>
                <span className="led-indicator hidden sm:inline-flex">
                  BOMBAY · 19.07°N
                </span>
              </div>
            </Reveal>
          )}

          <div className={clsx("max-w-3xl", rails && "mt-10 md:mt-14")}>
            {/* the station board already names the route — only show the
                eyebrow on board-less heroes */}
            {eyebrow && !rails && (
              <Reveal>
                <Eyebrow tone="saffron">{eyebrow}</Eyebrow>
              </Reveal>
            )}
            <Reveal delay={0.08}>
              <h1
                className={clsx(
                  "display text-balance text-[clamp(2.2rem,5.5vw,3.75rem)]",
                  eyebrow && !rails && "mt-6"
                )}
              >
                {h1}
              </h1>
            </Reveal>
            {sub && (
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
                  {sub}
                </p>
              </Reveal>
            )}
            {children}
          </div>

          {/* bottom rail — the line leaves the station */}
          {rails && <RailTrack delay={5} className="relative mt-12 md:mt-16" />}
        </div>
      </Container>
    </section>
  );
}
