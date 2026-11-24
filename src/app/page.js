import {
  WorkflowSection,
  CapabilitiesSection,
  UseCasesSection,
  FAQ,
  FinalCTA,
  Hero,
  ProductProof,
  ComponentDemo,
  TailwindSyntax,
  TestimonialsSection,
  PreservationSection,
} from "./components/landing/sections";
import RevealFooter from "./components/layout/RevealFooter";
import { PREVIEW_TESTIMONIAL_FIXTURES } from "./lib/testimonials/testimonial-preview-fixtures";

export default function Home() {
  const initialTestimonials =
    process.env.VERCEL_ENV === "preview" ? PREVIEW_TESTIMONIAL_FIXTURES : [];

  return (
    <>
      <main className="relative z-10 bg-background dark:bg-dark-background ">
        <Hero />

        <ProductProof />

        <ComponentDemo />

        <WorkflowSection />

        <CapabilitiesSection />

        <UseCasesSection />

        <TailwindSyntax />
        <PreservationSection />
        <TestimonialsSection initialItems={initialTestimonials} />

        <FAQ />

        <FinalCTA />
      </main>

      <RevealFooter />
    </>
  );
}
