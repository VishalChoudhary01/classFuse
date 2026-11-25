"use client";

import { motion, useReducedMotion } from "motion/react";
import { FiArrowRight } from "react-icons/fi";
import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];

export default function FinalCTA() {
  const reduceMotion = useReducedMotion();
  const panelVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.56,
        ease: EASE,
        delayChildren: reduceMotion ? 0 : 0.08,
        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.42, ease: EASE },
    },
  };

  return (
    <section id="get-started" aria-labelledby="final-cta-heading" className="landing-section relative isolate overflow-hidden border-t border-border bg-background dark:border-dark-border dark:bg-dark-background">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[14%] top-[8%] size-[480px] rounded-full bg-brand-lime/[0.025] blur-[170px] dark:bg-brand-lime/[0.018]" />
      <div className="landing-container relative z-10">
        <SectionTitle title="Ready when you are" titleNum="10" />

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.24 }}
          variants={panelVariants}
          className="relative mt-7 grid min-w-0 overflow-hidden rounded-[12px] border border-border bg-surface-subtle/35 dark:border-dark-border dark:bg-dark-surface/30 sm:mt-8 xl:mt-10 xl:grid-cols-[minmax(0,1.2fr)_minmax(240px,0.8fr)]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r from-brand-lime/55 via-brand-lime/15 to-transparent" />

          <div className="relative flex min-w-0 flex-col justify-center px-5 py-7 sm:px-8 sm:py-9 xl:px-10 xl:py-11">
            <motion.h2 id="final-cta-heading" variants={itemVariants} className="landing-heading max-w-[720px] text-foreground dark:text-dark-foreground">
              Give your next component a cleaner finish.
            </motion.h2>
            <motion.p variants={itemVariants} className="landing-copy mt-5 max-w-[550px] text-foreground-muted dark:text-dark-foreground-muted">
              Format complete JSX or TSX, clean supported Tailwind values, and keep your component logic intact. Make the source easier to scan and review.
            </motion.p>
          </div>

          <motion.div variants={itemVariants} className="relative flex min-w-0 flex-col items-stretch justify-center gap-4 border-t border-border bg-background/35 px-5 py-6 dark:border-dark-border dark:bg-dark-background/25 sm:items-start sm:px-8 sm:py-8 xl:border-l xl:border-t-0 xl:px-9">
            <div aria-hidden="true" className="pointer-events-none absolute right-8 top-1/2 size-36 -translate-y-1/2 rounded-full bg-brand-lime/[0.045] blur-[55px] dark:bg-brand-lime/[0.04]" />
            <motion.a
              href="/tool"
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="landing-cta group relative z-10 w-full border border-brand-green/70 bg-brand-green text-[#0B1609] outline-none transition-[background-color,border-color,box-shadow] duration-300 hover:border-brand-lime hover:bg-brand-lime hover:shadow-[0_5px_22px_rgba(120,174,52,0.16)] focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-[190px] sm:min-w-[190px] dark:border-brand-green/60 dark:bg-brand-green dark:text-[#0B1609] dark:hover:border-brand-lime dark:hover:bg-brand-lime dark:focus-visible:ring-brand-lime"
            >
              <span>Format a component</span>
              <FiArrowRight aria-hidden="true" className="text-[14px] transition-transform duration-300 ease-out group-hover:translate-x-1" />
            </motion.a>
            <p className="relative z-10 max-w-[260px] text-[11px] leading-[1.7] text-foreground-subtle dark:text-dark-foreground-subtle">
              Sign-in is handled when you need access to your workspace.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
