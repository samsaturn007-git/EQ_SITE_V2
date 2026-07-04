import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PricingCards from "@/components/pricing/PricingCards";
import UsageEstimator from "@/components/pricing/UsageEstimator";
import FAQAccordion from "@/components/pricing/FAQAccordion";
import NightTicker from "@/components/NightTicker";
import CTABand from "@/components/CTABand";
import { PRICING_HERO, FAQ, PRICING_TICKER, PRICING_CTA } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "A predictable platform fee plus usage credits for the work your agents perform. Launch pricing from ₹5,000/month. No lock-in, cancel monthly.",
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSONLD) }}
      />
      <PageHero
        eyebrow="Pricing"
        h1={PRICING_HERO.h1}
        sub={PRICING_HERO.sub}
        route="PRICING"
      />
      <div className="pb-16 md:pb-24">
        <PricingCards />
      </div>
      <UsageEstimator />
      <FAQAccordion />
      <NightTicker phrases={PRICING_TICKER.phrases} label={PRICING_TICKER.label} />
      <CTABand source="pricing" h2={PRICING_CTA.h2} sub={PRICING_CTA.sub} />
    </>
  );
}
