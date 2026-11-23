"use client";

import { useState } from "react";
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

function WorkflowStep({
  step,
  index,
  activeIndex,
  selectedIndex,
  reduceMotion,
  onSelect,
  onHover,
  onFocus,
}) {
  const { ref, triggerProps } = useIconHover();
  const Icon = step.Icon;
  const isActive = activeIndex === index;
  const isComplete = activeIndex !== null && index < activeIndex;
  const descriptionId = `workflow-step-${step.number}-description`;

  return (
    <motion.button
      type="button"
      {...triggerProps}
      aria-pressed={selectedIndex === index}
      aria-describedby={descriptionId}
      aria-label={`Step ${step.number}: ${step.title}. ${step.description}`}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -2, transition: { duration: 0.18, ease: EASE } }}
      whileTap={reduceMotion ? undefined : { scale: 0.99, transition: { duration: 0.12, ease: "easeOut" } }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{
        duration: reduceMotion ? 0 : 0.46,
        delay: reduceMotion ? 0 : index * 0.075,
        ease: EASE,
      }}
      onClick={() => onSelect(index)}
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      onFocus={() => onFocus(index)}
      onBlur={() => onFocus(null)}
      className={
        "group relative z-10 flex w-full min-w-0 flex-col rounded-[12px] text-left outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-4 focus-visible:ring-offset-background dark:focus-visible:ring-brand-lime dark:focus-visible:ring-offset-dark-background " +
        "pl-16 pr-3 py-3 bg-transparent sm:p-3 xl:p-0"
      }
    >
      <span
        aria-hidden="true"
        className={
          "pointer-events-none absolute -inset-x-2 -inset-y-2 z-0 rounded-[12px] opacity-0 transition-opacity duration-300 sm:-inset-x-3 sm:-inset-y-3 " +
          (isActive ? "opacity-100" : "")
        }
      >
        <span className="absolute inset-0 rounded-[12px] bg-linear-to-br from-brand-lime/[0.075] via-transparent to-transparent dark:from-brand-lime/[0.055]" />
        <span className="absolute inset-x-3 bottom-0 h-px bg-linear-to-r from-brand-lime/50 via-brand-lime/15 to-transparent" />
      </span>

      <div className="relative z-10 mb-6 flex min-h-[50px] items-center justify-between gap-3 sm:mb-7">
        <span
          className={
            "relative flex size-[50px] shrink-0 items-center justify-center overflow-hidden rounded-[7px] border font-mono text-[10px] font-semibold tracking-[0.08em] transition-[border-color,background-color,color,box-shadow] duration-300 " +
            (isActive
              ? "border-brand-lime/75 bg-brand-lime/[0.11] text-brand-text-green shadow-[0_0_0_4px_rgba(145,200,38,0.055)] dark:border-brand-lime/65 dark:bg-brand-lime/[0.12] dark:text-brand-lime"
              : isComplete
                ? "border-brand-lime/35 bg-brand-lime/[0.045] text-brand-text-green dark:border-brand-lime/30 dark:bg-brand-lime/[0.045] dark:text-brand-lime"
                : "border-border bg-background text-foreground-muted group-hover:border-brand-lime/55 group-hover:text-brand-text-green dark:border-dark-border dark:bg-dark-background dark:text-dark-foreground-muted dark:group-hover:border-brand-lime/50 dark:group-hover:text-brand-lime")
          }
        >
          <span className="relative z-10">{step.number}</span>
          <span
            aria-hidden="true"
            className={
              "pointer-events-none absolute inset-0 bg-linear-to-br from-brand-lime/15 to-transparent transition-opacity duration-300 " +
              (isActive ? "opacity-100" : "opacity-0")
            }
          />
        </span>

        <span
          className={
            "relative flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-background transition-colors duration-300 dark:bg-dark-background " +
            (isActive
              ? "text-brand-green dark:text-brand-lime"
              : "text-brand-text-green group-hover:text-brand-green dark:text-brand-lime dark:group-hover:text-[#d7ee91]")
          }
        >
          <span
            aria-hidden="true"
            className={
              "pointer-events-none absolute inset-0 rounded-[8px] bg-brand-lime/[0.08] opacity-0 blur-md transition-opacity duration-300 " +
              (isActive ? "opacity-100" : "")
            }
          />
          <Icon
            ref={ref}
            size={21}
            duration={0.82}
            aria-hidden="true"
            className="relative z-10 transition-transform duration-300 group-hover:scale-[1.06]"
          />
        </span>
      </div>

      <span
        className={
          "relative z-10 block text-[15px] font-semibold tracking-[-0.025em] transition-colors duration-300 sm:text-[16px] " +
          (isActive
            ? "text-brand-text-green dark:text-brand-lime"
            : "text-foreground group-hover:text-brand-text-green dark:text-dark-foreground dark:group-hover:text-brand-lime")
        }
      >
        {step.title}
      </span>

      <span
        id={descriptionId}
        className={
          "relative z-10 mt-2 block max-w-[290px] text-[12px] leading-[1.8] transition-colors duration-300 sm:text-[12.5px] " +
          (isActive
            ? "text-foreground dark:text-dark-foreground"
            : "text-foreground-muted dark:text-dark-foreground-muted")
        }
      >
        {step.description}
      </span>

      <span
        aria-hidden="true"
        className={
          "relative z-10 mt-6 block h-px bg-border transition-[width,background-color] duration-500 dark:bg-dark-border " +
          (isActive
            ? "w-14 bg-brand-lime/80 dark:bg-brand-lime/80"
            : isComplete
              ? "w-11 bg-brand-lime/40 dark:bg-brand-lime/40"
              : "w-9 group-hover:w-14 group-hover:bg-brand-lime/70")
        }
      />
    </motion.button>
  );
}

export default function WorkflowSection() {
  const reduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);

  const activeIndex =
    hoveredIndex ?? focusedIndex ?? selectedIndex ?? null;
  const progress = activeIndex === null ? 0 : (activeIndex + 1) / steps.length;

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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18%] top-[4%] size-[520px] rounded-full bg-brand-lime/[0.025] blur-[170px] dark:bg-brand-lime/[0.018]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:mb-[4.5rem] lg:grid-cols-[0.9fr_0.8fr] lg:items-end lg:gap-16">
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
            className="pointer-events-none absolute left-[25px] top-[25px] bottom-[25px] hidden w-px bg-border dark:bg-dark-border max-sm:block"
          >
            <motion.span
              initial={reduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.95,
                ease: EASE,
              }}
              className="absolute inset-0 origin-top bg-border dark:bg-dark-border"
            />
            <motion.span
              animate={{ scaleY: progress }}
              transition={{
                duration: reduceMotion ? 0 : 0.38,
                ease: EASE,
              }}
              className="absolute inset-0 origin-top bg-brand-lime/80"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[25px] right-[25px] top-[25px] hidden h-px bg-border dark:bg-dark-border xl:block"
          >
            <motion.span
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: reduceMotion ? 0 : 1.05,
                ease: EASE,
              }}
              className="absolute inset-0 origin-left bg-border dark:bg-dark-border"
            />
            <motion.span
              animate={{ scaleX: progress }}
              transition={{
                duration: reduceMotion ? 0 : 0.42,
                ease: EASE,
              }}
              className="absolute inset-0 origin-left bg-brand-lime/80 shadow-[0_0_10px_rgba(145,200,38,0.28)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 xl:grid-cols-4 xl:gap-8">
            {steps.map((step, index) => (
              <WorkflowStep
                key={step.number}
                step={step}
                index={index}
                activeIndex={activeIndex}
                selectedIndex={selectedIndex}
                reduceMotion={reduceMotion}
                onSelect={setSelectedIndex}
                onHover={setHoveredIndex}
                onFocus={setFocusedIndex}
              />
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
          className="mt-12 flex flex-col gap-3 border-t border-border pt-5 dark:border-dark-border sm:mt-14 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[12px] font-medium text-foreground dark:text-dark-foreground">
            Your source stays yours. ClassFuse formats it for review.
          </p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span className="font-mono text-[9px] tracking-[0.04em] text-foreground-subtle dark:text-dark-foreground-subtle">
              JSX / TSX · Tailwind-aware · Behavior preserved
            </span>
            <span
              aria-hidden="true"
              className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-brand-lime/70 shadow-[0_0_8px_rgba(145,200,38,0.3)] sm:block"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
