"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import {
  CodeIcon,
  CopyCheckIcon,
  FileCodeIcon,
  HistoryIcon,
  LayersIcon,
  ListOrderedIcon,
} from "@animateicons/react/lucide";

import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];

const capabilities = [
  {
    number: "01",
    label: "SOURCE",
    title: "Complete component formatting",
    description: "Format JSX and TSX source—not only the class attribute. Keep imports, component structure and expressions in context.",
    Icon: FileCodeIcon,
    kind: "source",
    className: "md:col-span-2 xl:col-span-7 xl:row-span-2",
  },
  {
    number: "02",
    label: "TAILWIND",
    title: "Tailwind-aware class cleanup",
    description: "Compact supported multiline static class values while preserving responsive variants, arbitrary values, selectors and dark-mode utilities.",
    Icon: LayersIcon,
    kind: "tailwind",
    className: "md:col-span-1 xl:col-span-5",
  },
  {
    number: "03",
    label: "ORDER",
    title: "Optional Tailwind ordering",
    description: "Apply the Tailwind-aware ordering pass when you want a predictable class sequence. Leave the original order in place when you prefer.",
    Icon: ListOrderedIcon,
    kind: "order",
    className: "md:col-span-1 xl:col-span-3",
  },
  {
    number: "04",
    label: "CONTROL",
    title: "Duplicate and conflict cleanup",
    description: "Enable duplicate/conflict cleanup with Tailwind ordering. Classes are not silently removed when the option is off.",
    Icon: CopyCheckIcon,
    kind: "duplicates",
    className: "md:col-span-1 xl:col-span-2",
  },
  {
    number: "05",
    label: "DYNAMIC",
    title: "Dynamic values stay dynamic",
    description: "Keep runtime expressions and template interpolations intact. Only supported static class segments are normalized.",
    Icon: CodeIcon,
    kind: "dynamic",
    className: "md:col-span-1 xl:col-span-6",
  },
  {
    number: "06",
    label: "HISTORY",
    title: "Copy now. Return later.",
    description: "Copy the formatted result immediately. Sign in to save and revisit your recent formatting work in your account.",
    Icon: HistoryIcon,
    kind: "history",
    className: "md:col-span-2 xl:col-span-6",
  },
];

function CapabilityArtwork({ kind }) {
  if (kind === "source") {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_0.72fr]">
        <div className="rounded-[10px] border border-editor-border bg-editor/80 p-3 dark:border-dark-editor-border dark:bg-dark-editor/80">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-editor-code-danger/70 dark:bg-dark-editor-code-danger/70" />
            <span className="size-1.5 rounded-full bg-brand-gold/70" />
            <span className="size-1.5 rounded-full bg-brand-green/70" />
            <span className="ml-auto font-mono text-[8px] text-editor-text-muted dark:text-dark-editor-text-muted">FeatureCard.jsx</span>
          </div>
          <div className="space-y-2 font-mono text-[9px] leading-4 text-editor-text-muted dark:text-dark-editor-text-muted">
            <p><span className="text-brand-text-green dark:text-brand-lime">import</span> {"{ motion }"}</p>
            <p><span className="text-brand-text-green dark:text-brand-lime">export function</span> FeatureCard()</p>
            <p className="pl-3 text-editor-success dark:text-dark-editor-success">{"<motion.button"}</p>
            <p className="pl-6">className="…"</p>
            <p className="pl-3 text-editor-success dark:text-dark-editor-success">{"</motion.button>"}</p>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-2 border-l border-border pl-3 dark:border-dark-border sm:pl-4">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-foreground-subtle dark:text-dark-foreground-subtle">Whole source</span>
          <span className="text-[12px] font-semibold text-foreground dark:text-dark-foreground">Imports. JSX. Expressions.</span>
          <span className="text-[10px] leading-5 text-foreground-muted dark:text-dark-foreground-muted">One component formatting pass.</span>
        </div>
      </div>
    );
  }

  if (kind === "tailwind") {
    return (
      <div className="flex flex-wrap items-center gap-1.5 border-l border-brand-lime/45 pl-3">
        {["md:grid-cols-2", "dark:bg-zinc-950", "[&>svg]:size-4", "hover:opacity-100"].map((token) => (
          <span key={token} className="rounded-[6px] border border-editor-border bg-editor/70 px-2 py-1 font-mono text-[8px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor/70 dark:text-dark-editor-text-muted">{token}</span>
        ))}
      </div>
    );
  }

  if (kind === "order") {
    return (
      <div className="flex items-center gap-2 font-mono text-[8px]">
        <span className="text-foreground-subtle dark:text-dark-foreground-subtle">utilities</span>
        <span className="h-px min-w-3 flex-1 bg-border dark:bg-dark-border" />
        <span className="rounded-[6px] border border-brand-lime/25 bg-brand-lime/[0.07] px-2 py-1 text-brand-text-green dark:text-brand-lime">order optional</span>
      </div>
    );
  }

  if (kind === "duplicates") {
    return (
      <div className="flex items-center gap-2 font-mono text-[9px]">
        <span className="rounded-[6px] border border-editor-code-danger/35 bg-editor-code-danger/[0.07] px-2 py-1 text-editor-code-danger dark:border-dark-editor-code-danger/35 dark:bg-dark-editor-code-danger/[0.07] dark:text-dark-editor-code-danger">gap-4 ×2</span>
        <span className="text-foreground-subtle dark:text-dark-foreground-subtle">→</span>
        <span className="rounded-[6px] border border-brand-lime/25 bg-brand-lime/[0.07] px-2 py-1 text-brand-text-green dark:text-brand-lime">gap-4</span>
        <span className="ml-auto text-[8px] text-foreground-subtle dark:text-dark-foreground-subtle">opt-in</span>
      </div>
    );
  }

  if (kind === "dynamic") {
    return (
      <div className="overflow-hidden border-l border-brand-lime/45 pl-3 font-mono text-[9px] leading-5">
        <p className="text-editor-text-muted dark:text-dark-editor-text-muted">
          {"className={ "}
          <span className="text-brand-text-green dark:text-brand-lime">isActive</span>
          {" ? "}
          <span className="text-editor-success dark:text-dark-editor-success">"bg-lime-500"</span>
          {" : "}
          <span className="text-editor-success dark:text-dark-editor-success">"bg-zinc-900"</span>
          {" }"}
        </p>
        <p className="mt-1 text-[8px] text-foreground-subtle dark:text-dark-foreground-subtle">Runtime expression preserved</p>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-[7px] border border-border bg-surface-subtle text-brand-text-green dark:border-dark-border dark:bg-dark-surface-subtle dark:text-brand-lime">
        <span className="font-mono text-[11px]">01</span>
      </div>
      <div className="min-w-0 flex-1 border-l border-brand-lime/45 pl-3">
        <p className="truncate text-[10px] font-semibold text-foreground dark:text-dark-foreground">FeatureCard.jsx</p>
        <p className="mt-1 font-mono text-[8px] text-foreground-subtle dark:text-dark-foreground-subtle">Saved formatting history</p>
      </div>
      <span className="font-mono text-[8px] text-brand-text-green dark:text-brand-lime">ACCOUNT</span>
    </div>
  );
}

function CapabilityCard({ capability, index, reduceMotion }) {
  const { ref, triggerProps } = useIconHover();
  const Icon = capability.Icon;
  const isLarge = capability.kind === "source";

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
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : index * 0.055, ease: EASE }}
      className={
        "group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-border bg-surface/55 p-4 transition-[background-color,border-color] duration-300 motion-reduce:transition-none hover:border-brand-lime/45 hover:bg-surface dark:border-dark-border dark:bg-dark-surface/45 dark:hover:border-brand-lime/35 dark:hover:bg-dark-surface sm:p-5 " +
        capability.className
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-brand-lime/[0.075] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none dark:from-brand-lime/[0.055]"
      />

      <div className="relative z-10 mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-[9px] font-semibold tracking-[0.13em] text-foreground-subtle transition-colors duration-300 motion-reduce:transition-none group-hover:text-brand-text-green dark:text-dark-foreground-subtle dark:group-hover:text-brand-lime">
          {capability.number} <span className="mx-1 text-border dark:text-dark-border">/</span> {capability.label}
        </span>
        <span className="relative flex size-8 shrink-0 items-center justify-center rounded-[8px] text-brand-text-green transition-colors duration-300 motion-reduce:transition-none group-hover:text-brand-green dark:text-brand-lime dark:group-hover:text-[#d7ee91]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-full bg-brand-lime/20 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
          />
          <Icon
            ref={ref}
            size={19}
            duration={0.8}
            aria-hidden="true"
            className="relative z-10 transition-transform duration-300 group-hover:scale-[1.06] motion-reduce:transition-none"
          />
        </span>
      </div>
      <h3 className="relative z-10 max-w-[420px] text-[14px] font-semibold tracking-[-0.025em] text-foreground transition-colors duration-300 motion-reduce:transition-none group-hover:text-brand-text-green dark:text-dark-foreground dark:group-hover:text-brand-lime sm:text-[15px]">
        {capability.title}
      </h3>
      <p className="relative z-10 mt-2 max-w-[500px] text-[11px] leading-[1.75] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12px]">
        {capability.description}
      </p>
      <div className={isLarge ? "relative z-10 mt-auto pt-5" : "relative z-10 mt-auto pt-4"}>
        <CapabilityArtwork kind={capability.kind} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-5 right-5 z-10 h-[2px] origin-left scale-x-0 bg-brand-lime/80 transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
      />
    </motion.article>
  );
}

export default function CapabilitiesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-44 top-[4%] size-[520px] rounded-full bg-brand-lime/[0.035] blur-[170px] dark:bg-brand-lime/[0.022]" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="mb-10 grid grid-cols-1 gap-6 lg:mb-14 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
          <SectionTitle titleNum="04" title="The details" />
          <div>
            <motion.h2
              id="capabilities-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: reduceMotion ? 0 : 0.58, ease: EASE }}
              className="max-w-[820px] text-balance text-[clamp(2.1rem,3.9vw,3.75rem)] font-semibold leading-[1.01] tracking-[-0.055em] text-foreground dark:text-dark-foreground"
            >
              The details matter.
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">So does the code around them.</span>
            </motion.h2>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: reduceMotion ? 0 : 0.52, delay: reduceMotion ? 0 : 0.08, ease: EASE }}
              className="mt-5 max-w-[700px] text-[13px] leading-[1.85] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px]"
            >
              ClassFuse combines whole-source formatting with focused Tailwind-aware processing, so you can improve readability without turning formatting into a refactor.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:auto-rows-[210px] xl:grid-cols-12">
          {capabilities.map((capability, index) => (
            <CapabilityCard key={capability.number} capability={capability} index={index} reduceMotion={reduceMotion} />
          ))}
        </div>
      </div>
    </section>
  );
}
