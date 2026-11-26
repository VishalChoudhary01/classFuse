"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SlidersHorizontalIcon } from "@animateicons/react/lucide";

const PARSERS = [
  { value: "jsx", label: "JSX" },
  { value: "tsx", label: "TSX" },
];

export default function FormatterHeader({ parser, setParser }) {
  const iconRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const icon = iconRef.current;
    if (!icon) return;
    if (isInteracting) icon.startAnimation();
    else icon.stopAnimation();
  }, [isInteracting]);

  useEffect(() => {
    iconRef.current?.startAnimation();
  }, []);

  const handleParserChange = (value) => {
    setParser(value);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex h-10 w-full max-w-[1900px] shrink-0 items-center justify-between gap-3 px-3 sm:px-4"
    >
      <div className="flex min-w-0 items-center gap-2">
        <span
          role="img"
          aria-label="Formatter workspace"
          title="Formatter workspace"
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          onFocus={() => setIsInteracting(true)}
          onBlur={() => setIsInteracting(false)}
          tabIndex={0}
          className="inline-flex h-8 w-8 shrink-0 cursor-default items-center justify-center rounded-[6px] border border-transparent text-[#54752E] outline-none transition-colors hover:border-editor-border hover:bg-editor-surface dark:text-[#C4E39A] dark:hover:border-dark-editor-border dark:hover:bg-dark-editor-surface focus-visible:ring-2 focus-visible:ring-brand-lime/30"
        >
          <SlidersHorizontalIcon
            ref={iconRef}
            size={16}
            duration={0.8}
            aria-hidden="true"
            className="shrink-0"
          />
        </span>
        <span className="truncate text-[12px] font-semibold tracking-[-0.01em] text-editor-text dark:text-dark-editor-text">
          Formatter
        </span>
      </div>

      <div className="flex h-8 shrink-0 items-center gap-2 rounded-[7px] border border-editor-border bg-editor-surface/90 px-2 dark:border-dark-editor-border dark:bg-dark-editor-surface/90">
        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
          Parser
        </span>

        <fieldset
          aria-label="Source parser"
          className="m-0 flex min-w-0 items-center gap-0.5 rounded-[5px] border border-editor-border bg-editor-surface-subtle p-0.5 dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle"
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
                className={`relative isolate flex h-6 min-w-[46px] items-center justify-center rounded-[4px] px-3 text-[10px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime-green/30 dark:focus-visible:ring-brand-lime/30 ${
                  isActive
                    ? "text-[#315E26] dark:text-[#C0D69D]"
                    : "text-editor-text-muted hover:text-editor-text dark:text-dark-editor-text-muted dark:hover:text-dark-editor-text"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="formatter-parser-active"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-[4px] border border-[#9EBB83] bg-[#E1EDDA] shadow-[0_1px_2px_rgba(43,64,29,0.06)] dark:border-[#34462D] dark:bg-[#1C2819] dark:shadow-none"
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

