"use client";

import { motion } from "motion/react";

const FORMATS = ["JSX", "TSX"];

export default function FormatterHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex w-full max-w-[1900px] flex-col gap-3 px-3 pt-5 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:pt-6"
    >
      <div className="min-w-0">
        <div className="mb-1.5 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-brand-lime-green shadow-[0_0_7px_rgba(145,200,38,0.28)] dark:bg-brand-lime"
          />
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-editor-text-muted dark:text-dark-editor-text-muted">
            Workspace
          </span>
        </div>

        <h1 className="text-xl font-semibold tracking-[-0.035em] text-editor-text dark:text-dark-editor-text sm:text-[22px]">
          Formatter
        </h1>

        <p className="mt-1 text-xs leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
          Keep your source clean, consistent, and ready to use.
        </p>
      </div>

      <div
        aria-label="Supported formats"
        className="flex shrink-0 items-center gap-1.5"
      >
        {FORMATS.map((format) => (
          <span
            key={format}
            className="rounded-md border border-editor-border bg-editor-surface px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.04em] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted"
          >
            {format}
          </span>
        ))}
      </div>
    </motion.header>
  );
}
