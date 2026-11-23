"use client";

import { motion } from "motion/react";

const PARSERS = [
  { value: "jsx", label: "JSX" },
  { value: "tsx", label: "TSX" },
];

export default function FormatterHeader({ parser, setParser, setMode }) {
  const handleParserChange = (value) => {
    setParser(value);
    setMode("component");
  };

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

      <div className="flex h-10 shrink-0 items-center gap-3 self-start rounded-lg border border-editor-border bg-editor-surface px-2.5 dark:border-dark-editor-border dark:bg-dark-editor-surface sm:self-auto">
        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
          Parser
        </span>

        <fieldset
          aria-label="Source parser"
          className="m-0 flex min-w-0 items-center gap-0.5 rounded-md border border-editor-border bg-editor-surface-subtle p-0.5 dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle"
        >
          {PARSERS.map((option) => {
            const isActive = parser === option.value;

            return (
              <motion.button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleParserChange(option.value)}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className={`relative isolate flex h-7 min-w-[48px] items-center justify-center rounded-[5px] px-3 text-[10.5px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime-green/30 dark:focus-visible:ring-brand-lime/30 ${
                  isActive
                    ? "text-[#315E26] dark:text-[#C0D69D]"
                    : "text-editor-text-muted hover:text-editor-text dark:text-dark-editor-text-muted dark:hover:text-dark-editor-text"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="formatter-parser-active"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-[5px] border border-[#9EBB83] bg-[#E1EDDA] shadow-[0_1px_2px_rgba(43,64,29,0.06)] dark:border-[#34462D] dark:bg-[#1C2819] dark:shadow-none"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 38,
                    }}
                  />
                )}

                <span className="relative z-10">{option.label}</span>
              </motion.button>
            );
          })}
        </fieldset>
      </div>
    </motion.header>
  );
}
