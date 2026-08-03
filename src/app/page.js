"use client";

import {
  Hero,
  ScrollTransformation,
  AICodingWorkflow,
  BentoFeatures,
  TailwindSyntax,
  FinalCTA,
  FAQ,
} from "./components/landing/sections";
import RevealFooter from "./components/layout/RevealFooter";

export default function Home() {
  return (
    <>
      

      <main
        className="
                    relative
                    z-10

                    bg-background
                    dark:bg-dark-background
                "
      >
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