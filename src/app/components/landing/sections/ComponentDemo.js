"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  FileCodeIcon,
} from "@animateicons/react/lucide";

import SectionTitle from "../../presentation/SectionTitle";

const JSX_SAMPLE = `import { motion } from "motion/react";

export function FeatureCard({ active, onSelect, title }) {
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      initial={{ opacity: 0, y: 8 }}
      whileHover={{ y: -2 }}
      onClick={onSelect}
      className="
        group relative flex flex-col gap-4 gap-4
        items-start rounded-xl rounded-xl
        border border-zinc-200 bg-white px-5 py-4
        dark:border-zinc-800 dark:bg-zinc-950
      "
    >
      <span className={active ? "text-lime-600" : "text-zinc-950"}>
        {title}
      </span>
    </motion.button>
  );
}`;

const EASE = [0.22, 1, 0.36, 1];

const TSX_SAMPLE = `import { motion } from "motion/react";

type FeatureCardProps = {
  active: boolean;
  onSelect: () => void;
  title: string;
};

export function FeatureCard({
  active,
  onSelect,
  title,
}: FeatureCardProps) {
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      initial={{ opacity: 0, y: 8 }}
      whileHover={{ y: -2 }}
      onClick={onSelect}
      className="
        group relative flex flex-col gap-4 gap-4
        items-start rounded-xl rounded-xl
        border border-zinc-200 bg-white px-5 py-4
        dark:border-zinc-800 dark:bg-zinc-950
      "
    >
      <span className={active ? "text-lime-600" : "text-zinc-950"}>
        {title}
      </span>
    </motion.button>
  );
}`;

const BASE_CLASS_VALUE =
  "group relative flex flex-col gap-4 gap-4 items-start rounded-xl rounded-xl border border-zinc-200 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-950";
const SORTED_CLASS_VALUE =
  "group relative flex flex-col items-start gap-4 gap-4 rounded-xl rounded-xl border border-zinc-200 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-950";
const DEDUPED_CLASS_VALUE =
  "group relative flex flex-col items-start gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-4 dark:border-zinc-800 dark:bg-zinc-950";

const JSX_OUTPUT_TEMPLATE = `import { motion } from "motion/react";

export function FeatureCard({ active, onSelect, title }) {
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      initial={{ opacity: 0, y: 8 }}
      whileHover={{ y: -2 }}
      onClick={onSelect}
      className="__CLASS_NAMES__"
    >
      <span className={active ? "text-lime-600" : "text-zinc-950"}>
        {title}
      </span>
    </motion.button>
  );
}`;

const TSX_OUTPUT_TEMPLATE = `import { motion } from "motion/react";

type FeatureCardProps = {
  active: boolean;
  onSelect: () => void;
  title: string;
};

export function FeatureCard({
  active,
  onSelect,
  title,
}: FeatureCardProps) {
  return (
    <motion.button
      type="button"
      aria-pressed={active}
      initial={{ opacity: 0, y: 8 }}
      whileHover={{ y: -2 }}
      onClick={onSelect}
      className="__CLASS_NAMES__"
    >
      <span className={active ? "text-lime-600" : "text-zinc-950"}>
        {title}
      </span>
    </motion.button>
  );
}`;

function getDemoOutput(parser, sortEnabled, removeDuplicates) {
  const classValue = !sortEnabled
    ? BASE_CLASS_VALUE
    : removeDuplicates
      ? DEDUPED_CLASS_VALUE
      : SORTED_CLASS_VALUE;
  const template =
    parser === "tsx" ? TSX_OUTPUT_TEMPLATE : JSX_OUTPUT_TEMPLATE;

  return template.replace("__CLASS_NAMES__", classValue);
}

function CodePaneHeader({ label, fileName, trailing }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-3 border-b border-editor-border px-3 dark:border-dark-editor-border sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <FileCodeIcon
          size={16}
          duration={0.8}
          aria-hidden="true"
          className="shrink-0 text-brand-text-green dark:text-brand-lime"
        />
        <div className="min-w-0">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.11em] text-editor-text-muted dark:text-dark-editor-text-muted">
            {label}
          </p>
          <p className="truncate font-mono text-[10px] text-editor-text dark:text-dark-editor-text">
            {fileName}
          </p>
        </div>
      </div>
      {trailing}
    </div>
  );
}

function OptionToggle({
  checked,
  onChange,
  children,
  disabled = false,
  reduceMotion,
}) {
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={children}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      whileTap={disabled || reduceMotion ? undefined : { scale: 0.98 }}
      className={
        "group inline-flex min-h-9 items-center gap-2.5 rounded-[8px] text-left text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70 " +
        (disabled
          ? "cursor-not-allowed opacity-40"
          : "text-foreground-muted hover:text-foreground dark:text-dark-foreground-muted dark:hover:text-dark-foreground")
      }
    >
      <span
        className={
          "relative inline-flex h-[19px] w-[34px] shrink-0 items-center rounded-full border p-[2px] transition-colors duration-200 " +
          (checked
            ? "border-brand-green bg-brand-green dark:border-brand-lime dark:bg-brand-lime"
            : "border-border bg-surface-subtle dark:border-dark-border dark:bg-dark-surface-subtle")
        }
      >
        <motion.span
          aria-hidden="true"
          animate={{ x: checked ? 15 : 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 520, damping: 34 }
          }
          className={
            "size-[13px] rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.18)] " +
            (checked
              ? "bg-white dark:bg-dark-background"
              : "bg-foreground-subtle dark:bg-dark-foreground-subtle")
          }
        />
      </span>
      <span className="whitespace-nowrap">{children}</span>
    </motion.button>
  );
}

function FeatureStatus({ active, children }) {
  const { ref, triggerProps } = useIconHover();

  return (
    <span
      className={
        "inline-flex min-h-7 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] transition-colors " +
        (active
          ? "border-brand-green/25 bg-brand-green/[0.07] text-foreground dark:border-brand-lime/25 dark:bg-brand-lime/[0.07] dark:text-dark-foreground"
          : "border-border/70 bg-surface-subtle/70 text-foreground-subtle dark:border-dark-border/70 dark:bg-dark-surface-subtle/70 dark:text-dark-foreground-subtle")
      }
    >
      <span
        {...triggerProps}
        className="inline-flex size-3 shrink-0 items-center justify-center"
      >
        <CheckIcon
          ref={ref}
          size={12}
          duration={0.65}
          aria-hidden="true"
          className={active ? "text-brand-text-green dark:text-brand-lime" : "opacity-45"}
        />
      </span>
      {children}
    </span>
  );
}

export default function ComponentDemo() {
  const [parser, setParser] = useState("jsx");
  const [sortEnabled, setSortEnabled] = useState(false);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [replayKey, setReplayKey] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const copyIcon = useIconHover();

  const source = parser === "tsx" ? TSX_SAMPLE : JSX_SAMPLE;
  const output = getDemoOutput(parser, sortEnabled, removeDuplicates);
  const sourceFileName = parser === "tsx" ? "FeatureCard.tsx" : "FeatureCard.jsx";
  const sourceLineCount = source.split("\n").length;
  const classCount = output.match(/className="([^"]+)"/)?.[1]?.trim().split(/\s+/).length ?? 0;
  const removedCount = sortEnabled && removeDuplicates ? 2 : 0;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Clipboard unavailable");
    }
  };

  const handleReplay = () => {
    setCopyStatus("");
    setReplayKey((current) => current + 1);
  };

  return (
    <section
      id="component-demo"
      aria-labelledby="component-demo-heading"
      className="landing-section relative isolate overflow-hidden border-y border-border bg-background dark:border-dark-border dark:bg-dark-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-[8%] size-[430px] rounded-full bg-brand-lime/[0.035] blur-[150px] dark:bg-brand-lime/[0.025]"
      />

      <div className="landing-container relative">
        <div className="mb-9 grid grid-cols-1 gap-6 lg:mb-11 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <div className="max-w-[650px]">
            <SectionTitle titleNum="02" title="The transformation" />
            <motion.h2
              id="component-demo-heading"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.58,
                ease: EASE,
              }}
              className="landing-heading mt-6 text-foreground dark:text-dark-foreground"
            >
              One component.
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">
                A cleaner read.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.56,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: EASE,
            }}
            className="landing-copy max-w-[500px] pb-1 text-foreground-muted dark:text-dark-foreground-muted"
          >
            Explore a fixed JSX/TSX example. Switch the parser and formatting
            options to see how the complete component is laid out while optional
            Tailwind ordering and duplicate cleanup change only its static class
            values.
          </motion.p>
        </div>

        <div className="mb-4 flex flex-col gap-4 border-y border-border py-3 dark:border-dark-border xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2.5">
            <span className="mr-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-foreground-subtle dark:text-dark-foreground-subtle">
              Parser
            </span>
            <div
              role="group"
              aria-label="Component example parser"
              className="inline-flex shrink-0 items-center rounded-[7px] border border-border bg-surface-subtle p-0.5 dark:border-dark-border dark:bg-dark-surface-subtle"
            >
              {["jsx", "tsx"].map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={parser === option}
                  onClick={() => {
                    setParser(option);
                    setCopyStatus("");
                  }}
                  className={
                    "min-w-14 rounded-[6px] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70 " +
                    (parser === option
                      ? "bg-foreground text-background dark:bg-dark-foreground dark:text-dark-background"
                      : "text-foreground-muted hover:text-foreground dark:text-dark-foreground-muted dark:hover:text-dark-foreground")
                  }
                >
                  {option}
                </button>
              ))}
            </div>
            <span className="min-w-0 truncate font-mono text-[9px] text-foreground-subtle dark:text-dark-foreground-subtle">
              {sourceFileName}
            </span>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
            <OptionToggle
              checked={sortEnabled}
              reduceMotion={shouldReduceMotion}
              onChange={(checked) => {
                setSortEnabled(checked);
                if (!checked) setRemoveDuplicates(false);
                setCopyStatus("");
              }}
            >
              Tailwind order
            </OptionToggle>

            <OptionToggle
              checked={removeDuplicates}
              disabled={!sortEnabled}
              reduceMotion={shouldReduceMotion}
              onChange={(checked) => {
                setRemoveDuplicates(checked);
                setCopyStatus("");
              }}
            >
              Remove duplicates
            </OptionToggle>

            <motion.button
              type="button"
              onClick={handleReplay}
              whileHover={shouldReduceMotion ? undefined : { y: -1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="landing-cta w-full border border-transparent bg-foreground text-background transition-colors hover:bg-foreground/90 sm:w-[180px] sm:min-w-[180px] dark:bg-dark-foreground dark:text-dark-background dark:hover:bg-dark-foreground/90"
            >
              <span>Replay example</span>
              <ArrowRightIcon size={15} duration={0.8} aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <FeatureStatus active>
            Whole-source formatting example
          </FeatureStatus>
          <FeatureStatus active={sortEnabled}>
            Tailwind ordering {sortEnabled ? "on" : "optional"}
          </FeatureStatus>
          <FeatureStatus active={removeDuplicates}>
            Duplicate cleanup {removeDuplicates ? "on" : "optional"}
          </FeatureStatus>
        </div>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2 xl:gap-4">
          <div className="min-w-0 overflow-hidden rounded-[10px] border border-editor-border bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor">
            <CodePaneHeader
              label="01 / Original example"
              fileName={sourceFileName}
              trailing={
                <span className="shrink-0 font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                  {sourceLineCount} lines
                </span>
              }
            />
            <pre className="classfuse-scrollbar min-h-[310px] max-h-[520px] overflow-auto px-3 py-3.5 font-mono text-[10px] leading-[1.8] text-editor-text sm:min-h-[420px] sm:px-4 sm:py-4 sm:text-[11px]">
              <code>{source}</code>
            </pre>
          </div>

          <div className="min-w-0 overflow-hidden rounded-[10px] border border-editor-border bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor">
            <CodePaneHeader
              label="02 / Formatted example"
              fileName={sourceFileName.replace(".", ".formatted.")}
              trailing={
                <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-editor-success dark:text-dark-editor-success">
                  <span className="size-1.5 rounded-full bg-brand-green dark:bg-brand-lime" />
                  Preview
                </span>
              }
            />
            <div
              className="classfuse-scrollbar min-h-[340px] max-h-[560px] overflow-auto px-3 py-3.5 sm:min-h-[450px] sm:px-4 sm:py-4"
              aria-live="polite"
            >
              <motion.pre
                key={replayKey + "-" + parser + "-" + sortEnabled + "-" + removeDuplicates}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: EASE }}
                className="whitespace-pre font-mono text-[10px] leading-[1.8] text-editor-text dark:text-dark-editor-text sm:text-[11px]"
              >
                <code>{output}</code>
              </motion.pre>
            </div>
            <div className="flex min-h-11 items-center justify-between gap-3 border-t border-editor-border px-3.5 dark:border-dark-editor-border sm:px-4">
              <p className="truncate font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                {classCount} class tokens
                {removedCount > 0 ? " · " + removedCount + " repeated tokens omitted" : ""}
              </p>

              <button
                type="button"
                {...copyIcon.triggerProps}
                onClick={handleCopy}
                aria-label="Copy illustrative formatted example"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] px-2 py-2 text-[10px] font-semibold text-editor-text-muted transition-colors hover:text-editor-success focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 disabled:opacity-40 dark:text-dark-editor-text-muted dark:hover:text-dark-editor-success dark:focus-visible:ring-brand-lime/70"
              >
                <CopyIcon
                  ref={copyIcon.ref}
                  size={15}
                  duration={0.75}
                  aria-hidden="true"
                />
                {copyStatus || "Copy example"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-dark-border/70">
          <p className="max-w-[680px] text-[10px] leading-5 text-foreground-subtle dark:text-dark-foreground-subtle">
            This is a curated, local example preview. It does not send source to
            the formatter API or execute the component. Use the workspace to
            format your own source.
          </p>
          <p className="shrink-0 font-mono text-[9px] text-foreground-subtle dark:text-dark-foreground-subtle">
            JSX / TSX · Local preview · No API request
          </p>
        </div>
      </div>
    </section>
  );
}
