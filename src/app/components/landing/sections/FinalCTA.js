"use client";

import { motion, useReducedMotion } from "motion/react";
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

function FinalFormatButton({ reduceMotion }) {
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
      type="button"
      onClick={handleFormat}
      disabled={isBusy}
      aria-busy={isBusy}
      whileHover={isBusy || reduceMotion ? undefined : { y: -2 }}
      whileTap={isBusy || reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2, ease: EASE }}
      className={`
        ${CTA_BUTTON_BASE_CLASSES}
        landing-cta w-full sm:w-[190px] sm:min-w-[190px]
        ${CTA_BUTTON_PRIMARY_CLASSES}
        disabled:cursor-not-allowed disabled:opacity-70
      `}
    >
      <span aria-hidden="true" className={CTA_BUTTON_GLOW_CLASS} />
      <span className="relative z-10">Format a component</span>
      <ArrowRightIcon
        aria-hidden="true"
        size={15}
        duration={0.8}
        className="relative z-10 shrink-0"
      />
    </motion.button>
  );
}

export default function FinalCTA() {
  const reduceMotion = useReducedMotion();

  const contentVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reduceMotion ? 0 : 0.06,
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.48,
        ease: EASE,
      },
    },
  };

  return (
    <section
      id="get-started"
      aria-labelledby="final-cta-heading"
      className="landing-section border-t border-border bg-background dark:border-dark-border dark:bg-dark-background"
    >
      <div className="landing-container">
        <SectionTitle title="Ready when you are" titleNum="10" />

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={contentVariants}
          className="mt-7 grid min-w-0 grid-cols-1 gap-6 sm:mt-9 sm:gap-7 lg:mt-11 lg:grid-cols-[minmax(0,1fr)_190px] lg:items-center lg:gap-14"
        >
          <div className="min-w-0 max-w-[760px]">
            <motion.h2
              id="final-cta-heading"
              variants={itemVariants}
              className="text-balance text-[clamp(2rem,4.2vw,3.35rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-foreground dark:text-dark-foreground"
            >
              Your next component, easier to read.
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-[590px] text-pretty text-[13px] leading-[1.8] text-foreground-muted dark:text-dark-foreground-muted sm:mt-5 sm:text-[14px] sm:leading-[1.85]"
            >
              Bring a JSX or TSX component into the formatter. Review the formatted
              source while keeping its behavior intact.
            </motion.p>
          </div>

          <motion.div
            variants={itemVariants}
            className="w-full sm:w-auto lg:justify-self-end"
          >
            <FinalFormatButton reduceMotion={reduceMotion} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
