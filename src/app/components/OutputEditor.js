"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SlidersHorizontalIcon } from "@animateicons/react/lucide";
import {
  FiCheck,
  FiClipboard,
  FiLayers,
  FiSave,
} from "react-icons/fi";
import { TbFilter2Check } from "react-icons/tb";

import CodeEditor from "./CodeEditor";

export default function OutputEditor({
  output,
  copied,
  handleCopy,
  onProcessingAction,

  sortEnabled,
  setSortEnabled,

  removeDuplicates,
  setRemoveDuplicates,

  isSorting,

  removedDuplicatesCount = 0,
  onSaveHistory,
  canSaveHistory = false,
  isSavingHistory = false,
  isHistorySaved = false,
  historyQuotaUsed = 0,
  historyQuotaLimit = 5,
  mode = "tailwind",
  parser = "jsx",
}) {
  const hasOutput = Boolean(output?.trim());
  const sortIconRef = useRef(null);
  const [sortButtonHovered, setSortButtonHovered] = useState(false);
  const [sortButtonFocused, setSortButtonFocused] = useState(false);
  const isOrderingRequest = Boolean(isSorting);

  useEffect(() => {
    const icon = sortIconRef.current;
    if (!icon) return undefined;

    const isInteracting = sortButtonHovered || sortButtonFocused;

    if (!isOrderingRequest) {
      if (isInteracting) icon.startAnimation();
      else icon.stopAnimation();
      return undefined;
    }

    let cancelled = false;
    let timerId;
    let frameId;

    // SlidersHorizontalIcon has a finite, hand-crafted motion sequence.
    // Replay it gently for the lifetime of the real ordering request.
    const playProcessingCycle = () => {
      if (cancelled) return;

      icon.stopAnimation();
      frameId = window.requestAnimationFrame(() => {
        if (cancelled) return;
        icon.startAnimation();
        timerId = window.setTimeout(playProcessingCycle, 980);
      });
    };

    playProcessingCycle();

    return () => {
      cancelled = true;
      if (timerId !== undefined) window.clearTimeout(timerId);
      if (frameId !== undefined) window.cancelAnimationFrame(frameId);
      if (!sortButtonHovered && !sortButtonFocused) {
        icon.stopAnimation();
      }
    };
  }, [isOrderingRequest, sortButtonHovered, sortButtonFocused]);

  /* =========================================================
       TAILWIND ORDER TOGGLE
    ========================================================= */

  const handleSortToggle = (event) => {
    event.stopPropagation();

    const nextValue = !sortEnabled;

    setSortEnabled(nextValue);
    onProcessingAction?.({
      kind: "order",
      enabled: nextValue,
      removeDuplicates: nextValue && removeDuplicates,
      mode,
    });

    /*
     * Duplicate removal depends
     * on Tailwind processing.
     *
     * When Tailwind order is disabled,
     * duplicate removal is disabled too.
     */
    if (!nextValue && removeDuplicates) {
      setRemoveDuplicates(false);
    }
  };

  /* =========================================================
       DUPLICATE TOGGLE
    ========================================================= */

  const handleDuplicateToggle = (event) => {
    event.stopPropagation();

    /*
     * Available only while
     * Tailwind processing is active.
     */
    if (!sortEnabled) {
      return;
    }

    const nextValue = !removeDuplicates;
    setRemoveDuplicates(nextValue);
    onProcessingAction?.({
      kind: "duplicates",
      enabled: nextValue,
      mode,
    });
  };

  return (
    <section
      aria-labelledby="one-line-editor-title"
      className={`relative flex h-full min-h-[400px] shrink-0 flex-col overflow-hidden rounded-[10px] border bg-editor transition-colors duration-300 dark:bg-dark-editor lg:min-h-0 ${copied ? ` border-editor-border-success dark:border-dark-editor-border-success ` : ` border-editor-border dark:border-dark-editor-border `}`}
    >
      {/* =====================================================
                HEADER
            ===================================================== */}

      <div
        className={`flex min-h-10 shrink-0 items-center justify-between gap-3 border-b bg-editor-surface py-1.5 pl-4 pr-2 transition-colors duration-300 dark:bg-dark-editor-surface ${copied ? ` border-editor-border-success dark:border-dark-editor-border-success ` : ` border-editor-border dark:border-dark-editor-border `}`}
      >
        {/* =================================================
                    TITLE + STATUS
                ================================================= */}

        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center gap-2.5">
            {/* BRAND DOT */}

            <motion.span
              aria-hidden="true"
              animate={{
                scale: copied ? 1.18 : 1,
              }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 22,
              }}
              className="relative flex h-2 w-2 shrink-0 items-center justify-center"
            >
              {/* GLOW */}

              <motion.span
                animate={{
                  opacity: copied ? 0.5 : 0.22,

                  scale: copied ? 1.4 : 1,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="absolute h-3 w-3 rounded-full bg-editor-success blur-[3px] dark:bg-dark-editor-success"
              />

              {/* DOT */}

              <span className="relative h-1.5 w-1.5 rounded-full bg-editor-success shadow-[0_0_7px_rgba(52,118,41,0.24)] dark:bg-dark-editor-success dark:shadow-[0_0_8px_rgba(97,197,59,0.20)]" />
            </motion.span>

            {/* TITLE */}

            <h2
              id="one-line-editor-title"
              className="text-[13px] font-semibold tracking-[-0.01em] text-editor-text dark:text-dark-editor-text"
            >
              {mode === "component" ? "Formatted component" : "One-line"}
            </h2>
          </div>

          {/* =================================================
                        HEADER MESSAGE
                    ================================================= */}

          <AnimatePresence mode="wait" initial={false}>
            {copied
              ? <motion.span
                  key="copied"
                  initial={{
                    opacity: 0,
                    x: -4,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  exit={{
                    opacity: 0,
                    x: -4,
                  }}
                  transition={{
                    duration: 0.16,
                  }}
                  className="hidden truncate text-[11px] font-medium text-editor-success sm:block dark:text-dark-editor-success"
                >
                  Copied to clipboard
                </motion.span>
              : isSorting
                ? <motion.span
                    key="sorting"
                    initial={{
                      opacity: 0,
                      x: -4,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      x: -4,
                    }}
                    transition={{
                      duration: 0.16,
                    }}
                    className="hidden truncate text-[11px] font-medium text-editor-success sm:block dark:text-dark-editor-success"
                  >
                    {mode === "component"
                      ? "Formatting component..."
                      : removeDuplicates
                        ? "Ordering & removing duplicates..."
                        : "Applying Tailwind order..."}
                  </motion.span>
                : sortEnabled
                  ? <motion.span
                      key={removeDuplicates ? "sorted-clean" : "sorted"}
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      exit={{
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.16,
                      }}
                      className="hidden truncate text-[11px] font-medium text-editor-success sm:block dark:text-dark-editor-success"
                    >
                      {removeDuplicates
                        ? removedDuplicatesCount > 0
                          ? `Ordered · ${removedDuplicatesCount} ${
                              removedDuplicatesCount === 1
                                ? "duplicate"
                                : "duplicates"
                            } removed`
                          : "Ordered · no duplicates found"
                        : "Tailwind order enabled"}
                    </motion.span>
                  : <motion.span
                      key="hint"
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      exit={{
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.16,
                      }}
                      className="hidden truncate text-[11px] text-editor-text-muted sm:block dark:text-dark-editor-text-muted"
                    >
                      Click result or use Copy
                    </motion.span>}
          </AnimatePresence>
        </div>

        {/* =================================================
                    ACTIONS
                ================================================= */}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* =================================================
                        TAILWIND ORDER
                    ================================================= */}

          <motion.button
            type="button"
            disabled={!hasOutput}
            onClick={handleSortToggle}
            onMouseEnter={() => setSortButtonHovered(true)}
            onMouseLeave={() => setSortButtonHovered(false)}
            onFocus={() => setSortButtonFocused(true)}
            onBlur={() => setSortButtonFocused(false)}
            aria-busy={isOrderingRequest}
            whileHover={
              hasOutput
                ? {
                    y: -1,
                  }
                : undefined
            }
            whileTap={
              hasOutput
                ? {
                    scale: 0.96,
                  }
                : undefined
            }
            transition={{
              duration: 0.15,
            }}
            aria-pressed={sortEnabled}
            aria-label={
              sortEnabled
                ? "Disable Tailwind class ordering"
                : "Sort using Tailwind recommended order"
            }
            title={
              sortEnabled
                ? "Disable Tailwind order"
                : "Sort using Tailwind recommended order"
            }
            className={`group flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md border px-2 text-[11px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/20 sm:px-2.5 ${sortEnabled ? ` border-editor-border-success/80 bg-editor-surface-success text-editor-success shadow-[0_1px_2px_rgba(52,118,41,0.06)] hover:border-editor-border-success hover:bg-editor-surface-success hover:shadow-[0_3px_10px_rgba(52,118,41,0.10)] dark:border-dark-editor-border-success/80 dark:bg-dark-editor-surface-success dark:text-dark-editor-success dark:hover:border-dark-editor-border-success dark:hover:bg-dark-editor-surface-success dark:hover:shadow-[0_3px_12px_rgba(97,197,59,0.08)] ` : ` border-editor-border bg-editor-surface-subtle text-editor-text-muted hover:border-editor-border-success/70 hover:bg-editor-surface hover:text-editor-text hover:shadow-[0_2px_8px_rgba(15,23,42,0.06)] dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle dark:text-dark-editor-text-muted dark:hover:border-dark-editor-border-success/70 dark:hover:bg-dark-editor-surface dark:hover:text-dark-editor-text dark:hover:shadow-[0_2px_10px_rgba(0,0,0,0.22)] `} disabled:pointer-events-none disabled:opacity-40`}
          >
            {/* ICON */}

            <span className="flex items-center justify-center">
              <SlidersHorizontalIcon
                ref={sortIconRef}
                size={15}
                duration={1}
                aria-hidden="true"
                className="text-current"
              />
            </span>

            {/* LABEL */}

            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isSorting ? "sorting" : "order"}
                initial={{
                  opacity: 0,
                  y: 2,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -2,
                }}
                transition={{
                  duration: 0.12,
                }}
                className="hidden sm:inline"
              >
                {isSorting ? "Sorting..." : "Tailwind order"}
              </motion.span>
            </AnimatePresence>

            {/* ACTIVE DOT */}

            <AnimatePresence>
              {sortEnabled && !isSorting && (
                <motion.span
                  initial={{
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 26,
                  }}
                  className="ml-0.5 h-1.5 w-1.5 rounded-full bg-editor-success shadow-[0_0_6px_rgba(52,118,41,0.25)] dark:bg-dark-editor-success"
                />
              )}
            </AnimatePresence>
          </motion.button>

          {/* =================================================
                        REMOVE DUPLICATES
                    ================================================= */}

          <AnimatePresence initial={false}>
            {sortEnabled && (
              <motion.button
                key="remove-duplicates"
                type="button"
                disabled={!hasOutput || isSorting}
                onClick={handleDuplicateToggle}
                initial={{
                  opacity: 0,
                  scale: 0.92,
                  x: -5,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.92,
                  x: -5,
                }}
                whileHover={
                  hasOutput && !isSorting
                    ? {
                        y: -1,
                      }
                    : undefined
                }
                whileTap={
                  hasOutput && !isSorting
                    ? {
                        scale: 0.96,
                      }
                    : undefined
                }
                transition={{
                  duration: 0.16,
                }}
                aria-pressed={removeDuplicates}
                aria-label={
                  removeDuplicates
                    ? "Keep conflicting Tailwind utilities"
                    : "Remove conflicting Tailwind utilities"
                }
                title={
                  removeDuplicates
                    ? "Duplicate removal enabled"
                    : "Remove duplicate and conflicting Tailwind utilities"
                }
                className={`group flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md border px-2 text-[11px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/20 sm:px-2.5 ${removeDuplicates ? ` border-editor-border-success/80 bg-editor-surface-success text-editor-success shadow-[0_1px_2px_rgba(52,118,41,0.06)] hover:border-editor-border-success hover:bg-editor-surface-success hover:shadow-[0_3px_10px_rgba(52,118,41,0.10)] dark:border-dark-editor-border-success/80 dark:bg-dark-editor-surface-success dark:text-dark-editor-success dark:hover:border-dark-editor-border-success dark:hover:bg-dark-editor-surface-success dark:hover:shadow-[0_3px_12px_rgba(97,197,59,0.08)] ` : ` border-editor-border bg-editor-surface-subtle text-editor-text-muted hover:border-editor-border-success/70 hover:bg-editor-surface hover:text-editor-text hover:shadow-[0_2px_8px_rgba(15,23,42,0.06)] dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle dark:text-dark-editor-text-muted dark:hover:border-dark-editor-border-success/70 dark:hover:bg-dark-editor-surface dark:hover:text-dark-editor-text dark:hover:shadow-[0_2px_10px_rgba(0,0,0,0.22)] `} disabled:pointer-events-none disabled:opacity-40`}
              >
                {/* =================================================
                                    DUPLICATE FILTER ICON
                                ================================================= */}

                <motion.span
                  initial={false}
                  animate={{
                    scale: removeDuplicates ? 1 : 0.96,

                    opacity: removeDuplicates ? 1 : 0.9,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 24,
                  }}
                  className="flex shrink-0 items-center justify-center"
                >
                  {removeDuplicates
                    ? <TbFilter2Check
                        aria-hidden="true"
                        className="text-[15px] text-editor-success dark:text-dark-editor-success"
                      />
                    : <FiLayers aria-hidden="true" className="text-[12px]" />}
                </motion.span>

                {/* TEXT */}

                <span className="hidden md:inline">Remove duplicates</span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* =================================================
                        SAVE TO PRIVATE HISTORY
                    ================================================= */}

          <motion.button
            type="button"
            disabled={!canSaveHistory || isSavingHistory || isHistorySaved}
            onClick={(event) => {
              event.stopPropagation();
              onSaveHistory?.();
            }}
            whileHover={
              canSaveHistory && !isSavingHistory && !isHistorySaved
                ? { y: -1 }
                : undefined
            }
            whileTap={
              canSaveHistory && !isHistorySaved ? { scale: 0.96 } : undefined
            }
            transition={{ duration: 0.15 }}
            aria-label={
              isSavingHistory
                ? "Saving to history"
                : isHistorySaved
                  ? "Saved to history"
                  : "Save to private history"
            }
            title={
              isHistorySaved
                ? "Saved to private history"
                : `Save to history · ${historyQuotaUsed} of ${historyQuotaLimit} used`
            }
            className={`group flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md border px-2 text-[11px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/20 sm:px-2.5 ${!canSaveHistory || isSavingHistory ? ` cursor-not-allowed border-editor-border bg-editor-surface-subtle text-editor-text-muted opacity-60 dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle dark:text-dark-editor-text-muted ` : isHistorySaved ? ` border-editor-border-success bg-editor-surface-success text-editor-success dark:border-dark-editor-border-success dark:bg-dark-editor-surface-success dark:text-dark-editor-success ` : ` border-editor-border-success bg-editor-surface-success text-editor-success shadow-[0_1px_3px_rgba(49,94,38,0.10)] hover:border-editor-border-success hover:bg-editor-surface-success hover:shadow-[0_3px_10px_rgba(52,118,41,0.12)] dark:border-dark-editor-border-success dark:bg-dark-editor-surface-success dark:text-dark-editor-success dark:hover:border-dark-editor-success dark:hover:bg-dark-editor-surface-success/90 dark:hover:text-dark-editor-success dark:hover:shadow-[0_3px_14px_rgba(97,197,59,0.16)] dark:hover:ring-1 dark:hover:ring-dark-editor-success/15 `}`}
          >
            {isSavingHistory
              ? <>
                  <FiSave
                    aria-hidden="true"
                    className="animate-pulse text-[13px]"
                  />
                  <span className="hidden sm:inline">Saving</span>
                </>
              : isHistorySaved
                ? <>
                    <FiCheck aria-hidden="true" className="text-[13px]" />
                    <span className="hidden sm:inline">Saved</span>
                  </>
                : <>
                    <FiSave aria-hidden="true" className="text-[13px]" />
                    <span className="hidden sm:inline">Save</span>
                  </>}
          </motion.button>

          {/* =================================================
                        COPY
                    ================================================= */}

          <motion.button
            type="button"
            disabled={!hasOutput}
            onClick={(event) => {
              event.stopPropagation();

              handleCopy();
            }}
            whileHover={
              hasOutput
                ? {
                    y: -1,
                  }
                : undefined
            }
            whileTap={
              hasOutput
                ? {
                    scale: 0.96,
                  }
                : undefined
            }
            transition={{
              duration: 0.15,
            }}
            aria-label={
              copied ? "Copied to clipboard" : "Copy one-line Tailwind classes"
            }
            className={`group flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md border px-2 text-[11px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/20 sm:w-[84px] sm:min-w-[84px] sm:px-3 ${!hasOutput ? ` cursor-not-allowed border-editor-border bg-editor-surface-subtle text-editor-text-muted opacity-60 dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle dark:text-dark-editor-text-muted ` : copied ? ` border-editor-border-success/80 bg-editor-surface-success text-editor-success shadow-[0_1px_3px_rgba(52,118,41,0.08)] dark:border-dark-editor-border-success/80 dark:bg-dark-editor-surface-success dark:text-dark-editor-success ` : ` border-editor-border bg-editor-surface-subtle text-editor-text-muted hover:border-editor-border-success/70 hover:bg-editor-surface hover:text-editor-text hover:shadow-[0_2px_8px_rgba(15,23,42,0.06)] dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle dark:text-dark-editor-text-muted dark:hover:border-dark-editor-border-success/70 dark:hover:bg-dark-editor-surface dark:hover:text-dark-editor-text dark:hover:shadow-[0_2px_10px_rgba(0,0,0,0.22)] `}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied
                ? <motion.span
                    key="copied"
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    transition={{
                      duration: 0.15,
                    }}
                    className="flex items-center gap-1.5"
                  >
                    <FiCheck aria-hidden="true" />

                    <span className="hidden sm:inline">Copied</span>
                  </motion.span>
                : <motion.span
                    key="copy"
                    initial={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.8,
                    }}
                    transition={{
                      duration: 0.15,
                    }}
                    className="flex items-center gap-1.5"
                  >
                    <FiClipboard aria-hidden="true" />

                    <span className="hidden sm:inline">Copy</span>
                  </motion.span>}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* =====================================================
                DUPLICATE OPTION EXPLANATION
            ===================================================== */}

      <AnimatePresence initial={false}>
        {sortEnabled && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              height: {
                duration: 0.22,
                ease: [0.22, 1, 0.36, 1],
              },

              opacity: {
                duration: 0.16,
              },
            }}
            className="shrink-0 overflow-hidden border-b border-editor-border bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor-surface"
          >
            <div className="flex items-center justify-between gap-4 px-4 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-200 ${removeDuplicates ? ` bg-editor-success shadow-[0_0_6px_rgba(52,118,41,0.24)] dark:bg-dark-editor-success ` : ` bg-editor-text-muted/50 dark:bg-dark-editor-text-muted/50 `}`}
                />

                <p className="truncate text-[10px] leading-4 text-editor-text-muted sm:text-[11px] dark:text-dark-editor-text-muted">
                  <span className="font-medium text-editor-text dark:text-dark-editor-text">
                    Optional:
                  </span>{" "}
                  remove conflicting Tailwind utilities and keep the effective
                  value.
                </p>
              </div>

              {/* STATE */}

              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={removeDuplicates ? "enabled" : "disabled"}
                  initial={{
                    opacity: 0,
                    y: 2,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -2,
                  }}
                  transition={{
                    duration: 0.12,
                  }}
                  className={`shrink-0 text-[10px] font-medium ${removeDuplicates ? ` text-editor-success dark:text-dark-editor-success ` : ` text-editor-text-muted dark:text-dark-editor-text-muted `}`}
                >
                  {removeDuplicates ? "Enabled" : "Off"}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
                OUTPUT AREA
            ===================================================== */}

      <div
        data-lenis-prevent
        className="relative flex min-h-[350px] w-full flex-1 overflow-hidden bg-editor transition-colors duration-300 dark:bg-dark-editor lg:min-h-0"
      >
        {/* =================================================
                    PROCESSING OVERLAY
                ================================================= */}

        <AnimatePresence>
          {isSorting && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px overflow-hidden"
            >
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "300%" }}
                transition={{
                  duration: 1,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                className="h-full w-1/3 bg-brand-green"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <CodeEditor
          value={output}
          mode={mode}
          parser={parser}
          readOnly
          onClickCopy={handleCopy}
          ariaLabel={
            mode === "component"
              ? "Formatted component output. Click to copy all, or drag to select code."
              : "Formatted Tailwind output. Click to copy all, or drag to select classes."
          }
          placeholder={
            mode === "component"
              ? "Your formatted component will appear here..."
              : "Your one-line Tailwind classes will appear here..."
          }
        />
      </div>
    </section>
  );
}
