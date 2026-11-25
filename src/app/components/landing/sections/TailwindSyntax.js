"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useIconHover } from "@animateicons/react";
import {
  CodeIcon,
  CopyCheckIcon,
  FileCodeIcon,
  LayersIcon,
  ListOrderedIcon,
} from "@animateicons/react/lucide";
import { FiCheck, FiCopy, FiShield } from "react-icons/fi";
import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];

const examples = [
  {
    id: "responsive",
    label: "Responsive",
    short: "md:",
    description:
      "Breakpoint prefixes stay attached to the utilities they qualify, from medium screens through wider layouts.",
    note: "md:, lg: and xl: remain part of the original class value.",
    Icon: LayersIcon,
    classes: [
      "grid",
      "grid-cols-1",
      "gap-4",
      "md:grid-cols-2",
      "lg:grid-cols-3",
      "xl:gap-6",
    ],
  },
  {
    id: "arbitrary",
    label: "Arbitrary values",
    short: "[ ]",
    description:
      "Bracket notation keeps custom values readable without changing the value inside the brackets.",
    note: "Arbitrary values stay in their original utility syntax.",
    Icon: CodeIcon,
    classes: [
      "absolute",
      "-right-[20%]",
      "top-[8%]",
      "h-[65vw]",
      "w-[65vw]",
      "blur-[80px]",
    ],
  },
  {
    id: "selectors",
    label: "Selectors",
    short: "[&]",
    description:
      "Nested selectors and composed variants remain intact as part of the same class value.",
    note: "Selector expressions are preserved; they are not evaluated.",
    Icon: ListOrderedIcon,
    classes: [
      "[&>span]:text-white",
      "[&_svg]:size-4",
      "[&:hover>span]:opacity-100",
      "group-hover:[&_svg]:translate-x-1",
    ],
  },
  {
    id: "states",
    label: "States",
    short: "hover:",
    description:
      "Interaction and accessibility states stay attached to their utilities, including hover, focus-visible and disabled.",
    note: "State variants remain explicit in the class value.",
    Icon: CopyCheckIcon,
    classes: [
      "hover:bg-zinc-100",
      "focus-visible:outline-none",
      "focus-visible:ring-2",
      "disabled:pointer-events-none",
      "disabled:opacity-50",
      "group-hover:translate-x-1",
    ],
  },
  {
    id: "dark",
    label: "Dark mode",
    short: "dark:",
    description:
      "Light and dark utilities can live together in one class value without losing their theme variants.",
    note: "dark: utilities stay in place alongside their base utilities.",
    Icon: FileCodeIcon,
    classes: [
      "bg-white",
      "text-zinc-900",
      "dark:bg-zinc-950",
      "dark:text-zinc-100",
      "dark:border-zinc-800",
    ],
  },
];

export default function TailwindSyntax() {
  const [activeId, setActiveId] = useState("arbitrary");
  const [copyState, setCopyState] = useState("idle");
  const copyTimeoutRef = useRef(null);
  const categoryNavRef = useRef(null);
  const categoryButtonRefs = useRef({});
  const reduceMotion = useReducedMotion();

  const activeExample =
    examples.find((example) => example.id === activeId) ?? examples[0];

  const classValue = activeExample.classes.join(" ");

  useEffect(() => {
    const categoryNav = categoryNavRef.current;
    const activeButton = categoryButtonRefs.current[activeId];

    if (
      !categoryNav ||
      !activeButton ||
      !window.matchMedia("(max-width: 639px)").matches
    ) {
      return;
    }

    const navRect = categoryNav.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();
    const buttonLeft = categoryNav.scrollLeft + buttonRect.left - navRect.left;
    const nextScrollLeft =
      buttonLeft - (categoryNav.clientWidth - activeButton.offsetWidth) / 2;

    categoryNav.scrollTo({
      left: Math.max(0, Math.min(nextScrollLeft, categoryNav.scrollWidth - categoryNav.clientWidth)),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeId, reduceMotion]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(classValue);
      setCopyState("copied");

      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }

      copyTimeoutRef.current = window.setTimeout(() => {
        setCopyState("idle");
      }, 1500);
    } catch {
      setCopyState("error");

      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }

      copyTimeoutRef.current = window.setTimeout(() => {
        setCopyState("idle");
      }, 1800);
    }
  };

  return (
    <section
      id="tailwind-syntax"
      aria-labelledby="tailwind-syntax-heading"
      className="landing-section border-t border-border bg-background dark:border-dark-border dark:bg-dark-background"
    >
      <div className="landing-container">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
          <SectionTitle title="Tailwind stays Tailwind" titleNum="06" />

          <div>
            <motion.h2
              id="tailwind-syntax-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: reduceMotion ? 0 : 0.56,
                ease: EASE,
              }}
              className="landing-heading max-w-[800px] text-foreground dark:text-dark-foreground"
            >
              Keep the syntax.
              <span className="mt-1 block text-foreground-muted dark:text-dark-foreground-muted">
                Lose only the formatting noise.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: reduceMotion ? 0 : 0.48,
                delay: reduceMotion ? 0 : 0.07,
                ease: EASE,
              }}
              className="landing-copy mt-5 max-w-[680px] text-foreground-muted dark:text-dark-foreground-muted"
            >
              ClassFuse normalizes supported static class values while keeping
              responsive variants, arbitrary values, states, selectors and
              dark-mode utilities intact. Tailwind ordering stays optional;
              duplicate/conflict cleanup is a separate opt-in.
            </motion.p>
          </div>
        </div>

        <div className="mt-9 sm:mt-11 lg:mt-14">
          <div
            ref={categoryNavRef}
            role="group"
            aria-label="Explore Tailwind syntax examples"
            className="relative flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain border-b border-border pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-dark-border sm:grid sm:grid-cols-3 sm:overflow-visible sm:overscroll-x-auto sm:border-b-0 sm:pb-0 lg:grid-cols-5 lg:gap-3"
          >
            {examples.map((example, index) => (
              <SyntaxCategoryButton
                key={example.id}
                example={example}
                index={index}
                active={activeId === example.id}
                onClick={() => {
                  setActiveId(example.id);
                  setCopyState("idle");
                }}
                buttonRef={(node) => {
                  categoryButtonRefs.current[example.id] = node;
                }}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeExample.id}
              id="tailwind-syntax-panel"
              role="region"
              aria-labelledby={"tailwind-syntax-tab-" + activeExample.id}
              aria-label={activeExample.label + " syntax example"}
              initial={reduceMotion ? false : { opacity: 0, y: 9 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{
                duration: reduceMotion ? 0 : 0.24,
                ease: EASE,
              }}
              className="grid min-w-0 grid-cols-1 gap-7 pt-6 sm:pt-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-14"
            >
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-text-green dark:text-brand-lime">
                  Syntax example / 0{examples.findIndex((item) => item.id === activeExample.id) + 1}
                </p>

                <h3 className="mt-2 text-[19px] font-semibold tracking-[-0.035em] text-foreground dark:text-dark-foreground sm:text-[22px]">
                  {activeExample.label}
                </h3>

                <p className="mt-2 max-w-[430px] text-[12px] leading-[1.8] text-foreground-muted dark:text-dark-foreground-muted sm:text-[13px]">
                  {activeExample.description}
                </p>

                <div className="mt-5 flex items-start gap-2.5">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-[6px] bg-brand-green/[0.08] text-brand-text-green dark:bg-brand-lime/[0.08] dark:text-brand-lime">
                    <FiShield aria-hidden="true" className="text-[12px]" />
                  </span>
                  <p className="max-w-[390px] text-[10px] leading-[1.7] text-foreground-subtle dark:text-dark-foreground-subtle">
                    {activeExample.note}
                  </p>
                </div>
              </div>

              <div className="min-w-0">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.13em] text-foreground-subtle dark:text-dark-foreground-subtle">
                      Class value
                    </p>
                    <p className="mt-1 text-[10px] text-foreground-muted dark:text-dark-foreground-muted">
                      {activeExample.classes.length} utility tokens
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    onClick={handleCopy}
                    whileHover={reduceMotion ? undefined : { y: -1 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    aria-label={
                      copyState === "copied"
                        ? "Class value copied"
                        : "Copy class value"
                    }
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[7px] border border-border bg-surface/65 px-3 text-[10px] font-semibold text-foreground-secondary transition-colors hover:border-brand-green/35 hover:text-brand-text-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/35 dark:border-dark-border dark:bg-dark-surface/60 dark:text-dark-foreground-muted dark:hover:border-brand-lime/35 dark:hover:text-brand-lime"
                  >
                    {copyState === "copied" ? (
                      <>
                        <FiCheck aria-hidden="true" className="text-[11px]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <FiCopy aria-hidden="true" className="text-[11px]" />
                        {copyState === "error" ? "Try again" : "Copy value"}
                      </>
                    )}
                  </motion.button>
                </div>

                <div className="flex min-w-0 flex-wrap gap-2">
                  {activeExample.classes.map((className, index) => {
                    const hasVariant = className.includes(":");

                    return (
                      <motion.span
                        key={activeExample.id + "-" + className}
                        initial={
                          reduceMotion
                            ? false
                            : { opacity: 0, y: 7, scale: 0.97 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.28,
                          delay: reduceMotion ? 0 : index * 0.035,
                          ease: EASE,
                        }}
                        className={
                          hasVariant
                            ? "inline-flex max-w-full items-center break-words rounded-[6px] border border-brand-green/20 bg-brand-green/[0.055] px-2.5 py-2 font-mono text-[10px] font-medium leading-[1.5] text-brand-text-green dark:border-brand-lime/20 dark:bg-brand-lime/[0.055] dark:text-brand-lime sm:text-[11px]"
                            : "inline-flex max-w-full items-center break-words rounded-[6px] border border-border bg-surface/55 px-2.5 py-2 font-mono text-[10px] font-medium leading-[1.5] text-foreground-secondary dark:border-dark-border dark:bg-dark-surface/45 dark:text-dark-foreground-muted sm:text-[11px]"
                        }
                      >
                        {className}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-5 dark:border-dark-border sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center text-brand-text-green dark:text-brand-lime">
              <FiCheck aria-hidden="true" className="text-[13px]" />
            </span>
            <p className="max-w-[630px] text-[10px] leading-[1.7] text-foreground-muted dark:text-dark-foreground-muted sm:text-[11px]">
              Only supported static class and className values are normalized.
              Dynamic expressions and component behavior stay outside this
              class-value cleanup.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-foreground-subtle dark:text-dark-foreground-subtle">
            <span>Ordering optional</span>
            <span aria-hidden="true" className="text-border dark:text-dark-border">/</span>
            <span>Cleanup opt-in</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function SyntaxCategoryButton({
  example,
  index,
  active,
  onClick,
  buttonRef,
  reduceMotion,
}) {
  const { ref, triggerProps } = useIconHover();
  const Icon = example.Icon;

  return (
    <motion.button
      {...triggerProps}
      ref={buttonRef}
      id={"tailwind-syntax-tab-" + example.id}
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-controls="tailwind-syntax-panel"
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      className="group relative flex min-h-12 w-[152px] shrink-0 snap-center items-center gap-2 rounded-[7px] px-2.5 py-2 text-left outline-none transition-colors hover:bg-surface-subtle/60 focus-visible:ring-2 focus-visible:ring-brand-green/35 dark:hover:bg-dark-surface-subtle/55 dark:focus-visible:ring-brand-lime/35 sm:w-auto sm:min-w-0 sm:shrink sm:gap-2.5 sm:px-3"
    >
      {active && (
        <motion.span
          layoutId="tailwind-syntax-active"
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 420, damping: 34 }
          }
          className="pointer-events-none absolute inset-0 rounded-[7px] border border-brand-green/25 bg-brand-green/[0.055] dark:border-brand-lime/20 dark:bg-brand-lime/[0.055]"
        />
      )}

      <span
        className={
          "relative z-10 flex size-7 shrink-0 items-center justify-center rounded-[6px] transition-colors " +
          (active
            ? "text-brand-text-green dark:text-brand-lime"
            : "text-foreground-subtle group-hover:text-brand-text-green dark:text-dark-foreground-subtle dark:group-hover:text-brand-lime")
        }
      >
        <Icon
          ref={ref}
          size={17}
          duration={0.75}
          aria-hidden="true"
          className="relative z-10"
        />
      </span>

      <span className="relative z-10 min-w-0">
        <span
          className={
            "block truncate text-[10px] font-semibold transition-colors sm:text-[11px] " +
            (active
              ? "text-foreground dark:text-dark-foreground"
              : "text-foreground-secondary dark:text-dark-foreground-muted")
          }
        >
          {example.label}
        </span>
        <span className="mt-0.5 block font-mono text-[8px] text-foreground-subtle dark:text-dark-foreground-subtle">
          {example.short}
        </span>
      </span>

      <span className="sr-only">
        Example {index + 1} of {examples.length}
      </span>
    </motion.button>
  );
}
