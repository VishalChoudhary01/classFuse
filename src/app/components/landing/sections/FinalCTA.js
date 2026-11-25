"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import { useSession } from "next-auth/react";
import { ArrowRightIcon } from "@animateicons/react/lucide";
import { useAuthModal } from "@/app/components/auth/AuthModalProvider";
import {
  CTA_BUTTON_BASE_CLASSES,
  CTA_BUTTON_GLOW_CLASS,
  CTA_BUTTON_PRIMARY_CLASSES,
} from "@/app/components/UI/ctaButtonStyles.js";
import usePageTransition from "@/app/hooks/usePageTransition";
import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];

const panelVariants = {
  hidden: (reduceMotion) => ({
    opacity: 0,
    y: reduceMotion ? 0 : 18,
    scale: reduceMotion ? 1 : 0.99,
  }),
  visible: (reduceMotion) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: reduceMotion ? 0 : 0.62,
      ease: EASE,
      staggerChildren: reduceMotion ? 0 : 0.1,
      delayChildren: reduceMotion ? 0 : 0.12,
    },
  }),
};

const itemVariants = {
  hidden: { opacity: 0, y: 9 },
  visible: (reduceMotion) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: reduceMotion ? 0 : 0.42,
      ease: EASE,
    },
  }),
};

const accentVariants = {
  hidden: (reduceMotion) => ({
    scaleX: reduceMotion ? 1 : 0,
    opacity: 0.5,
  }),
  visible: (reduceMotion) => ({
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: reduceMotion ? 0 : 0.85,
      delay: reduceMotion ? 0 : 0.1,
      ease: EASE,
    },
  }),
};

function FinalFormatButton({ reduceMotion }) {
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
      whileHover={isBusy || reduceMotion ? undefined : { y: -2 }}
      whileFocus={isBusy || reduceMotion ? undefined : { y: -1 }}
      whileTap={isBusy || reduceMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE }}
      className={`
        ${CTA_BUTTON_BASE_CLASSES}
        landing-cta w-full md:w-[190px] md:min-w-[190px]
        ${CTA_BUTTON_PRIMARY_CLASSES}
        shadow-sm hover:shadow-md
        disabled:cursor-not-allowed disabled:opacity-70
      `}
    >
      <span aria-hidden="true" className={`${CTA_BUTTON_GLOW_CLASS} group-focus-visible:opacity-100`} />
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

export default function FinalCTA() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="get-started"
      aria-labelledby="final-cta-heading"
      className="landing-section relative isolate overflow-hidden bg-background dark:bg-dark-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-[-24%] size-[440px] rounded-full bg-brand-lime/[0.045] blur-[150px] dark:bg-brand-lime/[0.025]"
      />
      <div className="landing-container relative">
        <motion.div
          custom={reduceMotion}
          variants={panelVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="relative mx-auto w-full max-w-[1120px] isolate overflow-hidden rounded-[12px] border border-border/80 bg-surface/80 shadow-[0_18px_60px_-42px_rgba(0,0,0,0.28)] dark:border-dark-border dark:bg-dark-surface/75 dark:shadow-[0_18px_64px_-38px_rgba(0,0,0,0.72)]"
        >
          <motion.span
            aria-hidden="true"
            custom={reduceMotion}
            variants={accentVariants}
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px origin-left bg-linear-to-r from-brand-green/80 via-brand-lime/80 to-transparent dark:from-brand-lime/90 dark:via-brand-green/60"
          />
          <motion.div
            aria-hidden="true"
            variants={itemVariants}
            custom={reduceMotion}
            className="pointer-events-none absolute -right-16 -top-28 size-[310px] rounded-full bg-brand-lime/[0.08] blur-[95px] dark:bg-brand-lime/[0.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/[0.24] via-transparent to-transparent dark:from-white/[0.025]"
          />

          <div className="relative z-10 grid min-w-0 grid-cols-1 items-center gap-7 px-5 py-7 sm:px-7 sm:py-8 md:grid-cols-[minmax(0,1fr)_190px] md:gap-8 md:px-9 md:py-10 lg:px-11 lg:py-12">
            <div className="min-w-0">
              <motion.div custom={reduceMotion} variants={itemVariants}>
                <SectionTitle title="Ready when you are" titleNum="10" />
              </motion.div>

              <motion.h2
                id="final-cta-heading"
                custom={reduceMotion}
                variants={itemVariants}
                className="landing-heading mt-5 max-w-[640px] text-foreground dark:text-dark-foreground"
              >
                Your next component,
                <span className="mt-0.5 block text-foreground-muted dark:text-dark-foreground-muted">
                  easier to read.
                </span>
              </motion.h2>

              <motion.p
                custom={reduceMotion}
                variants={itemVariants}
                className="landing-copy mt-3 max-w-[440px] text-foreground-muted dark:text-dark-foreground-muted"
              >
                Format a complete JSX or TSX component while keeping its logic,
                props and dynamic expressions intact.
              </motion.p>
            </div>

            <motion.div
              custom={reduceMotion}
              variants={itemVariants}
              className="w-full md:justify-self-end"
            >
              <FinalFormatButton reduceMotion={reduceMotion} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
