"use client";

import { motion, useReducedMotion } from "motion/react";
import { FiCode, FiGitBranch, FiLayers, FiShield } from "react-icons/fi";

import SectionTitle from "../../presentation/SectionTitle";

const proofPoints = [
  {
    number: "01",
    title: "Whole source",
    description:
      "Format imports, component layout and JSX structure together—not just a detached class string.",
    Icon: FiCode,
  },
  {
    number: "02",
    title: "JSX or TSX",
    description:
      "Choose the parser that matches the component you are formatting.",
    Icon: FiGitBranch,
  },
  {
    number: "03",
    title: "Tailwind-aware",
    description:
      "Normalize supported static class values and optionally apply Tailwind ordering.",
    Icon: FiLayers,
  },
  {
    number: "04",
    title: "Behavior stays yours",
    description:
      "Keep hooks, props, handlers, dynamic expressions and Motion configuration intact.",
    Icon: FiShield,
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function ProductProof() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="product-proof"
      aria-labelledby="product-proof-heading"
      className="relative isolate overflow-hidden border-y border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-lime/45 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end lg:gap-16">
          <div className="max-w-[540px]">
            <SectionTitle titleNum="01" title="Beyond class strings" />

            <motion.h2
              id="product-proof-heading"
              initial={false}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.65 }}
              transition={{ duration: 0.58, ease }}
              className="mt-7 text-balance text-[clamp(2rem,3.7vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-foreground dark:text-dark-foreground"
            >
              Not another
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">
                class-string cleaner.
              </span>
            </motion.h2>

            <motion.p
              initial={false}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.65 }}
              transition={{ duration: 0.58, delay: 0.08, ease }}
              className="mt-5 max-w-[470px] text-[13px] leading-[1.8] text-foreground-muted dark:text-dark-foreground-muted sm:text-[15px]"
            >
              ClassFuse works with the component around the classes. Paste a
              complete JSX or TSX component, choose the parser, and format the
              source in one pass.
            </motion.p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-border dark:bg-dark-border"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
              {proofPoints.map(({ number, title, description, Icon }, index) => (
                <motion.article
                  key={number}
                  initial={false}
                  whileInView={
                    shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.48,
                    delay: shouldReduceMotion ? 0 : index * 0.085,
                    ease,
                  }}
                  className="group relative flex min-h-[176px] flex-col border-b border-border py-5 last:border-b-0 dark:border-dark-border sm:min-h-[190px] sm:px-5 sm:py-6 sm:odd:border-r sm:even:border-r-0 xl:border-b-0 xl:border-r xl:px-4 xl:first:pl-0 xl:last:border-r-0 xl:last:pr-0"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-foreground-subtle dark:text-dark-foreground-subtle">
                      {number}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="text-[17px] text-brand-lime transition-transform duration-300 group-hover:-translate-y-0.5"
                    />
                  </div>

                  <h3 className="text-[15px] font-semibold tracking-[-0.025em] text-foreground dark:text-dark-foreground">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-[250px] text-[11px] leading-[1.75] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12px]">
                    {description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-1 h-px w-full bg-linear-to-r from-brand-lime/35 via-border to-transparent dark:via-dark-border"
        />
      </div>
    </section>
  );
}
