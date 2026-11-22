"use client";

import {
  AICodingWorkflow,
  BentoFeatures,
  FAQ,
  FinalCTA,
  Hero,
  ScrollTransformation,
  TailwindSyntax,
} from "./components/landing/sections";
import RevealFooter from "./components/layout/RevealFooter";

export default function Home() {
  return (
    <>
      <main className="relative z-10 bg-background dark:bg-dark-background ">
        <Hero />

        <ScrollTransformation />

        <AICodingWorkflow />

        <BentoFeatures />

        <TailwindSyntax />

        <FinalCTA />

        <FAQ />
      </main>

      <RevealFooter />
    </>
  );
}
