"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { FiMousePointer, FiX } from "react-icons/fi";

import CodeEditor from "./CodeEditor";

const JSX_PLACEHOLDER = \`import { motion } from "motion/react";

const metrics = [
  { label: "Projects shipped", value: "24", detail: "+12% this month" },
  { label: "Team members", value: "08", detail: "Across 3 teams" },
  { label: "Uptime", value: "99.9%", detail: "Last 30 days" },
];

export default function FeatureCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="
        group relative isolate overflow-hidden
        rounded-2xl border border-slate-200/70
        bg-white p-6 shadow-sm
        transition-colors duration-300
        hover:border-indigo-300
        dark:border-slate-700 dark:bg-slate-950
      "
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />

      <div className="
        flex flex-col justify-between gap-5
        sm:flex-row sm:items-start
      ">
        <div className="max-w-xl space-y-2">
          <span className="
            inline-flex items-center gap-2
            rounded-full bg-indigo-50 px-3 py-1
            text-xs font-semibold text-indigo-700
            dark:bg-indigo-400/10 dark:text-indigo-300
          ">
            <span className="size-1.5 rounded-full bg-indigo-500" />
            Overview
          </span>

          <h2 className="
            text-2xl font-semibold tracking-tight
            text-slate-950 dark:text-white
          ">
            Your workspace, at a glance
          </h2>

          <p className="
            max-w-lg text-sm leading-6
            text-slate-600 dark:text-slate-400
          ">
            Track progress, understand team activity, and keep every project moving.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 22 }}
          className="
            inline-flex shrink-0 items-center justify-center
            rounded-lg bg-slate-950 px-4 py-2.5
            text-sm font-medium text-white
            hover:bg-indigo-700
            dark:bg-white dark:text-slate-950
          "
        >
          View report
        </motion.button>
      </div>

      <div className="
        mt-7 grid grid-cols-1 gap-3
        sm:grid-cols-2 lg:grid-cols-3
      ">
        {metrics.map((metric, index) => (
          <motion.article
            key={metric.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.08, duration: 0.3 }}
            className="
              rounded-xl border border-slate-200
              bg-slate-50/80 p-4
              dark:border-slate-800 dark:bg-slate-900/70
            "
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {metric.label}
            </p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <strong className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {metric.value}
              </strong>
              <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                {metric.detail}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}\`;

const TSX_PLACEHOLDER = \`import { motion } from "motion/react";

type Metric = {
  label: string;
  value: string;
  detail: string;
};

type FeatureCardProps = {
  title: string;
  description: string;
  metrics: Metric[];
};

export default function FeatureCard({
  title,
  description,
  metrics,
}: FeatureCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="
        group relative isolate overflow-hidden
        rounded-2xl border border-slate-200/70
        bg-white p-6 shadow-sm
        transition-colors duration-300
        hover:border-indigo-300
        dark:border-slate-700 dark:bg-slate-950
      "
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />

      <div className="
        flex flex-col justify-between gap-5
        sm:flex-row sm:items-start
      ">
        <div className="max-w-xl space-y-2">
          <span className="
            inline-flex items-center gap-2
            rounded-full bg-indigo-50 px-3 py-1
            text-xs font-semibold text-indigo-700
            dark:bg-indigo-400/10 dark:text-indigo-300
          ">
            <span className="size-1.5 rounded-full bg-indigo-500" />
            Workspace
          </span>

          <h2 className="
            text-2xl font-semibold tracking-tight
            text-slate-950 dark:text-white
          ">
            {title}
          </h2>

          <p className="
            max-w-lg text-sm leading-6
            text-slate-600 dark:text-slate-400
          ">
            {description}
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 22 }}
          className="
            inline-flex shrink-0 items-center justify-center
            rounded-lg bg-slate-950 px-4 py-2.5
            text-sm font-medium text-white
            hover:bg-indigo-700
            dark:bg-white dark:text-slate-950
          "
        >
          View report
        </motion.button>
      </div>

      <div className="
        mt-7 grid grid-cols-1 gap-3
        sm:grid-cols-2 lg:grid-cols-3
      ">
        {metrics.map((metric, index) => (
          <motion.article
            key={metric.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.08, duration: 0.3 }}
            className="
              rounded-xl border border-slate-200
              bg-slate-50/80 p-4
              dark:border-slate-800 dark:bg-slate-900/70
            "
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {metric.label}
            </p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <strong className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                {metric.value}
              </strong>
              <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                {metric.detail}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}\`;

export default function InputEditor({
  input,
  setInput,
  classCount,
  parser = "jsx",
  onClearStart,
}) {
  const [isClearing, setIsClearing] = useState(false);

  const clearTimeoutRef = useRef(null);

  /* =========================================================
       CLEAR
    ========================================================= */

  const handleClear = () => {
    if (!input || isClearing) {
      return;
    }

    setIsClearing(true);
    onClearStart?.();

    if (clearTimeoutRef.current) {
      clearTimeout(clearTimeoutRef.current);
    }

    clearTimeoutRef.current = setTimeout(() => {
      setInput("");
      setIsClearing(false);
    }, 180);
  };

  const handleSourceDoubleClick = (event) => {
    const target = event.target;

    if (
      target instanceof Element &&
      target.closest(
        "button, [role='button'], .suggest-widget, .monaco-hover, .parameter-hints-widget, .monaco-menu",
      )
    ) {
      return;
    }

    if (!input.trim()) return;

    event.preventDefault();
    handleClear();
  };

  /* =========================================================
       CLEANUP
    ========================================================= */

  useEffect(() => {
    return () => {
      if (clearTimeoutRef.current) {
        clearTimeout(clearTimeoutRef.current);
      }
    };
  }, []);

  return (
    <motion.section
      layout
      aria-labelledby="multiline-editor-title"
      className="
                flex
                h-full
                min-h-[400px]
                flex-col
                overflow-hidden

                rounded-xl

                border
                border-editor-border

                bg-editor

                transition-colors
                duration-300

                dark:border-dark-editor-border
                dark:bg-dark-editor

                lg:min-h-0
            "
    >
      {/* =====================================================
                HEADER
            ===================================================== */}

      <div
        className="
                    flex
                    h-10
                    shrink-0
                    items-center
                    justify-between
                    gap-3

                    border-b
                    border-editor-border

                    bg-editor-surface

                    pl-4
                    pr-2

                    transition-colors
                    duration-300

                    dark:border-dark-editor-border
                    dark:bg-dark-editor-surface
                "
      >
        {/* =================================================
                    TITLE
                ================================================= */}

        <div
          className="
                        flex
                        min-w-0
                        items-center
                        gap-2.5
                    "
        >
          {/* BRAND STATUS */}

          <span
            aria-hidden="true"
            className="
                            relative
                            flex
                            h-2
                            w-2
                            shrink-0
                            items-center
                            justify-center
                        "
          >
            {/* SOFT GLOW */}

            <span
              className="
                                absolute
                                h-3
                                w-3
                                rounded-full

                                bg-brand-lime-green/15

                                blur-[3px]

                                dark:bg-brand-lime/10
                            "
            />

            {/* DOT */}

            <span
              className="
                                relative
                                h-1.5
                                w-1.5
                                rounded-full

                                bg-brand-lime-green

                                shadow-[0_0_7px_rgba(145,200,38,0.24)]

                                dark:bg-brand-lime
                                dark:shadow-[0_0_8px_rgba(174,210,34,0.18)]
                            "
            />
          </span>

          {/* TITLE */}

          <h2
            id="multiline-editor-title"
            className="
                            truncate

                            text-[13px]
                            font-semibold
                            tracking-[-0.01em]

                            text-editor-text

                            dark:text-dark-editor-text
                        "
          >
            Source code
          </h2>
        </div>

        {/* =================================================
                    RIGHT ACTIONS
                ================================================= */}

        <div
          className="
                        flex
                        shrink-0
                        items-center
                        gap-2
                    "
        >
          {/* =============================================
                        CLASS COUNT
                    ============================================= */}

          <AnimatePresence mode="popLayout">
            {classCount > 0 && (
              <motion.span
                key="class-count"
                initial={{
                  opacity: 0,
                  scale: 0.94,
                  y: -2,
                }}
                animate={{
                  opacity: isClearing ? 0 : 1,

                  scale: isClearing ? 0.94 : 1,

                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.94,
                  y: -2,
                }}
                transition={{
                  duration: 0.16,
                  ease: "easeOut",
                }}
                className="
                                    rounded-md

                                    border
                                    border-editor-border

                                    bg-editor-surface-subtle

                                    px-2
                                    py-1

                                    text-[11px]
                                    font-medium
                                    leading-none

                                    text-editor-text-muted

                                    dark:border-dark-editor-border
                                    dark:bg-dark-editor-surface-subtle
                                    dark:text-dark-editor-text-muted
                                "
              >
                {classCount} {classCount === 1 ? "class" : "classes"}
              </motion.span>
            )}
          </AnimatePresence>

          {/* =============================================
                        CLEAR
                    ============================================= */}

          <motion.button
            type="button"
            disabled={!input || isClearing}
            onClick={handleClear}
            whileHover={
              input && !isClearing
                ? {
                    y: -1,
                  }
                : undefined
            }
            whileTap={
              input && !isClearing
                ? {
                    scale: 0.96,
                  }
                : undefined
            }
            transition={{
              duration: 0.15,
            }}
            aria-label="Clear source code"
            title="Clear editor"
            className="
                            flex
                            h-8
                            items-center
                            justify-center
                            gap-1.5

                            rounded-md

                            border
                            border-editor-border

                            bg-editor-surface-subtle

                            px-2.5

                            text-[11px]
                            font-medium

                            text-editor-text-muted

                            transition-colors
                            duration-200

                            hover:border-editor-border-success
                            hover:bg-editor-surface
                            hover:text-editor-text

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-brand-lime-green/20

                            disabled:pointer-events-none
                            disabled:opacity-40

                            dark:border-dark-editor-border
                            dark:bg-dark-editor-surface-subtle
                            dark:text-dark-editor-text-muted

                            dark:hover:border-dark-editor-border-success
                            dark:hover:bg-dark-editor-surface
                            dark:hover:text-dark-editor-text

                            dark:focus-visible:ring-brand-lime/20
                        "
          >
            <motion.span
              animate={{
                rotate: isClearing ? 90 : 0,
              }}
              transition={{
                duration: 0.16,
                ease: "easeOut",
              }}
              className="
                                flex
                            "
            >
              <FiX aria-hidden="true" className="text-[13px]" />
            </motion.span>

            <span className="hidden sm:inline">Clear</span>
          </motion.button>
        </div>
      </div>

      {/* =====================================================
                EDITOR
            ===================================================== */}

      <div
        className="
                    group/editor

                    relative

                    flex
                    min-h-[350px]
                    flex-1

                    bg-editor

                    transition-colors
                    duration-300

                    dark:bg-dark-editor

                    lg:min-h-0
                "
      >
        <motion.div
          onDoubleClick={handleSourceDoubleClick}
          animate={{
            opacity: isClearing ? 0 : 1,
            filter: isClearing ? "blur(2px)" : "blur(0px)",
            y: isClearing ? -2 : 0,
          }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="relative min-h-[350px] w-full flex-1 lg:min-h-0"
        >
          {input.trim() && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              role="note"
              className="pointer-events-none absolute left-3 top-2 z-20 inline-flex h-6 items-center gap-1.5 rounded-[6px] border border-editor-border/90 bg-editor-surface/95 px-2 text-[9px] font-medium tracking-[0.01em] text-editor-text-muted shadow-[0_2px_8px_rgba(0,0,0,0.06)] backdrop-blur-sm dark:border-dark-editor-border/90 dark:bg-dark-editor-surface/95 dark:text-dark-editor-text-muted dark:shadow-[0_2px_10px_rgba(0,0,0,0.2)]"
            >
              <FiMousePointer aria-hidden="true" className="text-[11px] text-brand-lime-green dark:text-brand-lime" />
              <span>Double-click source to clear</span>
            </motion.div>
          )}
          <CodeEditor
            key={parser}
            value={input}
            onChange={setInput}
            parser={parser}
            topInset={input.trim() ? 30 : 0}
            autoFocus
            ariaLabel="Complete JSX or TSX component source"
            placeholder={parser === "tsx" ? TSX_PLACEHOLDER : JSX_PLACEHOLDER}
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
