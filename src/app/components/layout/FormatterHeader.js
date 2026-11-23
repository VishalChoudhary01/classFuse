"use client";

import { motion } from "motion/react";

export default function FormatterHeader({ parser, setParser, setMode }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex w-full max-w-[1900px] flex-col gap-3 px-3 pb-3 pt-5 sm:flex-row sm:items-end sm:justify-between sm:px-4 sm:pb-4 sm:pt-6"
    >
      <div className="min-w-0">
        <p className="mb-1.5 flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.15em] text-editor-text-muted dark:text-dark-editor-text-muted">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-brand-lime-green shadow-[0_0_7px_rgba(145,200,38,0.25)] dark:bg-brand-lime"
          />
          Workspace
        </p>

        <h1 className="text-xl font-semibold tracking-[-0.035em] text-editor-text dark:text-dark-editor-text sm:text-[22px]">
          Formatter
        </h1>

        <p className="mt-1 text-xs leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
          Clean up source formatting and organize utility classes.
        </p>
      </div>

      <label
          htmlFor="formatter-parser"
          className="flex h-9 shrink-0 items-center gap-2.5 self-start rounded-lg border border-editor-border bg-editor-surface px-3 transition-colors dark:border-dark-editor-border dark:bg-dark-editor-surface sm:self-auto"
        >
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
            Parser
          </span>

          <select
            id="formatter-parser"
            value={parser}
            onChange={(event) => {
              setParser(event.target.value);
              setMode("component");
            }}
            aria-label="Source parser"
            className="min-w-[48px] cursor-pointer bg-transparent text-[11px] font-semibold text-editor-text outline-none dark:text-dark-editor-text"
          >
            <option value="jsx">JSX</option>
            <option value="tsx">TSX</option>
          </select>
      </label>
    </motion.header>
  );
}
