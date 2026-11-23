"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import {
  FileCodeIcon,
  ShieldCheckIcon,
} from "@animateicons/react/lucide";

import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];

const formattedItems = [
  "Source layout and indentation",
  "JSX/TSX opening tags and component formatting",
  "Whitespace in supported static class values",
  "Tailwind ordering when enabled",
  "Duplicate/conflict cleanup when enabled and applicable",
];

const preservedItems = [
  "Imports and exports, including their order",
  "Functions, hooks and hook order",
  "Props, event handlers and expressions",
  "Dynamic class expressions and template interpolations",
  "JSX children, component nesting and Motion props",
  "Your design and application behavior",
];

function ComparisonColumn({
  label,
  title,
  description,
  items,
  Icon,
  tone,
  index,
  reduceMotion,
}) {
  const { ref, triggerProps } = useIconHover();
  const isFormatted = tone === "formatted";

  return (
    <motion.article
      {...triggerProps}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduceMotion ? 0 : 0.58,
        delay: reduceMotion ? 0 : index * 0.1,
        ease: EASE,
      }}
      className={
        "group relative flex min-w-0 flex-col rounded-[12px] border p-5 sm:p-7 lg:p-8 " +
        (isFormatted
          ? "border-brand-lime/25 bg-brand-lime/[0.035] dark:border-brand-lime/20 dark:bg-brand-lime/[0.025]"
          : "border-border bg-surface-subtle/45 dark:border-dark-border dark:bg-dark-surface-subtle/35")
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={
              "flex size-10 shrink-0 items-center justify-center rounded-[7px] border " +
              (isFormatted
                ? "border-brand-lime/30 text-brand-text-green dark:text-brand-lime"
                : "border-border text-foreground-muted dark:border-dark-border dark:text-dark-foreground-muted")
            }
          >
            <Icon ref={ref} size={20} duration={0.82} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-foreground-subtle dark:text-dark-foreground-subtle">
              {label}
            </p>
            <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.035em] text-foreground dark:text-dark-foreground sm:text-[19px]">
              {title}
            </h3>
          </div>
        </div>
        <span
          aria-hidden="true"
          className={
            "mt-1 size-1.5 shrink-0 rounded-full " +
            (isFormatted ? "bg-brand-lime" : "bg-foreground-subtle/45 dark:bg-dark-foreground-subtle/45")
          }
        />
      </div>

      <p className="mt-4 max-w-[440px] text-[12px] leading-[1.8] text-foreground-muted dark:text-dark-foreground-muted">
        {description}
      </p>

      <ul className="mt-6 space-y-3.5 border-t border-border/80 pt-5 dark:border-dark-border/80">
        {items.map((item, itemIndex) => (
          <motion.li
            key={item}
            initial={reduceMotion ? false : { opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: reduceMotion ? 0 : 0.34,
              delay: reduceMotion ? 0 : index * 0.1 + itemIndex * 0.045,
              ease: EASE,
            }}
            className="flex items-start gap-3 text-[12px] leading-[1.7] text-foreground-secondary dark:text-dark-foreground-secondary sm:text-[13px]"
          >
            <span
              aria-hidden="true"
              className={
                "mt-[7px] size-1.5 shrink-0 rounded-full " +
                (isFormatted
                  ? "bg-brand-green/75 dark:bg-brand-lime/80"
                  : "bg-foreground-subtle/55 dark:bg-dark-foreground-subtle/55")
              }
            />
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function PreservationSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="preservation"
      aria-labelledby="preservation-heading"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-[8%] size-[520px] rounded-full bg-brand-lime/[0.03] blur-[170px] dark:bg-brand-lime/[0.02]"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="mb-10 grid grid-cols-1 gap-6 lg:mb-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-end lg:gap-16">
          <div className="max-w-[650px]">
            <SectionTitle titleNum="06" title="Source preservation" />
            <motion.h2
              id="preservation-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: reduceMotion ? 0 : 0.58, ease: EASE }}
              className="mt-6 text-balance text-[clamp(2.15rem,3.8vw,3.65rem)] font-semibold leading-[1.01] tracking-[-0.055em] text-foreground dark:text-dark-foreground"
            >
              Cleaner formatting.
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">
                Not a component rewrite.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{
              duration: reduceMotion ? 0 : 0.52,
              delay: reduceMotion ? 0 : 0.08,
              ease: EASE,
            }}
            className="max-w-[620px] pb-1 text-[13px] leading-[1.9] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px]"
          >
            ClassFuse is a formatter, not a code generator. It improves source
            layout and applies the selected Tailwind-aware class processing
            without executing your component or changing its application logic.
          </motion.p>
        </div>

        <div className="relative grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch lg:gap-5">
          <ComparisonColumn
            label="01 / FORMATTED"
            title="What ClassFuse formats"
            description="The source-level changes made by the formatting pipeline."
            items={formattedItems}
            Icon={FileCodeIcon}
            tone="formatted"
            index={0}
            reduceMotion={reduceMotion}
          />

          <div className="relative hidden w-px justify-self-center bg-border dark:bg-dark-border lg:block">
            <motion.div
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : 0.12,
                ease: EASE,
              }}
              className="absolute inset-0 origin-top bg-brand-lime/65"
            />
          </div>

          <ComparisonColumn
            label="02 / PRESERVED"
            title="What stays yours"
            description="The component's structure, runtime decisions and behavior remain yours."
            items={preservedItems}
            Icon={ShieldCheckIcon}
            tone="preserved"
            index={1}
            reduceMotion={reduceMotion}
          />
        </div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{
            duration: reduceMotion ? 0 : 0.42,
            delay: reduceMotion ? 0 : 0.16,
            ease: EASE,
          }}
          className="mt-6 border-l border-brand-lime/55 pl-4 text-[11px] leading-[1.8] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12px]"
        >
          Formatting is source transformation, not execution. Review the output
          before using it in your project.
        </motion.p>
      </div>
    </section>
  );
}
