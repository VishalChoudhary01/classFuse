"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import SectionTitle from "../../presentation/SectionTitle";

const faqs = [
  {
    id: "what-formats",
    question: "What does ClassFuse format?",
    answer:
      "ClassFuse formats complete JavaScript/JSX and TypeScript/TSX component source. It also applies Tailwind-aware cleanup to supported static class and className values inside the component.",
  },
  {
    id: "not-only-classes",
    question: "Is ClassFuse only for HTML class strings?",
    answer:
      "No. The main workflow accepts a complete component or source file. The JSX/TSX parser formats the component source, while Tailwind-aware processing works inside supported static class and className values.",
  },
  {
    id: "parsers",
    question: "Does it support both JSX and TSX?",
    answer:
      "Yes. Choose JSX for JavaScript with JSX or TSX for TypeScript with JSX in the source editor header.",
  },
  {
    id: "preservation",
    question: "Will it change my component logic?",
    answer:
      "No. ClassFuse formats source; it does not run or refactor your component. Functions, hooks, props, event handlers, expressions, JSX children and Motion properties are preserved.",
  },
  {
    id: "dynamic-values",
    question: "What happens to dynamic class values?",
    answer:
      "Runtime expressions and template interpolations remain intact and in their original order. Safe static portions of a template literal can be normalized independently. Helper calls such as cn() and clsx() are preserved in the current version.",
  },
  {
    id: "sorting",
    question: "Can I sort Tailwind classes?",
    answer:
      "Yes. Tailwind ordering is optional. When sorting is off, supported class values have their whitespace normalized while their original utility sequence is kept.",
  },
  {
    id: "duplicates",
    question: "Can it remove duplicate or conflicting utilities?",
    answer:
      "Yes, when you enable duplicate/conflict cleanup with Tailwind ordering. This cleanup is not silently applied when sorting is off.",
  },
  {
    id: "account",
    question: "Do I need an account?",
    answer:
      "An active signed-in account is required to open the formatter workspace. When you are signed out, the existing sign-in flow takes you back to /tool after authentication.",
  },
  {
    id: "execution",
    question: "Does ClassFuse execute or preview my component?",
    answer:
      "No. ClassFuse parses and formats source code only. It does not execute pasted code, mount the component or render a live preview.",
  },
];

const EASE = [0.22, 1, 0.36, 1];

function ExpandMark({ active, reduceMotion }) {
  return (
    <span
      aria-hidden="true"
      className={
        "flex size-8 shrink-0 items-center justify-center rounded-[3px] border transition-colors duration-200 " +
        (active
          ? "border-brand-lime/35 bg-brand-lime/[0.08] text-brand-text-green dark:text-brand-lime"
          : "border-border bg-surface-subtle/55 text-foreground-muted group-hover:border-brand-lime/35 group-hover:text-brand-text-green dark:border-dark-border dark:bg-dark-surface-subtle/35 dark:text-dark-foreground-muted dark:group-hover:text-brand-lime")
      }
    >
      <svg viewBox="0 0 16 16" className="size-4" fill="none">
        <motion.path
          d="M3 8H13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <motion.path
          d="M8 3V13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={false}
          animate={{ scaleY: active ? 0 : 1, opacity: active ? 0 : 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.18, ease: EASE }}
          style={{ transformOrigin: "center" }}
        />
      </svg>
    </span>
  );
}

function FAQItem({ faq, index, active, onToggle, reduceMotion }) {
  const buttonId = `faq-trigger-${faq.id}`;
  const panelId = `faq-panel-${faq.id}`;

  return (
    <div className="border-b border-border last:border-b-0 dark:border-dark-border">
      <div
        className={
          "relative rounded-[4px] px-2 transition-colors duration-200 sm:px-3 " +
          (active
            ? "bg-brand-lime/[0.045] dark:bg-brand-lime/[0.035]"
            : "bg-transparent")
        }
      >
        <span
          aria-hidden="true"
          className={
            "absolute bottom-3 left-0 top-3 w-[2px] rounded-[2px] bg-brand-lime transition-opacity duration-200 " +
            (active ? "opacity-100" : "opacity-0")
          }
        />

        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={active}
          aria-controls={panelId}
          className="group flex w-full items-start gap-3 rounded-[3px] px-2 py-4 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-green dark:focus-visible:ring-brand-lime sm:gap-4 sm:px-3 sm:py-[18px]"
        >
          <span
            className={
              "mt-[5px] w-6 shrink-0 font-mono text-[9px] font-medium tabular-nums transition-colors " +
              (active
                ? "text-brand-text-green dark:text-brand-lime"
                : "text-foreground-subtle dark:text-dark-foreground-subtle")
            }
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <span
            className={
              "min-w-0 flex-1 pr-1 text-[13px] font-semibold leading-[1.55] tracking-[-0.02em] transition-colors sm:text-[14px] " +
              (active
                ? "text-foreground dark:text-dark-foreground"
                : "text-foreground-secondary group-hover:text-foreground dark:text-dark-foreground-muted dark:group-hover:text-dark-foreground")
            }
          >
            {faq.question}
          </span>

          <ExpandMark active={active} reduceMotion={reduceMotion} />
        </button>

        <motion.div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          aria-hidden={!active}
          inert={!active}
          initial={false}
          animate={{
            height: active ? "auto" : 0,
            opacity: active ? 1 : 0,
          }}
          transition={{
            height: {
              duration: reduceMotion ? 0 : 0.28,
              ease: EASE,
            },
            opacity: {
              duration: reduceMotion ? 0 : 0.18,
            },
          }}
          className="overflow-hidden"
        >
          <div className="pb-5 pl-10 pr-3 sm:pb-6 sm:pl-[52px] sm:pr-8">
            <p className="max-w-[650px] text-[12px] leading-[1.85] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12.5px] sm:leading-[1.9]">
              {faq.answer}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [activeId, setActiveId] = useState(faqs[0].id);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-[8%] size-[460px] rounded-full bg-brand-lime/[0.025] blur-[160px] dark:bg-brand-lime/[0.018]"
      />

      <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-9 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 lg:px-10 xl:gap-20 xl:px-14 2xl:px-16">
        <div className="max-w-[560px]">
          <SectionTitle title="Practical questions" titleNum="08" />

          <motion.h2
            id="faq-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: reduceMotion ? 0 : 0.56, ease: EASE }}
            className="mt-6 text-balance text-[clamp(2.1rem,3.8vw,3.55rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-foreground dark:text-dark-foreground"
          >
            Clear answers.
            <span className="block text-foreground-muted dark:text-dark-foreground-muted">
              No guesswork.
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
            className="mt-5 max-w-[430px] text-[13px] leading-[1.85] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px]"
          >
            What ClassFuse formats, what it leaves untouched, and how the
            formatter workspace works.
          </motion.p>

          <div className="mt-7 max-w-[390px] border-l border-brand-lime/45 pl-4">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.13em] text-brand-text-green dark:text-brand-lime">
              The short version
            </p>
            <p className="mt-2 text-[12px] leading-[1.8] text-foreground-muted dark:text-dark-foreground-muted">
              Whole-component formatting. Optional Tailwind ordering, with
              duplicate cleanup available alongside sorting. Your source is
              formatted, never executed.
            </p>
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.52,
            delay: reduceMotion ? 0 : 0.06,
            ease: EASE,
          }}
          className="min-w-0 border-y border-border py-1 dark:border-dark-border"
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              index={index}
              active={activeId === faq.id}
              onToggle={() =>
                setActiveId((current) => (current === faq.id ? null : faq.id))
              }
              reduceMotion={reduceMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
