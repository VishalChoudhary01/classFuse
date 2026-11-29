"use client";

import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import { FileCodeIcon } from "@animateicons/react/lucide/file-code-icon";
import { LayersIcon } from "@animateicons/react/lucide/layers-icon";
import { CodeIcon } from "@animateicons/react/lucide/code-icon";
import { ListOrderedIcon } from "@animateicons/react/lucide/list-ordered-icon";
import { CopyCheckIcon } from "@animateicons/react/lucide/copy-check-icon";
import { ShieldCheckIcon } from "@animateicons/react/lucide/shield-check-icon";

import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];

const capabilities = [
  {
    number: "01",
    label: "SOURCE",
    title: "Complete component formatting",
    description:
      "Format complete JSX and TSX component source—not only a detached class attribute. Keep imports, JSX structure and expressions in context.",
    Icon: FileCodeIcon,
    kind: "source",
    className: "md:col-span-2 xl:col-span-7 xl:row-span-2",
  },
  {
    number: "02",
    label: "STRUCTURE",
    title: "Consistent source layout",
    description:
      "Use consistent indentation and source formatting. Safe import declarations with specifiers are compacted without reordering imports or removing unused ones.",
    Icon: LayersIcon,
    kind: "structure",
    className: "md:col-span-1 xl:col-span-5",
  },
  {
    number: "03",
    label: "STATIC VALUES",
    title: "Static class-value normalization",
    description:
      "Normalize supported whitespace in static class and className values while preserving dynamic expressions and template interpolations.",
    Icon: CodeIcon,
    kind: "static",
    className: "md:col-span-1 xl:col-span-3",
  },
  {
    number: "04",
    label: "ORDER",
    title: "Optional Tailwind ordering",
    description:
      "Apply Tailwind-aware utility ordering when you want a predictable, readable sequence. Leave the original order when you prefer.",
    Icon: ListOrderedIcon,
    kind: "order",
    className: "md:col-span-1 xl:col-span-2",
  },
  {
    number: "05",
    label: "CLEANUP",
    title: "Opt-in duplicate/conflict cleanup",
    description:
      "Remove exact duplicates and recognized conflicting utilities only when the cleanup option is enabled with Tailwind ordering.",
    Icon: CopyCheckIcon,
    kind: "cleanup",
    className: "md:col-span-1 xl:col-span-6",
  },
  {
    number: "06",
    label: "PRESERVATION",
    title: "Component behavior preserved",
    description:
      "Keep hooks, props, handlers, Motion settings, expressions and JSX children intact. ClassFuse formats source; it does not execute or refactor the component.",
    Icon: ShieldCheckIcon,
    kind: "preserve",
    className: "md:col-span-2 xl:col-span-6",
  },
];

function CapabilityArtwork({ kind }) {
  if (kind === "source") {
    return (
      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 overflow-hidden rounded-[10px] border border-editor-border bg-editor/85 p-3 dark:border-dark-editor-border dark:bg-dark-editor/85 sm:p-4">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-editor-code-danger/70 dark:bg-dark-editor-code-danger/70" />
            <span className="size-1.5 rounded-full bg-brand-gold/70" />
            <span className="size-1.5 rounded-full bg-brand-green/70" />
            <span className="ml-auto font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
              FeatureCard.jsx
            </span>
          </div>

          <div className="space-y-1.5 overflow-hidden font-mono text-[10px] leading-[1.65] text-editor-text-muted dark:text-dark-editor-text-muted sm:text-[11px]">
            <p>
              <span className="text-brand-text-green dark:text-brand-lime">import</span>{" "}
              {"{ motion }"}
            </p>
            <p>
              <span className="text-brand-text-green dark:text-brand-lime">export function</span>{" "}
              FeatureCard({"{"} isActive {"}"})
            </p>
            <p className="pl-3 text-editor-success dark:text-dark-editor-success">
              {"return ("}
            </p>
            <p className="pl-6 text-editor-success dark:text-dark-editor-success">
              {"<motion.button"}
            </p>
            <p className="truncate pl-9">
              className={"{"} isActive ? activeClass : baseClass {"}"}
            </p>
            <p className="pl-6 text-editor-success dark:text-dark-editor-success">
              {"</motion.button>"}
            </p>
            <p className="pl-3 text-editor-success dark:text-dark-editor-success">
              {");"}
            </p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-center gap-3 border-l border-border pl-4 dark:border-dark-border lg:pl-5">
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-foreground-subtle dark:text-dark-foreground-subtle">
            Whole source
          </span>
          <p className="text-[17px] font-semibold leading-[1.25] tracking-[-0.035em] text-foreground dark:text-dark-foreground sm:text-[19px]">
            Imports. JSX. Expressions.
          </p>
          <p className="max-w-[220px] text-[11px] leading-[1.7] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12px]">
            One complete component formatting pass.
          </p>
        </div>
      </div>
    );
  }

  if (kind === "structure") {
    const steps = [
      { number: "01", label: "Imports" },
      { number: "02", label: "Component" },
      { number: "03", label: "JSX tree" },
    ];

    return (
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5 sm:gap-2">
        {steps.map((step, index) => (
          <div key={step.number} className="contents">
            <div className="flex min-w-0 flex-col gap-1.5 rounded-[8px] border border-border bg-surface-subtle/65 px-2.5 py-2.5 dark:border-dark-border dark:bg-dark-surface-subtle/60 sm:px-3">
              <span className="font-mono text-[8px] text-brand-text-green dark:text-brand-lime">
                {step.number}
              </span>
              <span className="truncate text-[10px] font-semibold text-foreground dark:text-dark-foreground sm:text-[11px]">
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 ? (
              <span aria-hidden="true" className="font-mono text-[11px] text-brand-text-green dark:text-brand-lime">
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
    );
  }

  if (kind === "static") {
    return (
      <div className="flex min-w-0 flex-col gap-2.5 border-l border-brand-lime/45 pl-3">
        <div className="min-w-0">
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-foreground-subtle dark:text-dark-foreground-subtle">
            Before
          </span>
          <p className="mt-1 overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[9px] text-foreground-muted line-through decoration-foreground-subtle/60 dark:text-dark-foreground-muted">
            {"px-4    bg-zinc-950"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-[6px] border border-brand-lime/25 bg-brand-lime/[0.07] px-2 py-1 font-mono text-[9px] text-brand-text-green dark:text-brand-lime">
            px-4
          </span>
          <span className="rounded-[6px] border border-brand-lime/25 bg-brand-lime/[0.07] px-2 py-1 font-mono text-[9px] text-brand-text-green dark:text-brand-lime">
            bg-zinc-950
          </span>
          <span className="ml-auto font-mono text-[8px] text-foreground-subtle dark:text-dark-foreground-subtle">
            normalized
          </span>
        </div>
      </div>
    );
  }

  if (kind === "order") {
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {[
          { label: "layout", number: "01" },
          { label: "spacing", number: "02" },
          { label: "color", number: "03" },
        ].map((item) => (
          <span
            key={item.number}
            className="inline-flex items-center gap-1 rounded-[6px] border border-editor-border bg-editor/70 px-2 py-1.5 font-mono text-[8px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor/70 dark:text-dark-editor-text-muted"
          >
            <span className="text-brand-text-green dark:text-brand-lime">{item.number}</span>
            {item.label}
          </span>
        ))}
      </div>
    );
  }

  if (kind === "cleanup") {
    return (
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1.5 rounded-[7px] border border-editor-code-danger/25 bg-editor-code-danger/[0.06] px-2.5 py-2 dark:border-dark-editor-code-danger/25 dark:bg-dark-editor-code-danger/[0.06]">
          <span className="font-mono text-[10px] text-editor-code-danger line-through dark:text-dark-editor-code-danger">
            gap-4
          </span>
          <span className="font-mono text-[10px] text-editor-code-danger line-through dark:text-dark-editor-code-danger">
            gap-4
          </span>
        </div>
        <span aria-hidden="true" className="font-mono text-[12px] text-foreground-subtle dark:text-dark-foreground-subtle">
          →
        </span>
        <span className="rounded-[7px] border border-brand-lime/25 bg-brand-lime/[0.08] px-3 py-2 font-mono text-[10px] font-medium text-brand-text-green dark:text-brand-lime">
          gap-4
        </span>
        <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.12em] text-foreground-subtle dark:text-dark-foreground-subtle">
          opt-in
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {["hooks", "props", "handlers", "Motion", "JSX children"].map((item) => (
        <span
          key={item}
          className="rounded-[7px] border border-border bg-surface-subtle/70 px-2.5 py-2 font-mono text-[9px] text-foreground-muted dark:border-dark-border dark:bg-dark-surface-subtle/70 dark:text-dark-foreground-muted"
        >
          {item}
        </span>
      ))}
      <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[9px] text-brand-text-green dark:text-brand-lime">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green dark:bg-brand-lime" />
        intact
      </span>
    </div>
  );
}

function CapabilityCard({ capability, index, reduceMotion }) {
  const { ref, triggerProps } = useIconHover();
  const Icon = capability.Icon;
  const isLead = capability.kind === "source";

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
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reduceMotion ? 0 : 0.48,
        delay: reduceMotion ? 0 : index * 0.055,
        ease: EASE,
      }}
      className={
        "group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-border bg-surface/55 p-4 transition-[background-color,border-color] duration-300 motion-reduce:transition-none hover:border-brand-lime/45 hover:bg-surface dark:border-dark-border dark:bg-dark-surface/45 dark:hover:border-brand-lime/35 dark:hover:bg-dark-surface sm:p-5 xl:p-6 " +
        capability.className
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-brand-lime/[0.075] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none dark:from-brand-lime/[0.055]"
      />

      <div className="relative z-10 mb-3 flex items-center justify-between gap-3 sm:mb-4">
        <span className="font-mono text-[9px] font-semibold tracking-[0.13em] text-foreground-subtle transition-colors duration-300 motion-reduce:transition-none group-hover:text-brand-text-green dark:text-dark-foreground-subtle dark:group-hover:text-brand-lime">
          {capability.number} <span className="mx-1 text-border dark:text-dark-border">/</span>{" "}
          {capability.label}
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

      <h3
        className={
          "relative z-10 text-[15px] font-semibold leading-[1.2] tracking-[-0.03em] text-foreground transition-colors duration-300 motion-reduce:transition-none group-hover:text-brand-text-green dark:text-dark-foreground dark:group-hover:text-brand-lime sm:text-[16px] " +
          (isLead ? "max-w-[500px] sm:text-[19px]" : "max-w-[440px]")
        }
      >
        {capability.title}
      </h3>
      <p className="relative z-10 mt-2 max-w-[560px] text-[11px] leading-[1.7] text-foreground-muted dark:text-dark-foreground-muted sm:text-[12px] sm:leading-[1.75]">
        {capability.description}
      </p>

      <div
        className={
          "relative z-10 mt-auto " +
          (isLead ? "pt-5 sm:pt-6" : "pt-4")
        }
      >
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
      className="landing-section relative isolate overflow-hidden border-t border-border bg-background dark:border-dark-border dark:bg-dark-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 top-[4%] size-[520px] rounded-full bg-brand-lime/[0.035] blur-[170px] dark:bg-brand-lime/[0.022]"
      />

      <div className="landing-container relative">
        <div className="mb-9 grid grid-cols-1 gap-6 lg:mb-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
          <SectionTitle titleNum="04" title="The details" />
          <div>
            <motion.h2
              id="capabilities-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: reduceMotion ? 0 : 0.58, ease: EASE }}
              className="landing-heading max-w-[820px] text-foreground dark:text-dark-foreground"
            >
              Clear source. Intentional styling.
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">
                Your logic, unchanged.
              </span>
            </motion.h2>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{
                duration: reduceMotion ? 0 : 0.52,
                delay: reduceMotion ? 0 : 0.08,
                ease: EASE,
              }}
              className="landing-copy mt-4 max-w-[700px] text-foreground-muted dark:text-dark-foreground-muted"
            >
              ClassFuse combines whole-source formatting with focused Tailwind-aware
              processing, giving components a more consistent read without turning
              formatting into a refactor.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:auto-rows-[minmax(250px,auto)] xl:grid-cols-12">
          {capabilities.map((capability, index) => (
            <CapabilityCard
              key={capability.number}
              capability={capability}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
