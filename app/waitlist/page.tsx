import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Container } from "@/components/ui/atoms";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/Button";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { WAITLIST } from "@/content/waitlist";

export const metadata: Metadata = {
  title: "Waitlist",
  description:
    "Be one of Equator's first fifty design partners — founder-led onboarding, launch pricing locked for a year, and a direct line to the team.",
};

export default function WaitlistPage() {
  return (
    <>
      <PageHero route="WAITLIST" eyebrow="Waitlist" h1={WAITLIST.h1} sub={WAITLIST.sub}>
        <Reveal delay={0.22}>
          <div className="mt-8 flex justify-center">
            <WhatsAppButton source="waitlist-hero" />
          </div>
        </Reveal>
      </PageHero>
      <section className="pb-20 md:pb-28">
        <Container size="narrow">
          <Reveal y={20}>
            <div className="relative mx-auto max-w-xl">
              <WaitlistForm />
              {/* Ticket side tab — editorial rail in the container margin, lg+ */}
              <div
                aria-hidden
                className="absolute inset-y-0 left-full ml-4 hidden border-l border-dashed border-line-strong pl-5 lg:flex"
              >
                <span className="label-vertical whitespace-nowrap text-faint">
                  {WAITLIST.ticket.rail}
                </span>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
