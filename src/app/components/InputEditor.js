"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { FiMousePointer, FiX } from "react-icons/fi";

import CodeEditor from "./CodeEditor";

const COMPONENT_PLACEHOLDER = [
  "Paste a React component or source file...",
  "",
  'import { motion } from "motion/react";',
  "",
  "export function Card({ active }) {",
  "  return (",
  "    <motion.div",
  "      className={`",
  "        relative",
  "        flex",
  "        items-center",
  "        gap-4",
  "        bg-lime-500",
  "        rounded-xl",
  "      `}",
  "      initial={{ opacity: 0, y: 12 }}",
  "      animate={{ opacity: 1, y: 0 }}",
  "    >",
  "      Component content",
  "    </motion.div>",
  "  );",
  "}",
].join("\n");

const TAILWIND_PLACEHOLDER = [
  "Paste Tailwind classes here...",
  "",
  "-right-[20%]",
  "absolute",
  "top-[8%]",
  "h-[65vw]",
  "w-[65vw]",
  "rounded-full",
  "bg-red-500",
  "blur-[80px]",
  "max-md:-right-[55%]",
  "[&>span]:text-white",
].join("\n");

export default function InputEditor({
  input,
  setInput,
  classCount,
  mode = "tailwind",
  parser = "jsx",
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

    if (clearTimeoutRef.current) {
      clearTimeout(clearTimeoutRef.current);
    }

    clearTimeoutRef.current = setTimeout(() => {
      setInput("");
      setIsClearing(false);
    }, 180);
  };

  const handleSourceDoubleClick = (event) => {
    if (
      mode !== "component" ||
      event.target.closest(
        "button, [role='button'], .suggest-widget, .monaco-hover, .parameter-hints-widget, .monaco-menu",
      )
    ) {
      return;
    }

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
            {mode === "component" ? "Component source" : "Multi-line"}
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
            aria-label={mode === "component" ? "Clear component source" : "Clear multi-line editor"}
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
        onDoubleClick={mode === "component" ? handleSourceDoubleClick : undefined}
        title={mode === "component" ? "Double-click the source code area to clear it" : undefined}
      >
        <motion.div
          animate={{
            opacity: isClearing ? 0 : 1,
            filter: isClearing ? "blur(2px)" : "blur(0px)",
            y: isClearing ? -2 : 0,
          }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="relative min-h-[350px] w-full flex-1 lg:min-h-0"
        >
          {mode === "component" && input.trim() && (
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
            value={input}
            onChange={setInput}
            mode={mode}
            parser={parser}
            topInset={mode === "component" && input.trim() ? 30 : 0}
            autoFocus
            ariaLabel={
              mode === "component"
                ? "Component source code"
                : "Multi-line Tailwind classes"
            }
            placeholder={
              mode === "component"
                ? COMPONENT_PLACEHOLDER
                : TAILWIND_PLACEHOLDER
            }
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
