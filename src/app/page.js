"use client";

import {
  WorkflowSection,
  CapabilitiesSection,
  FAQ,
  FinalCTA,
  Hero,
  ProductProof,
  ComponentDemo,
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

        <ComponentDemo />

        <WorkflowSection />

        <CapabilitiesSection />

        <TailwindSyntax />
        <TestimonialsSection />

        <FinalCTA />

        <FAQ />
      </main>

      <RevealFooter />
    </>
  );
}
