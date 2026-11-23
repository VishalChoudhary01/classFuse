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
      transition: {
        duration: reduceMotion ? 0 : 0.42,
        ease: EASE,
      },
    },
  };

  return (
    <section
      id="get-started"
      aria-labelledby="final-cta-heading"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[14%] top-[8%] size-[480px] rounded-full bg-brand-lime/[0.025] blur-[170px] dark:bg-brand-lime/[0.018]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <SectionTitle title="Ready when you are" titleNum="09" />

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.24 }}
          variants={panelVariants}
          className="relative mt-8 grid overflow-hidden rounded-[12px] border border-border bg-surface-subtle/35 dark:border-dark-border dark:bg-dark-surface/30 lg:mt-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r from-brand-lime/55 via-brand-lime/15 to-transparent"
          />

          <div className="relative flex min-w-0 flex-col justify-center px-6 py-8 sm:px-9 sm:py-10 lg:px-12 lg:py-14 xl:px-14">
            <motion.h2
              id="final-cta-heading"
              variants={itemVariants}
              className="max-w-[720px] text-balance text-[clamp(2.35rem,4.1vw,4.35rem)] font-semibold leading-[0.99] tracking-[-0.06em] text-foreground dark:text-dark-foreground"
            >
              Give your next component a cleaner finish.
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[550px] text-[13px] leading-[1.85] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px]"
            >
              Format complete JSX or TSX with optional Tailwind controls. Your
              component logic stays intact.
            </motion.p>
          </div>

          <motion.div
            variants={itemVariants}
            className="relative flex min-w-0 flex-col items-start justify-center gap-4 border-t border-border bg-background/35 px-6 py-7 dark:border-dark-border dark:bg-dark-background/25 sm:px-9 sm:py-9 lg:border-l lg:border-t-0 lg:px-10 xl:px-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-8 top-1/2 size-36 -translate-y-1/2 rounded-full bg-brand-lime/[0.045] blur-[55px] dark:bg-brand-lime/[0.04]"
            />

            <motion.a
              href="/tool"
              whileHover={reduceMotion ? undefined : { y: -1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group relative z-10 inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-[8px] border border-brand-green/70 bg-brand-green px-6 py-3 text-[12px] font-semibold text-[#0B1609] outline-none transition-[background-color,border-color,box-shadow] duration-300 hover:border-brand-lime hover:bg-brand-lime hover:shadow-[0_5px_22px_rgba(120,174,52,0.16)] focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-brand-green/60 dark:bg-brand-green dark:text-[#0B1609] dark:hover:border-brand-lime dark:hover:bg-brand-lime dark:focus-visible:ring-brand-lime"
            >
              <span>Format a component</span>
              <FiArrowRight
                aria-hidden="true"
                className="text-[14px] transition-transform duration-300 ease-out group-hover:translate-x-1"
              />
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
