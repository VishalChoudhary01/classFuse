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
    title: "Whole source",
    description:
      "Format imports, component layout and JSX structure together—not just a detached class string.",
    Icon: CodeIcon,
  },
  {
    number: "02",
    title: "JSX or TSX",
    description:
      "Choose the parser that matches the component you are formatting.",
    Icon: GitBranchIcon,
  },
  {
    number: "03",
    title: "Tailwind-aware",
    description:
      "Normalize supported static class values and optionally apply Tailwind ordering.",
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
      className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[12px] border-b border-border px-4 py-5 transition-colors duration-300 hover:bg-surface-subtle/40 dark:border-dark-border dark:hover:bg-dark-surface-subtle/35 sm:min-h-[205px] sm:px-5 sm:py-6 sm:odd:border-r sm:even:border-r-0 xl:min-h-[220px] xl:border-b-0 xl:border-r xl:px-5 xl:py-5 xl:last:border-r-0"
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
      className="relative isolate overflow-hidden border-y border-border bg-background py-14 dark:border-dark-border dark:bg-dark-background sm:py-16 lg:py-[4.5rem]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[-45%] size-[420px] rounded-full bg-brand-lime/[0.035] blur-[140px] dark:bg-brand-lime/[0.025]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[65%] left-[18%] size-[340px] rounded-full bg-brand-green/[0.025] blur-[130px] dark:bg-brand-green/[0.018]"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14 xl:gap-16">
          <div className="max-w-[560px]">
            <SectionTitle titleNum="01" title="Beyond class strings" />

            <motion.h2
              id="product-proof-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{
                duration: reduceMotion ? 0 : 0.58,
                ease: EASE,
              }}
              className="mt-7 max-w-[590px] text-balance text-[clamp(2.35rem,4.1vw,4rem)] font-semibold leading-[0.99] tracking-[-0.06em] text-foreground dark:text-dark-foreground"
            >
              Not another
              <span className="mt-0.5 block text-foreground-muted dark:text-dark-foreground-muted">
                class-string cleaner.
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
              className="mt-5 max-w-[470px] text-[13px] leading-[1.8] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px] sm:leading-[1.85]"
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
              {proofPoints.map((point, index) => (
                <ProofPoint
                  key={point.number}
                  point={point}
                  index={index}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>

            <div
              aria-hidden="true"
              className="hidden h-px w-full bg-linear-to-r from-brand-lime/45 via-border to-transparent dark:via-dark-border xl:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
