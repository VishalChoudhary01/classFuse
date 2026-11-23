"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import {
  BlocksIcon,
  ComponentIcon,
  SparklesIcon,
} from "@animateicons/react/lucide";

import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];

const useCases = [
  {
    id: "ai-output",
    number: "01",
    label: "AI-assisted output",
    title: "Generated code is a starting point.",
    description:
      "Format generated JSX or TSX before you review and integrate it. Clean supported Tailwind values while keeping the component’s behavior and expressions intact.",
    context: "GeneratedCard.jsx",
    Icon: SparklesIcon,
    lines: [
      'import { motion } from "motion/react";',
      "",
      "export function GeneratedCard({ selected, onSelect }) {",
      "  return (",
      "    <motion.button",
      '      className={selected ? "ring-2 ring-lime-500" : "ring-0"}',
      "      onClick={onSelect}",
      "      whileHover={{ y: -2 }}",
      "    >",
      "      Review this component",
      "    </motion.button>",
      "  );",
      "}",
    ],
    focusLine: 5,
    note: "Dynamic class expression stays in place",
  },
  {
    id: "daily-react",
    number: "02",
    label: "Everyday React & Next.js",
    title: "Keep everyday components readable.",
    description:
      "Bring consistency to components with long opening tags, nested JSX, props and Tailwind values spread across multiple lines.",
    context: "AccountOverview.jsx",
    Icon: ComponentIcon,
    lines: [
      "export function AccountOverview({ user, onEdit }) {",
      "  return (",
      '    <section className="flex flex-col gap-5 rounded-xl p-6">',
      '      <header className="flex items-center justify-between">',
      "        <h2>{user.name}</h2>",
      '        <button onClick={onEdit} className="text-sm font-medium">',
      "          Edit profile",
      "        </button>",
      "      </header>",
      '      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">',
      "        {user.details.map((detail) => (",
      '          <p key={detail.id}>{detail.value}</p>',
      "        ))}",
      "      </div>",
      "    </section>",
      "  );",
      "}",
    ],
    focusLine: 9,
    note: "Nested JSX and props remain part of the source",
  },
  {
    id: "design-system",
    number: "03",
    label: "Reusable UI & design systems",
    title: "Make shared components easier to scan.",
    description:
      "Keep utility-heavy components easier to review. Apply Tailwind ordering when a consistent class sequence helps your team.",
    context: "Button.jsx",
    Icon: BlocksIcon,
    lines: [
      "export function Button({ variant, children, className }) {",
      '  const variants = {',
      '    primary: "bg-lime-600 text-white",',
      '    secondary: "border border-zinc-300 text-zinc-900",',
      "  };",
      "",
      "  return (",
      "    <button",
      '      className={variant === "primary" ? "inline-flex items-center gap-2 rounded-md bg-lime-600 px-4 py-2" : "inline-flex items-center gap-2 rounded-md border px-4 py-2"}',
      "    >",
      "      {children}",
      "    </button>",
      "  );",
      "}",
    ],
    focusLine: 8,
    note: "Variant logic remains part of the component",
  },
];

function UseCaseSelector({ item, active, onSelect, index, reduceMotion }) {
  const { ref, triggerProps } = useIconHover();
  const Icon = item.Icon;

  return (
    <motion.button
      type="button"
      {...triggerProps}
      aria-pressed={active}
      onClick={onSelect}
      initial={reduceMotion ? false : { opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduceMotion ? 0 : 0.42,
        delay: reduceMotion ? 0 : index * 0.07,
        ease: EASE,
      }}
      className={
        "group relative flex w-full items-start gap-3.5 rounded-[7px] border-b border-border px-3 py-4 text-left transition-colors duration-300 dark:border-dark-border sm:gap-4 sm:px-4 " +
        (active
          ? "bg-brand-lime/[0.07] dark:bg-brand-lime/[0.055]"
          : "hover:bg-surface-subtle/70 dark:hover:bg-dark-surface-subtle/60")
      }
    >
      <span
        aria-hidden="true"
        className={
          "absolute inset-y-0 left-0 w-[2px] origin-top transition-transform duration-300 " +
          (active ? "scale-y-100 bg-brand-lime" : "scale-y-0 bg-transparent")
        }
      />

      <span
        className={
          "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[7px] border transition-colors duration-300 " +
          (active
            ? "border-brand-lime/35 text-brand-text-green dark:text-brand-lime"
            : "border-border text-foreground-muted group-hover:text-brand-text-green dark:border-dark-border dark:text-dark-foreground-muted dark:group-hover:text-brand-lime")
        }
      >
        <Icon ref={ref} size={18} duration={0.78} aria-hidden="true" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="mb-1 block font-mono text-[8px] font-semibold tracking-[0.13em] text-foreground-subtle dark:text-dark-foreground-subtle">
          {item.number} / USE CASE
        </span>
        <span
          className={
            "block text-[13px] font-semibold tracking-[-0.02em] transition-colors duration-200 sm:text-[14px] " +
            (active
              ? "text-foreground dark:text-dark-foreground"
              : "text-foreground-muted group-hover:text-foreground dark:text-dark-foreground-muted dark:group-hover:text-dark-foreground")
          }
        >
          {item.label}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={
          "mt-3 size-1.5 shrink-0 rounded-full transition-colors duration-300 " +
          (active ? "bg-brand-lime" : "bg-border dark:bg-dark-border")
        }
      />
    </motion.button>
  );
}

function SourceLine({ line, index, focused }) {
  return (
    <div
      className={
        "flex min-w-max gap-4 px-3 py-[2px] transition-colors duration-200 sm:px-4 " +
        (focused ? "bg-brand-lime/[0.075] dark:bg-brand-lime/[0.065]" : "")
      }
    >
      <span className="w-5 shrink-0 select-none text-right font-mono text-[9px] leading-[1.85] text-editor-text-muted/70 dark:text-dark-editor-text-muted/70">
        {index + 1}
      </span>
      <span className="whitespace-pre font-mono text-[10px] leading-[1.85] text-editor-text dark:text-dark-editor-text sm:text-[11px]">
        {line || " "}
      </span>
    </div>
  );
}

function ExamplePanel({ activeCase, reduceMotion }) {
  const Icon = activeCase.Icon;

  return (
    <div className="relative min-w-0 overflow-hidden rounded-[10px] border border-editor-border bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor">
      <div className="flex min-h-12 items-center justify-between gap-3 border-b border-editor-border px-3 dark:border-dark-editor-border sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-[6px] border border-brand-lime/20 text-brand-text-green dark:text-brand-lime">
            <Icon size={15} duration={0.75} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-editor-text-muted dark:text-dark-editor-text-muted">
              Example source
            </p>
            <p className="truncate font-mono text-[10px] text-editor-text dark:text-dark-editor-text">
              {activeCase.context}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-[6px] border border-editor-border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-editor-text-muted dark:border-dark-editor-border dark:text-dark-editor-text-muted">
          JSX
        </span>
      </div>

      <div className="min-h-[310px] overflow-x-auto py-4 sm:min-h-[350px] sm:py-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCase.id}
            initial={reduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE }}
          >
            {activeCase.lines.map((line, index) => (
              <SourceLine
                key={activeCase.id + "-" + index}
                line={line}
                index={index}
                focused={index === activeCase.focusLine}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 border-t border-editor-border px-3 dark:border-dark-editor-border sm:px-4">
        <span className="font-mono text-[8px] text-editor-text-muted dark:text-dark-editor-text-muted">
          {activeCase.note}
        </span>
        <span className="font-mono text-[8px] text-editor-text-muted/70 dark:text-dark-editor-text-muted/70">
          Illustrative fragment · not executed
        </span>
      </div>
    </div>
  );
}

export default function UseCasesSection() {
  const [activeId, setActiveId] = useState(useCases[0].id);
  const reduceMotion = useReducedMotion();
  const activeCase =
    useCases.find((item) => item.id === activeId) ?? useCases[0];

  return (
    <section
      id="use-cases"
      aria-labelledby="use-cases-heading"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 top-[6%] size-[500px] rounded-full bg-brand-lime/[0.03] blur-[165px] dark:bg-brand-lime/[0.02]"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="mb-10 grid grid-cols-1 gap-6 lg:mb-14 lg:grid-cols-[0.78fr_1.22fr] lg:items-end lg:gap-16">
          <div className="max-w-[620px]">
            <SectionTitle titleNum="05" title="Made for component work" />
            <motion.h2
              id="use-cases-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: reduceMotion ? 0 : 0.58, ease: EASE }}
              className="mt-6 text-balance text-[clamp(2.1rem,3.8vw,3.55rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-foreground dark:text-dark-foreground"
            >
              When the component is ready,
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">
                make the source easier to work with.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: reduceMotion ? 0 : 0.52,
              delay: reduceMotion ? 0 : 0.08,
              ease: EASE,
            }}
            className="max-w-[490px] pb-1 text-[13px] leading-[1.85] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px]"
          >
            ClassFuse fits into the moments when component code arrives quickly
            but still deserves a careful, readable finish.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.78fr_1.22fr] lg:gap-6">
          <div className="min-w-0 border-y border-border dark:border-dark-border">
            <div className="border-b border-border py-3 dark:border-dark-border">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-foreground-subtle dark:text-dark-foreground-subtle">
                Find your moment
              </p>
            </div>

            {useCases.map((item, index) => (
              <UseCaseSelector
                key={item.id}
                item={item}
                index={index}
                active={activeId === item.id}
                onSelect={() => setActiveId(item.id)}
                reduceMotion={reduceMotion}
              />
            ))}

            <p className="max-w-[420px] py-4 text-[10px] leading-5 text-foreground-subtle dark:text-dark-foreground-subtle">
              Choose a scenario to see the kind of component source developers
              may bring to ClassFuse.
            </p>
          </div>

          <div className="min-w-0">
            <ExamplePanel activeCase={activeCase} reduceMotion={reduceMotion} />
          </div>
        </div>
      </div>
    </section>
  );
}
