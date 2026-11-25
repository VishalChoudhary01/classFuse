"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import {
  CodeIcon,
  GitBranchIcon,
  LayersIcon,
  ShieldCheckIcon,
} from "@animateicons/react/lucide";

import SectionTitle from "../../presentation/SectionTitle";

const proofPoints = [
  {
    number: "01",
    title: "Less layout noise",
    description:
      "Format the complete source and compact safe import declarations so the structure is easier to scan.",
    Icon: CodeIcon,
  },
  {
    number: "02",
    title: "Cleaner static class values",
    description:
      "Normalize supported whitespace inside multiline class and className values.",
    Icon: GitBranchIcon,
  },
  {
    number: "03",
    title: "Intentional Tailwind controls",
    description:
      "Choose utility ordering, then opt into duplicate/conflict cleanup when it is useful.",
    Icon: LayersIcon,
  },
  {
    number: "04",
    title: "Behavior stays yours",
    description:
      "Keep hooks, props, handlers, dynamic expressions and Motion configuration intact.",
    Icon: ShieldCheckIcon,
  },
];

const EASE = [0.22, 1, 0.36, 1];

function ProofPoint({ point, index, reduceMotion }) {
  const { ref, triggerProps } = useIconHover();
  const Icon = point.Icon;

  return (
    <motion.article
      {...triggerProps}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -2,
              transition: { duration: 0.2, ease: EASE },
            }
      }
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduceMotion ? 0 : 0.46,
        delay: reduceMotion ? 0 : index * 0.085,
        ease: EASE,
      }}
      className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-border/80 px-4 py-5 transition-colors duration-300 hover:bg-surface-subtle/40 dark:border-dark-border dark:hover:bg-dark-surface-subtle/35 sm:min-h-[205px] sm:px-5 sm:py-6 xl:min-h-[220px] xl:px-5 xl:py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-brand-lime/[0.055] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="mb-6 flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-foreground-subtle transition-colors duration-300 group-hover:text-brand-text-green dark:text-dark-foreground-subtle dark:group-hover:text-brand-lime">
          / {point.number}
        </span>

        <span className="relative flex size-11 items-center justify-center overflow-hidden rounded-[7px] border border-brand-lime/20 bg-brand-lime/[0.055] text-brand-text-green shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] transition-[border-color,background-color,transform] duration-300 group-hover:scale-[1.035] group-hover:border-brand-lime/45 group-hover:bg-brand-lime/[0.11] dark:text-brand-lime">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-full bg-brand-lime/15 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
          />
          <Icon
            ref={ref}
            size={22}
            duration={0.78}
            aria-hidden="true"
            className="relative z-10"
          />
        </span>
      </div>

      <h3 className="text-[15px] font-semibold tracking-[-0.025em] text-foreground transition-colors duration-300 group-hover:text-brand-text-green dark:text-dark-foreground dark:group-hover:text-brand-lime sm:text-[16px]">
        {point.title}
      </h3>

      <p className="mt-2 max-w-[270px] text-[12px] leading-[1.75] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12.5px]">
        {point.description}
      </p>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-5 right-5 h-[2px] origin-left scale-x-0 bg-brand-lime/80 transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
    </motion.article>
  );
}

export default function ProductProof() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="product-proof"
      aria-labelledby="product-proof-heading"
      className="landing-section--compact relative isolate overflow-hidden border-y border-border bg-background dark:border-dark-border dark:bg-dark-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[-45%] size-[420px] rounded-full bg-brand-lime/[0.035] blur-[140px] dark:bg-brand-lime/[0.025]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[65%] left-[18%] size-[340px] rounded-full bg-brand-green/[0.025] blur-[130px] dark:bg-brand-green/[0.018]"
      />

      <div className="landing-container relative">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14 xl:gap-16">
          <div className="max-w-[560px]">
            <SectionTitle titleNum="01" title="The problem" />

            <motion.h2
              id="product-proof-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{
                duration: reduceMotion ? 0 : 0.58,
                ease: EASE,
              }}
              className="landing-heading mt-7 max-w-[590px] text-foreground dark:text-dark-foreground"
            >
              The component works.
              <span className="mt-0.5 block text-foreground-muted dark:text-dark-foreground-muted">
                The source is harder to review.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : 0.07,
                ease: EASE,
              }}
              className="landing-copy mt-5 max-w-[470px] text-foreground-muted dark:text-dark-foreground-muted"
            >
              Long JSX attributes, multiline class values, expanded imports
              and repeated utilities add visual noise. ClassFuse gives complete
              JSX/TSX source a consistent finish without rewriting the component.
            </motion.p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {proofPoints.map((point, index) => (
                <ProofPoint
                  key={point.number}
                  point={point}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
