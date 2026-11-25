"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import { useSession } from "next-auth/react";
import { ArrowDownIcon, ArrowRightIcon } from "@animateicons/react/lucide";
import { useContext } from "react";
import FeatureMicrocopy from "@/app/components/landing/sections/HeroSection/FeatureMicrocopy";
import HeroParserVisual from "@/app/components/landing/sections/HeroSection/HeroParserVisual";
import CTALinkButton from "@/app/components/UI/CTALinkButton";
import { useAuthModal } from "@/app/components/auth/AuthModalProvider";
import {
  CTA_BUTTON_BASE_CLASSES,
  CTA_BUTTON_GLOW_CLASS,
  CTA_BUTTON_PRIMARY_CLASSES,
} from "@/app/components/UI/ctaButtonStyles.js";
import usePageTransition from "@/app/hooks/usePageTransition";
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

function HeroFormatButton() {
  const reduceMotion = useReducedMotion();
  const { ref: iconRef, triggerProps } = useIconHover();
  const { status } = useSession();
  const { openAuth } = useAuthModal();
  const { navigate, transitionThen, phase } = usePageTransition();
  const isBusy = status === "loading" || phase !== "idle";

  const handleFormat = () => {
    if (isBusy) return;
    if (status === "authenticated") {
      navigate("/tool");
      return;
    }
    transitionThen(() => openAuth("login", "/tool"));
  };

  return (
    <motion.button
      {...(reduceMotion ? {} : triggerProps)}
      type="button"
      onClick={handleFormat}
      disabled={isBusy}
      aria-busy={isBusy}
      whileHover={isBusy || reduceMotion ? undefined : { y: -1.5 }}
      whileTap={isBusy || reduceMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
      className={`
        ${CTA_BUTTON_BASE_CLASSES}
        landing-cta w-full sm:min-w-0 sm:max-w-[220px] sm:flex-1 lg:w-[190px] lg:min-w-[190px] lg:max-w-none lg:flex-none
        ${CTA_BUTTON_PRIMARY_CLASSES}
        disabled:cursor-not-allowed disabled:opacity-70
      `}
    >
      <span aria-hidden="true" className={CTA_BUTTON_GLOW_CLASS} />
      <span className="relative z-10">Format a component</span>
      <ArrowRightIcon
        ref={iconRef}
        aria-hidden="true"
        size={16}
        duration={0.78}
        className="relative z-10 shrink-0"
      />
    </motion.button>
  );
}

export default function Hero() {
  const { introComplete } = useContext(TransitionContext);

  return (
    <section className="relative isolate overflow-hidden bg-background text-foreground dark:bg-dark-background dark:text-dark-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-[22%] top-[-30%] h-[520px] w-[520px] rounded-full bg-brand-yellow/[0.035] blur-[150px] dark:bg-brand-yellow/[0.02]" />
        <div className="absolute -right-[12%] top-[2%] h-[620px] w-[620px] rounded-full bg-brand-lime/[0.055] blur-[160px] dark:bg-brand-lime/[0.035]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background via-background/65 to-transparent dark:from-dark-background dark:via-dark-background/65" />
      </div>

      <div className="landing-container relative pb-5 pt-8 sm:pb-6 sm:pt-10 lg:py-9">
        <div className="relative flex w-full flex-col lg:min-h-[min(610px,calc(100svh-6rem))] lg:justify-center">
          <div className="pointer-events-none absolute inset-y-0 -right-[8%] z-0 hidden w-[80%] lg:block xl:-right-[10%] xl:w-[82%]">
            <HeroParserVisual
              startAnimation={introComplete}
              className="h-full w-full opacity-[0.92] [mask-image:linear-gradient(to_right,transparent_0%,black_13%,black_100%)]"
            />
            <div className="absolute inset-0 bg-linear-to-r from-background via-background/50 to-transparent dark:from-dark-background dark:via-dark-background/50" />
            <div className="absolute inset-x-0 bottom-0 h-[24%] bg-linear-to-t from-background/90 to-transparent dark:from-dark-background/90" />
          </div>

          <motion.div
            initial="hidden"
            animate={introComplete ? "visible" : "hidden"}
            variants={contentVariants}
            className="relative z-20 mx-auto flex w-full max-w-[610px] flex-col items-center text-center lg:mx-0 lg:max-w-[550px] lg:items-start lg:text-left"
          >
            <motion.div
              variants={itemVariants}
              className="mb-4 inline-flex items-center gap-2.5 rounded-[6px] border border-editor-border bg-editor-surface/80 px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-editor-text-muted backdrop-blur-sm dark:border-dark-editor-border dark:bg-dark-editor/75 dark:text-dark-editor-text-muted sm:text-[10px]"
            >
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute h-full w-full rounded-full bg-brand-lime/35 blur-[2px]" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-brand-lime" />
              </span>
              Whole-component formatting · JSX / TSX
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="max-w-[610px] text-balance font-sans text-[clamp(2.35rem,4.8vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground dark:text-dark-foreground"
            >
              Readable components.
              <span className="mt-1.5 block bg-linear-to-r from-[#617F32] via-[#8CAF36] to-[#477C36] bg-clip-text text-transparent dark:from-[#D7EBA2] dark:via-[#AED222] dark:to-[#70C94B]">
                Without a rewrite.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[510px] text-pretty text-[13px] leading-[1.7] text-foreground-muted dark:text-dark-foreground-muted sm:mt-6 sm:text-[15px] sm:leading-[1.75]"
            >
              ClassFuse formats complete React components in JSX and TSX,
              cleans supported Tailwind class values, and keeps your component
              logic, props and dynamic expressions intact.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-6 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-full sm:max-w-[460px] sm:flex-row sm:items-center sm:gap-3 lg:w-auto lg:max-w-none lg:justify-start"
            >
              <HeroFormatButton />

              <CTALinkButton
                href="#component-demo"
                variant="outline"
                icon={ArrowDownIcon}
                iconSize={16}
                iconHover="down"
                className="landing-cta w-full sm:min-w-0 sm:max-w-[220px] sm:flex-1 lg:w-[190px] lg:min-w-[190px] lg:max-w-none lg:flex-none"
              >
                See the transformation
              </CTALinkButton>
            </motion.div>

            <motion.div
              variants={featureVariants}
              className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 lg:justify-start"
            >
              <FeatureMicrocopy>Complete source</FeatureMicrocopy>
              <FeatureMicrocopy>Static class-value cleanup</FeatureMicrocopy>
              <FeatureMicrocopy>Optional sort &amp; dedupe</FeatureMicrocopy>
            </motion.div>


          </motion.div>
        </div>

        <div className="relative -mx-2 mt-0 h-[220px] sm:mx-0 sm:mt-1 sm:h-[265px] lg:hidden">
          <HeroParserVisual
            startAnimation={introComplete}
            compact
            className="h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
