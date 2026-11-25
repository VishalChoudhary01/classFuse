"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useInView,
} from "motion/react";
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
    title: "Format the component",
    description:
      "Format the full JSX/TSX source. Optional Tailwind ordering and duplicate/conflict cleanup apply only to supported static class and className values.",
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
  const iconRef = useRef(null);
  const Icon = step.Icon;
  const isActive = activeIndex === index;
  const isComplete = activeIndex !== null && index < activeIndex;
  const descriptionId = `workflow-step-${step.number}-description`;

  useEffect(() => {
    const icon = iconRef.current;

    if (!icon) return undefined;

    if (!isActive || reduceMotion) {
      icon.stopAnimation();
      return undefined;
    }

    let isCancelled = false;
    let resetTimer;
    let restartTimer;

    const playAnimation = () => {
      if (isCancelled) return;

      icon.startAnimation();
      resetTimer = window.setTimeout(() => {
        icon.stopAnimation();
        restartTimer = window.setTimeout(playAnimation, 220);
      }, 820);
    };

    playAnimation();

    return () => {
      isCancelled = true;
      window.clearTimeout(resetTimer);
      window.clearTimeout(restartTimer);
      icon.stopAnimation();
    };
  }, [isActive, reduceMotion]);

  return (
    <motion.button
      type="button"
      aria-pressed={selectedIndex === index}
      aria-describedby={descriptionId}
      aria-label={`Step ${step.number}: ${step.title}. ${step.description}`}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileTap={reduceMotion ? undefined : { scale: 0.995 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduceMotion ? 0 : 0.42,
        delay: reduceMotion ? 0 : index * 0.065,
        ease: EASE,
      }}
      onClick={() => onSelect(index)}
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      onFocus={() => onFocus(index)}
      onBlur={() => onFocus(null)}
      className="group relative z-10 flex min-w-0 items-start gap-4 rounded-[10px] px-0 pb-6 pt-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-4 focus-visible:ring-offset-background dark:focus-visible:ring-brand-lime dark:focus-visible:ring-offset-dark-background xl:flex-col xl:items-center xl:gap-0 xl:px-5 xl:pb-0 xl:text-center"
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
              duration: reduceMotion ? 0 : 0.36,
              ease: EASE,
            }}
            className="absolute inset-0 origin-top bg-linear-to-b from-[#617F32] via-[#8CAF36] to-[#477C36] dark:from-[#D7EBA2] dark:via-[#AED222] dark:to-[#70C94B]"
          />
        </span>
      )}

      <motion.span
        animate={{
          scale: isActive ? 1.035 : 1,
        }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 360, damping: 28, mass: 0.35 }
        }
        className={
          "relative z-10 flex size-12 shrink-0 items-center justify-center rounded-[7px] border bg-background font-mono text-[10px] font-semibold tracking-[0.08em] text-foreground-muted dark:bg-dark-background dark:text-dark-foreground-muted " +
          (isActive
            ? "border-[#617F32] text-brand-text-green dark:border-[#AED222] dark:text-brand-lime"
            : isComplete
              ? "border-[#8CAF36]/85 text-brand-text-green dark:border-brand-lime/75 dark:text-brand-lime"
              : "border-border group-hover:border-[#8CAF36]/80 group-hover:text-brand-text-green dark:border-dark-border dark:group-hover:border-brand-lime/65 dark:group-hover:text-brand-lime")
        }
      >
        <span className="relative z-10">{step.number}</span>
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.82 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.2, ease: EASE }
          }
          className="pointer-events-none absolute inset-[-4px] rounded-[10px] border-[1.5px] border-[#8CAF36]/95 dark:border-[#AED222]/95"
        />
      </motion.span>

      <span className="relative z-10 flex min-w-0 flex-1 flex-col pt-0.5 xl:w-full xl:flex-none xl:pt-5">
        <span className="flex min-w-0 items-start gap-3 xl:items-center xl:justify-center xl:gap-2.5">
          <motion.span
            animate={{
              y: isActive ? -1 : 0,
              scale: isActive ? 1.045 : 1,
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 340, damping: 24, mass: 0.35 }
            }
            className={
              "relative mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[7px] transition-colors duration-200 " +
              (isActive
                ? "text-brand-text-green dark:text-brand-lime [--workflow-icon-color:var(--brand-text-green)] dark:[--workflow-icon-color:var(--brand-lime)]"
                : "text-foreground group-hover:text-brand-text-green dark:text-dark-foreground dark:group-hover:text-brand-lime [--workflow-icon-color:var(--foreground)] dark:[--workflow-icon-color:var(--dark-foreground)] group-hover:[--workflow-icon-color:var(--brand-text-green)] dark:group-hover:[--workflow-icon-color:var(--brand-lime)]")
            }
          >
            <Icon
              ref={iconRef}
              size={18}
              duration={0.78}
              aria-hidden="true"
              className="relative z-10"
              color="var(--workflow-icon-color)"
            />
          </motion.span>

          <span
            className={
              "min-w-0 pt-1 text-[14px] font-semibold leading-[1.35] tracking-[-0.025em] transition-colors duration-200 sm:text-[15px] xl:pt-0 xl:text-center " +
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
            "mt-2 block max-w-[420px] pl-11 text-[12px] leading-[1.8] transition-colors duration-200 sm:text-[12.5px] xl:mx-auto xl:max-w-[230px] xl:pl-0 xl:text-center " +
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
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [autoIndex, setAutoIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);

  const activeIndex = hoveredIndex ?? focusedIndex ?? selectedIndex ?? autoIndex;
  const progress =
    activeIndex === null ? 0 : activeIndex / (steps.length - 1);
  const springProgress = useSpring(0, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  useEffect(() => {
    springProgress.set(progress);
  }, [progress, springProgress]);

  useEffect(() => {
    if (isInView) {
      setAutoIndex((current) => (current === null ? 0 : current));
    }
  }, [isInView]);

  useEffect(() => {
    if (!isInView || autoIndex === null || autoIndex >= steps.length - 1) {
      return undefined;
    }

    const timeout = setTimeout(() => {
      setAutoIndex((current) =>
        current === null ? 0 : Math.min(current + 1, steps.length - 1),
      );
    }, 1150);

    return () => clearTimeout(timeout);
  }, [autoIndex, isInView]);

  return (
    <section
      ref={sectionRef}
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
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{
                duration: reduceMotion ? 0 : 0.56,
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
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.07,
              ease: EASE,
            }}
            className="landing-copy max-w-[470px] pb-1 text-foreground-muted dark:text-dark-foreground-muted"
          >
            Paste the component, choose JSX or TSX, and decide whether to sort
            or deduplicate supported static Tailwind class values before
            reviewing the complete formatted source.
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
                duration: reduceMotion ? 0 : 0.85,
                ease: EASE,
              }}
              className="absolute inset-0 origin-left bg-border dark:bg-dark-border"
            />
            <motion.span
              style={{ scaleX: reduceMotion ? progress : springProgress }}
              className="absolute inset-0 origin-left bg-linear-to-r from-[#617F32] via-[#8CAF36] to-[#477C36] dark:from-[#D7EBA2] dark:via-[#AED222] dark:to-[#70C94B]"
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

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{
            duration: reduceMotion ? 0 : 0.42,
            delay: reduceMotion ? 0 : 0.16,
            ease: EASE,
          }}
          className="mt-8 flex flex-col gap-2 border-t border-border/70 pt-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between dark:border-dark-border/70"
        >
          <p className="text-[12px] font-medium text-foreground dark:text-dark-foreground">
            Your source stays yours. ClassFuse formats it for review.
          </p>
          <p className="font-mono text-[9px] leading-5 text-foreground-subtle dark:text-dark-foreground-subtle">
            JSX / TSX <span className="px-1 opacity-50">·</span> Static class values
            <span className="px-1 opacity-50">·</span> Behavior preserved
          </p>
        </motion.div>
      </div>
    </section>
  );
}
