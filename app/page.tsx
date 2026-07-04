import HomeHero from "@/components/home/HomeHero";
import MumbaiStory from "@/components/home/MumbaiStory";
import WhatIs from "@/components/home/WhatIs";
import AgentCity from "@/components/home/AgentCity";
import TechStack from "@/components/home/TechStack";
import Steps from "@/components/home/Steps";
import CafeStory from "@/components/home/CafeStory";
import Comparison from "@/components/home/Comparison";
import CTABand from "@/components/CTABand";

export default function Page() {
  return (
    <>
      <HomeHero />
      <MumbaiStory />
      <WhatIs />
      <AgentCity />
      <TechStack />
      <Steps />
      <CafeStory />
      <Comparison />
      <CTABand source="home" />
    </>
  );
}
