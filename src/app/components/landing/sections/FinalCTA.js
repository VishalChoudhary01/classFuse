"use client";

import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight } from "react-icons/fi";
import SectionTitle from "../../presentation/SectionTitle";

const steps = [
  {
    number: "01",
    label: "PASTE",
    title: "Your complete component",
    description: "Bring the JSX or TSX source you want to format.",
  },
  {
    number: "02",
    label: "CHOOSE",
    title: "The matching parser",
    description: "Select JSX or TSX for your source file.",
  },
  {
    number: "03",
    label: "FORMAT",
    title: "Review the cleaned source",
    description: "Format the component with optional Tailwind controls.",
  },
  {
    number: "04",
    label: "USE",
    title: "Copy and get back to building",
    description: "Take the formatted source into your project.",
  },
];

const EASE = [0.22, 1, 0.36, 1];

export default function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      aria-labelledby="final-cta-heading"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-[12%] size-[500px] rounded-full bg-brand-lime/[0.025] blur-[160px] dark:bg-brand-lime/[0.018]"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <SectionTitle title="Ready when you are" titleNum="09" />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.52, ease: EASE }}
          className="relative mt-8 grid overflow-hidden rounded-[12px] border border-border bg-surface-subtle/55 dark:border-dark-border dark:bg-dark-surface/45 lg:mt-10 lg:grid-cols-[1.08fr_0.92fr]"
        >
          <div className="relative flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12 xl:p-14">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-brand-text-green dark:text-brand-lime">
              JSX / TSX COMPONENT FORMATTER
            </span>

            <motion.h2
              id="final-cta-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: reduceMotion ? 0 : 0.48,
                delay: reduceMotion ? 0 : 0.06,
                ease: EASE,
              }}
              className="mt-4 max-w-[620px] text-balance text-[clamp(2.15rem,4.1vw,4rem)] font-semibold leading-[1.01] tracking-[-0.06em] text-foreground dark:text-dark-foreground"
            >
              Give your next component a cleaner finish.
            </motion.h2>

            <p className="mt-5 max-w-[540px] text-[13px] leading-[1.9] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px]">
              Bring your complete JSX or TSX source. ClassFuse formats the
              component and cleans supported Tailwind class values while
              keeping your component logic intact.
            </p>

            <motion.a
              href="/tool"
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.16, ease: EASE }}
              className="group mt-7 inline-flex min-h-11 items-center justify-center gap-3 rounded-[8px] border border-brand-green/70 bg-brand-green px-5 py-3 text-[12px] font-semibold text-[#0B1609] outline-none transition-[background-color,border-color] duration-200 hover:border-brand-lime hover:bg-brand-lime focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-brand-green/60 dark:bg-brand-green dark:text-[#0B1609] dark:hover:border-brand-lime dark:hover:bg-brand-lime dark:focus-visible:ring-brand-lime"
            >
              <span>Format a component</span>
              <FiArrowRight className="text-[14px] transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <p className="mt-3 text-[11px] leading-5 text-foreground-subtle dark:text-dark-foreground-subtle">
              Sign in to open your formatter workspace.
            </p>
          </div>

          <div className="relative border-t border-border bg-background/45 p-6 dark:border-dark-border dark:bg-dark-background/35 sm:p-8 lg:border-l lg:border-t-0 lg:p-9 xl:p-11">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-foreground-subtle dark:text-dark-foreground-subtle">
                THE FLOW
              </p>
              <span className="font-mono text-[9px] text-foreground-subtle/70 dark:text-dark-foreground-subtle/70">
                4 STEPS
              </span>
            </div>

            <div className="relative mt-6">
              <div
                aria-hidden="true"
                className="absolute bottom-5 left-[15px] top-5 w-px bg-border dark:bg-dark-border"
              />

              <div className="relative space-y-5 sm:space-y-6">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.number}
                    initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.38,
                      delay: reduceMotion ? 0 : 0.08 + index * 0.055,
                      ease: EASE,
                    }}
                    className="relative grid grid-cols-[32px_minmax(0,1fr)] items-start gap-3"
                  >
                    <span className="relative z-10 flex size-8 items-center justify-center rounded-[7px] border border-brand-lime/25 bg-background font-mono text-[9px] font-semibold tabular-nums text-brand-text-green dark:border-brand-lime/20 dark:bg-dark-surface dark:text-brand-lime">
                      {step.number}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.13em] text-foreground-subtle dark:text-dark-foreground-subtle">
                        {step.label}
                      </p>
                      <h3 className="mt-1 text-[13px] font-semibold tracking-[-0.02em] text-foreground dark:text-dark-foreground sm:text-[14px]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-[1.75] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12px]">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <p className="mt-7 border-t border-border pt-4 text-[10px] leading-[1.75] text-foreground-subtle dark:border-dark-border dark:text-dark-foreground-subtle sm:text-[11px]">
              Tailwind ordering is optional. Duplicate and conflict cleanup is
              available with ordering.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
