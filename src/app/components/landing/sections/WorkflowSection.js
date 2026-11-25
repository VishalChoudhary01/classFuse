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
    description: "Bring the complete JSX or TSX source into the source editor.",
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
      "Normalize the source, then enable Tailwind ordering or conflict cleanup when needed.",
    Icon: SlidersHorizontalIcon,
  },
  {
    number: "04",
    title: "Review and use",
    description:
      "Review the formatted source, copy it, or save it to your private history.",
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
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduceMotion ? 0 : 0.42,
        delay: reduceMotion ? 0 : index * 0.06,
        ease: EASE,
      }}
      onClick={() => onSelect(index)}
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      onFocus={() => onFocus(index)}
      onBlur={() => onFocus(null)}
      className="group relative z-10 flex min-w-0 items-start gap-4 rounded-[12px] px-0 pb-6 pt-0 text-left outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-4 focus-visible:ring-offset-background dark:focus-visible:ring-brand-lime dark:focus-visible:ring-offset-dark-background xl:flex-col xl:items-center xl:gap-0 xl:px-5 xl:pb-0 xl:text-center"
    >
      {index < steps.length - 1 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-24px] left-[23.5px] top-6 z-0 w-px bg-border dark:bg-dark-border xl:hidden"
        >
          <motion.span
            initial={false}
            animate={{ scaleY: isComplete ? 1 : 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.34,
              ease: EASE,
            }}
            className="absolute inset-0 origin-top bg-brand-lime/80"
          />
        </span>
      )}

      <span
        aria-hidden="true"
        className={
          "pointer-events-none absolute inset-y-0 -inset-x-2 z-0 rounded-[12px] opacity-0 transition-opacity duration-200 xl:-inset-x-3 " +
          (isActive
            ? "bg-brand-lime/[0.045] opacity-100 dark:bg-brand-lime/[0.035]"
            : "")
        }
      />

      <span
        className={
          "relative z-10 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border bg-background font-mono text-[10px] font-semibold tracking-[0.08em] transition-[border-color,background-color,color,box-shadow] duration-300 dark:bg-dark-background " +
          (isActive
            ? "border-brand-lime/75 bg-brand-lime/[0.11] text-brand-text-green shadow-[0_0_0_4px_rgba(145,200,38,0.055)] dark:border-brand-lime/65 dark:bg-brand-lime/[0.12] dark:text-brand-lime"
            : isComplete
              ? "border-brand-lime/35 bg-brand-lime/[0.045] text-brand-text-green dark:border-brand-lime/30 dark:bg-brand-lime/[0.045] dark:text-brand-lime"
              : "border-border text-foreground-muted group-hover:border-brand-lime/55 group-hover:text-brand-text-green dark:border-dark-border dark:text-dark-foreground-muted dark:group-hover:border-brand-lime/50 dark:group-hover:text-brand-lime")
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

      <span className="relative z-10 flex min-w-0 flex-1 flex-col pt-0.5 xl:w-full xl:flex-none xl:pt-5">
        <span className="flex min-w-0 items-start gap-3 xl:items-center xl:justify-center xl:gap-2.5">
          <span
            className={
              "relative mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[7px] text-brand-text-green transition-[background-color,color] duration-300 dark:text-brand-lime " +
              (isActive
                ? "bg-brand-lime/[0.09]"
                : "bg-transparent group-hover:bg-brand-lime/[0.07]")
            }
          >
            <Icon
              ref={ref}
              size={18}
              duration={0.8}
              aria-hidden="true"
              className="relative z-10"
            />
          </span>

          <span
            className={
              "min-w-0 pt-1 text-[14px] font-semibold leading-[1.35] tracking-[-0.025em] transition-colors duration-300 sm:text-[15px] xl:pt-0 xl:text-center " +
              (isActive
                ? "text-brand-text-green dark:text-brand-lime"
                : "text-foreground group-hover:text-brand-text-green dark:text-dark-foreground dark:group-hover:text-brand-lime")
            }
          >
            {step.title}
          </span>
        </span>

        <span
          id={descriptionId}
          className={
            "mt-2 block max-w-[420px] pl-11 text-[12px] leading-[1.8] transition-colors duration-300 sm:text-[12.5px] xl:mx-auto xl:max-w-[230px] xl:pl-0 xl:text-center " +
            (isActive
              ? "text-foreground dark:text-dark-foreground"
              : "text-foreground-muted dark:text-dark-foreground-muted")
          }
        >
          {step.description}
        </span>
      </span>
    </motion.button>
  );
}

export default function WorkflowSection() {
  const reduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);

  const activeIndex = hoveredIndex ?? focusedIndex ?? selectedIndex ?? null;
  const progress =
    activeIndex === null ? 0 : activeIndex / (steps.length - 1);

  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="landing-section relative isolate overflow-hidden border-b border-border bg-background dark:border-dark-border dark:bg-dark-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18%] top-[4%] size-[520px] rounded-full bg-brand-lime/[0.025] blur-[170px] dark:bg-brand-lime/[0.018]"
      />

      <div className="landing-container relative z-10">
        <div className="mb-10 grid grid-cols-1 gap-6 lg:mb-14 lg:grid-cols-[0.9fr_0.8fr] lg:items-end lg:gap-16">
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
              className="landing-heading mt-6"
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
            className="landing-copy max-w-[470px] pb-1 text-foreground-muted dark:text-dark-foreground-muted"
          >
            No setup ritual. Paste the component, choose its parser, decide how
            you want Tailwind utilities handled, then review the result.
          </motion.p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-border dark:bg-dark-border xl:block"
          >
            <motion.span
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                ease: EASE,
              }}
              className="absolute inset-0 origin-left bg-border dark:bg-dark-border"
            />
            <motion.span
              animate={{ scaleX: progress }}
              transition={{
                duration: reduceMotion ? 0 : 0.38,
                ease: EASE,
              }}
              className="absolute inset-0 origin-left bg-brand-lime/80"
            />
          </div>

          <div className="relative grid grid-cols-1 gap-0 xl:grid-cols-4">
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

        <div className="mt-8 flex flex-col gap-2 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] font-medium text-foreground dark:text-dark-foreground">
            Your source stays yours. ClassFuse formats it for review.
          </p>
          <p className="font-mono text-[9px] leading-5 text-foreground-subtle dark:text-dark-foreground-subtle">
            JSX / TSX <span className="px-1 opacity-50">·</span> Tailwind-aware
            <span className="px-1 opacity-50">·</span> Behavior preserved
          </p>
        </div>
      </div>
    </section>
  );
}
