"use client";

import { motion } from "motion/react";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import { useContext } from "react";
import FeatureMicrocopy from "@/app/components/landing/sections/HeroSection/FeatureMicrocopy";
import HeroParserVisual from "@/app/components/landing/sections/HeroSection/HeroParserVisual";
import CTALinkButton from "@/app/components/UI/CTALinkButton";
import { TransitionContext } from "@/app/Provider/TransitionProvider";

const ease = [0.22, 1, 0.36, 1];

const contentVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease,
    },
  },
};

const featureVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.16,
      staggerChildren: 0.12,
    },
  },
};

export default function Hero() {
  const { introComplete } = useContext(TransitionContext);

  return (
    <section className="relative isolate overflow-hidden bg-background text-foreground dark:bg-dark-background dark:text-dark-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--foreground)_1px,transparent_1px)] [background-size:56px_56px] opacity-[0.025] dark:opacity-[0.035]" />
        <div className="absolute -left-[18%] top-[-24%] h-[460px] w-[460px] rounded-full bg-brand-yellow/[0.045] blur-[130px] dark:bg-brand-yellow/[0.025]" />
        <div className="absolute -right-[12%] top-[4%] h-[620px] w-[620px] rounded-full bg-brand-lime/[0.055] blur-[150px] dark:bg-brand-lime/[0.035]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-background via-background/70 to-transparent dark:from-dark-background dark:via-dark-background/70" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col px-5 pb-8 pt-11 sm:px-8 sm:pb-10 sm:pt-14 lg:px-10 lg:pb-9 lg:pt-16 xl:px-14 2xl:px-16">
        <motion.div
          initial="hidden"
          animate={introComplete ? "visible" : "hidden"}
          variants={contentVariants}
          className="relative z-20 mx-auto flex w-full max-w-[1040px] flex-col items-center text-center"
        >
          <motion.div
            variants={itemVariants}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-editor-border bg-editor-surface/80 px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-editor-text-muted backdrop-blur-sm dark:border-dark-editor-border dark:bg-dark-editor/75 dark:text-dark-editor-text-muted sm:text-[10px]"
          >
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className="absolute h-full w-full rounded-full bg-brand-lime/35 blur-[2px]" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-brand-lime" />
            </span>
            Whole-component formatting · JSX / TSX
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="max-w-[1040px] text-balance font-sans text-[clamp(2.55rem,6.1vw,5.65rem)] font-semibold leading-[0.96] tracking-[-0.065em] text-foreground dark:text-dark-foreground"
          >
            Format the whole component.
            <span className="mt-2 block bg-linear-to-r from-[#617F32] via-[#8CAF36] to-[#477C36] bg-clip-text text-transparent dark:from-[#D7EBA2] dark:via-[#AED222] dark:to-[#70C94B]">
              Keep the intent.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-[740px] text-pretty text-[14px] leading-7 text-foreground-muted dark:text-dark-foreground-muted sm:mt-7 sm:text-[16px] sm:leading-[1.85]"
          >
            ClassFuse formats complete JSX and TSX source, cleans supported
            Tailwind class values, and keeps your component logic, props and
            dynamic expressions in place.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <CTALinkButton
              href="/tool"
              variant="primary"
              icon={FiArrowRight}
              className="h-12 px-6 text-[13px] sm:min-w-[190px]"
            >
              Format a component
            </CTALinkButton>

            <CTALinkButton
              href="#how-it-works"
              variant="outline"
              icon={FiArrowDown}
              iconHover="down"
              className="h-12 px-6 text-[13px] sm:min-w-[180px]"
            >
              See the workflow
            </CTALinkButton>
          </motion.div>

          <motion.div
            variants={featureVariants}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            <FeatureMicrocopy>Complete source</FeatureMicrocopy>
            <FeatureMicrocopy>Tailwind-aware cleanup</FeatureMicrocopy>
            <FeatureMicrocopy>Optional sort &amp; dedupe</FeatureMicrocopy>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-3 font-mono text-[9px] tracking-[0.01em] text-foreground-subtle dark:text-dark-foreground-subtle sm:text-[10px]"
          >
            No sign-in needed to format. Save when you want.
          </motion.p>
        </motion.div>

        <div className="relative z-10 mt-8 w-full sm:mt-10 lg:mt-9">
          <HeroParserVisual startAnimation={introComplete} />
        </div>

        <div className="relative z-10 mt-3 hidden items-center justify-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-foreground-subtle dark:text-dark-foreground-subtle sm:flex">
          <span>Source in</span>
          <span className="h-px w-8 bg-editor-border dark:bg-dark-editor-border" />
          <span className="text-editor-success dark:text-dark-editor-success">
            Parse &amp; transform
          </span>
          <span className="h-px w-8 bg-editor-border dark:bg-dark-editor-border" />
          <span>Formatted source out</span>
        </div>
      </div>
    </section>
  );
}
