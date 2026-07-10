import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import NightTicker from "@/components/NightTicker";
import PacksIndex from "@/components/industries/PacksIndex";
import { Container, FigCaption } from "@/components/ui/atoms";
import {
  IND_HERO,
  IND_FOOTNOTE,
  INDUSTRIES_TICKER,
  INDUSTRIES_CTA,
} from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry packs for restaurants, retail, clinics, coaching, salons, real estate, hotels, auto, D2C and manufacturing — Equator's shared engine, tuned to your channels, KPIs and customers.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero route="INDUSTRIES" eyebrow="Industries" h1={IND_HERO.h1} sub={IND_HERO.sub} />
      <section className="pb-16 md:pb-24">
        <Container>
          <PacksIndex />
          <FigCaption className="mt-10">{IND_FOOTNOTE}</FigCaption>
        </Container>
      </section>
      <NightTicker phrases={INDUSTRIES_TICKER.phrases} label={INDUSTRIES_TICKER.label} />
      <CTABand source="industries" h2={INDUSTRIES_CTA.h2} sub={INDUSTRIES_CTA.sub} />
    </>
  );
}
