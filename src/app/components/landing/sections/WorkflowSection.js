"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import {
  CopyIcon,
  FileCodeIcon,
  GitBranchIcon,
  SlidersHorizontalIcon,
} from "@animateicons/react/lucide";

import SectionTitle from "../../presentation/SectionTitle";

const steps = [
  {
    number: "01",
    title: "Paste the component",
    description:
      "Bring the complete JSX or TSX source into the input editor.",
    Icon: FileCodeIcon,
  },
  {
    number: "02",
    title: "Choose the parser",
    description: "Select JSX or TSX to match the source you are formatting.",
    Icon: GitBranchIcon,
  },
  {
    number: "03",
    title: "Format your way",
    description:
      "Clean the source, then enable Tailwind ordering or duplicate cleanup when needed.",
    Icon: SlidersHorizontalIcon,
  },
  {
    number: "04",
    title: "Review and use",
    description:
      "Open the signed-in formatter workspace, inspect the result and copy it. Your saved history stays available in your account.",
    Icon: CopyIcon,
  },
];

const EASE = [0.22, 1, 0.36, 1];

function WorkflowStep({ step, index, reduceMotion }) {
  const { ref, triggerProps } = useIconHover();
  const Icon = step.Icon;

  return (
    <motion.article
      {...triggerProps}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: reduceMotion ? 0 : 0.48,
        delay: reduceMotion ? 0 : index * 0.09,
        ease: EASE,
      }}
      className="group relative min-w-0"
    >
      <div className="relative z-10 mb-6 flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-[7px] border border-brand-lime/30 bg-background font-mono text-[10px] font-semibold tracking-[0.08em] text-brand-text-green transition-colors duration-300 group-hover:border-brand-lime/70 group-hover:bg-brand-lime/[0.09] dark:border-brand-lime/25 dark:bg-dark-background dark:text-brand-lime dark:group-hover:bg-brand-lime/[0.1]">
          {step.number}
        </span>

        <span className="flex size-10 items-center justify-center text-brand-text-green transition-colors duration-300 group-hover:text-brand-green dark:text-brand-lime dark:group-hover:text-[#d7ee91]">
          <Icon
            ref={ref}
            size={21}
            duration={0.82}
            aria-hidden="true"
          />
        </span>
      </div>

      <h3 className="text-[15px] font-semibold tracking-[-0.025em] text-foreground dark:text-dark-foreground sm:text-[16px]">
        {step.title}
      </h3>

      <p className="mt-2 max-w-[280px] text-[12px] leading-[1.8] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12.5px]">
        {step.description}
      </p>

      <div
        aria-hidden="true"
        className="mt-6 h-px w-9 bg-border transition-[width,background-color] duration-300 group-hover:w-14 group-hover:bg-brand-lime/70 dark:bg-dark-border"
      />
    </motion.article>
  );
}

export default function WorkflowSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="relative isolate overflow-hidden border-b border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.018] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:72px_72px] text-foreground dark:opacity-[0.025] dark:text-dark-foreground"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:mb-16 lg:grid-cols-[0.9fr_0.8fr] lg:items-end lg:gap-16">
          <div className="max-w-[680px]">
            <SectionTitle titleNum="03" title="The workflow" />

            <motion.h2
              id="workflow-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{
                duration: reduceMotion ? 0 : 0.58,
                ease: EASE,
              }}
              className="mt-6 text-balance text-[clamp(2.25rem,4vw,3.8rem)] font-semibold leading-[1.01] tracking-[-0.055em] text-foreground dark:text-dark-foreground"
            >
              From source to
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">
                ready-to-use code.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{
              duration: reduceMotion ? 0 : 0.54,
              delay: reduceMotion ? 0 : 0.08,
              ease: EASE,
            }}
            className="max-w-[470px] pb-1 text-[13px] leading-[1.85] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px]"
          >
            No setup ritual. Paste the component, choose its parser, decide how
            you want Tailwind utilities handled, then review the result.
          </motion.p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 top-5 h-[calc(100%-2.5rem)] w-px bg-border dark:bg-dark-border sm:hidden"
          >
            <motion.div
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 1.05,
                ease: EASE,
              }}
              className="h-full w-full origin-top bg-brand-lime/75"
            />
          </div>

          <div className="relative grid grid-cols-1 gap-8 pl-0 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 sm:pl-0 xl:grid-cols-4 xl:gap-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-border dark:bg-dark-border xl:block"
            >
              <motion.div
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.05,
                  ease: EASE,
                }}
                className="h-full w-full origin-left bg-brand-lime/75"
              />
            </div>

            {steps.map((step, index) => (
              <div key={step.number} className="relative min-w-0 pl-16 sm:pl-0">
                <WorkflowStep
                  step={step}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            delay: reduceMotion ? 0 : 0.25,
            ease: EASE,
          }}
          className="mt-12 flex flex-col gap-2 border-t border-border pt-5 dark:border-dark-border sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[12px] font-medium text-foreground dark:text-dark-foreground">
            Your source stays yours. ClassFuse formats it for review.
          </p>
          <p className="font-mono text-[9px] tracking-[0.04em] text-foreground-subtle dark:text-dark-foreground-subtle">
            JSX / TSX · Tailwind-aware · Behavior preserved
          </p>
        </motion.div>
      </div>
    </section>
  );
}
