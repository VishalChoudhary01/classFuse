"use client";

import {
  AICodingWorkflow,
  BentoFeatures,
  FAQ,
  FinalCTA,
  Hero,
  ProductProof,
  ScrollTransformation,
  TailwindSyntax,
  TestimonialsSection,
} from "./components/landing/sections";
import RevealFooter from "./components/layout/RevealFooter";

export default function Home() {
  return (
    <>
      <main className="relative z-10 bg-background dark:bg-dark-background ">
        <Hero />

        <ProductProof />

        <ScrollTransformation />

        <AICodingWorkflow />

        <BentoFeatures />

        <TailwindSyntax />
        <TestimonialsSection />

        <FinalCTA />

        <FAQ />
      </main>

      <RevealFooter />
    </>
  );
}
