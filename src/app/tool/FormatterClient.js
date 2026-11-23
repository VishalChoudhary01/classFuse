"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CopyToast, InputEditor, OutputEditor } from "@/app/components";

import GeminiBorder from "@/app/components/HOC/motion/GeminiBorder";
import {
  normalizeClasses,
  sortTailwindClasses,
} from "@/app/lib/formatTailwindClasses";
import { useFormatterDraft } from "@/app/Provider/FormatterDraftProvider";

export default function Formatter() {
  const {
    input,
    setInput,
    mode,
    setMode,
    parser,
    setParser,
    sortEnabled,
    setSortEnabled,
    removeDuplicates,
    setRemoveDuplicates,
    componentSortEnabled,
    setComponentSortEnabled,
    componentRemoveDuplicates,
    setComponentRemoveDuplicates,
  } = useFormatterDraft();
  const previousDraftRef = useRef({
    input,
    mode,
    parser,
    sortEnabled,
    removeDuplicates,
    componentSortEnabled,
    componentRemoveDuplicates,
  });

  const [copied, setCopied] = useState(false);

  const [sortedOutput, setSortedOutput] = useState("");

  const [removedDuplicatesCount, setRemovedDuplicatesCount] = useState(0);

  const [isSorting, setIsSorting] = useState(false);
  const [componentOutput, setComponentOutput] = useState("");
  const [componentClassCount, setComponentClassCount] = useState(0);
  const [componentRemovedDuplicatesCount, setComponentRemovedDuplicatesCount] =
    useState(0);
  const [isFormattingComponent, setIsFormattingComponent] = useState(false);
  const [componentError, setComponentError] = useState("");

  const [isSavingHistory, setIsSavingHistory] = useState(false);
  const [isHistorySaved, setIsHistorySaved] = useState(false);
  const [historyFeedback, setHistoryFeedback] = useState("");
  const [historyQuota, setHistoryQuota] = useState({
    used: 0,
    limit: 5,
    remaining: 5,
  });

  const timeoutRef = useRef(null);

  /* =========================================================
     NORMALIZE INPUT
  ========================================================= */

  const normalizedOutput = useMemo(() => {
    return mode === "tailwind" ? normalizeClasses(input) : "";
  }, [input, mode]);

  /* =========================================================
     OUTPUT
  ========================================================= */

  const output =
    mode === "component"
      ? componentOutput
      : sortEnabled
        ? sortedOutput
        : normalizedOutput;
  const activeSortEnabled =
    mode === "component" ? componentSortEnabled : sortEnabled;
  const activeRemoveDuplicates =
    mode === "component" ? componentRemoveDuplicates : removeDuplicates;
  const activeRemovedDuplicatesCount =
    mode === "component"
      ? componentRemovedDuplicatesCount
      : removedDuplicatesCount;
  const isProcessing = mode === "component" ? isFormattingComponent : isSorting;

  /* =========================================================
     TAILWIND SORTING
  ========================================================= */

  useEffect(() => {
    if (mode !== "tailwind") {
      setIsSorting(false);
      return undefined;
    }

    /*
     * Tailwind order disabled.
     *
     * We use the normalized input
     * directly.
     */

    if (!sortEnabled) {
      setSortedOutput(normalizedOutput);

      setRemovedDuplicatesCount(0);

      setIsSorting(false);

      return;
    }

    /*
     * No input.
     */

    if (!normalizedOutput) {
      setSortedOutput("");

      setRemovedDuplicatesCount(0);

      setIsSorting(false);

      return;
    }

    let cancelled = false;

    setIsSorting(true);

    /*
     * Small debounce so the API isn't
     * called on every single keystroke.
     */

    const timer = setTimeout(async () => {
      try {
        const result = await sortTailwindClasses(normalizedOutput, {
          removeDuplicates,
        });

        if (!cancelled) {
          setSortedOutput(result.output);

          setRemovedDuplicatesCount(removeDuplicates ? result.removedCount : 0);
        }
      } catch (error) {
        console.error("Tailwind formatting failed:", error);

        if (!cancelled) {
          setSortedOutput(normalizedOutput);

          setRemovedDuplicatesCount(0);
        }
      } finally {
        if (!cancelled) {
          setIsSorting(false);
        }
      }
    }, 200);

    return () => {
      cancelled = true;

      clearTimeout(timer);
    };
  }, [mode, normalizedOutput, sortEnabled, removeDuplicates]);

  /* =========================================================
     COMPONENT FORMATTING
  ========================================================= */

  useEffect(() => {
    if (mode !== "component") {
      setIsFormattingComponent(false);
      setComponentError("");
      return undefined;
    }

    if (!input.trim()) {
      setComponentOutput("");
      setComponentClassCount(0);
      setComponentRemovedDuplicatesCount(0);
      setComponentError("");
      setIsFormattingComponent(false);
      return undefined;
    }

    let cancelled = false;
    const controller = new AbortController();

    setIsFormattingComponent(true);
    setComponentError("");
    setComponentOutput("");
    setComponentClassCount(0);
    setComponentRemovedDuplicatesCount(0);

    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/format-component", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            code: input,
            parser,
            sortEnabled: componentSortEnabled,
            removeDuplicates: componentSortEnabled && componentRemoveDuplicates,
          }),
        });
        const result = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            result?.error ||
              `Component formatting failed (HTTP ${response.status}).`,
          );
        }

        if (!cancelled) {
          setComponentOutput(result.output || "");
          setComponentClassCount(
            Number.isInteger(result.classCount) ? result.classCount : 0,
          );
          setComponentRemovedDuplicatesCount(result.removedCount || 0);
        }
      } catch (error) {
        if (!cancelled && error?.name !== "AbortError") {
          setComponentOutput("");
          setComponentClassCount(0);
          setComponentRemovedDuplicatesCount(0);
          setComponentError(
            error?.message || "The component could not be formatted.",
          );
        }
      } finally {
        if (!cancelled) {
          setIsFormattingComponent(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [mode, input, parser, componentSortEnabled, componentRemoveDuplicates]);

  /* =========================================================
     CLASS COUNT
  ========================================================= */

  const classCount = useMemo(() => {
    if (mode === "component") {
      return componentClassCount;
    }

    if (!output) {
      return 0;
    }

    return output.split(/\s+/).filter(Boolean).length;
  }, [mode, output, componentClassCount]);

  /* =========================================================
     HISTORY QUOTA
  ========================================================= */

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/history", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          return null;
        }

        return response.json();
      })
      .then((result) => {
        if (result?.quota) {
          setHistoryQuota(result.quota);
        }
      })
      .catch((error) => {
        if (error?.name !== "AbortError") {
          console.error("Unable to load history quota:", error);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const previousDraft = previousDraftRef.current;

    const hasDraftChanged =
      previousDraft.input !== input ||
      previousDraft.mode !== mode ||
      previousDraft.parser !== parser ||
      previousDraft.sortEnabled !== sortEnabled ||
      previousDraft.removeDuplicates !== removeDuplicates ||
      previousDraft.componentSortEnabled !== componentSortEnabled ||
      previousDraft.componentRemoveDuplicates !== componentRemoveDuplicates;

    if (hasDraftChanged) {
      setIsHistorySaved(false);
      setHistoryFeedback("");
    }

    previousDraftRef.current = {
      input,
      mode,
      parser,
      sortEnabled,
      removeDuplicates,
      componentSortEnabled,
      componentRemoveDuplicates,
    };
  }, [
    input,
    mode,
    parser,
    sortEnabled,
    removeDuplicates,
    componentSortEnabled,
    componentRemoveDuplicates,
  ]);
  /* =========================================================
     SAVE HISTORY
  ========================================================= */

  const handleSaveHistory = async () => {
    if (
      !input.trim() ||
      !output.trim() ||
      isProcessing ||
      isSavingHistory ||
      isHistorySaved
    ) {
      return;
    }

    setIsSavingHistory(true);
    setHistoryFeedback("");

    try {
      const response = await fetch("/api/history", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          originalInput: input,
          formattedOutput: output,
          options:
            mode === "component"
              ? {
                  mode: "component",
                  parser,
                  sortEnabled: componentSortEnabled,
                  removeDuplicates:
                    componentSortEnabled && componentRemoveDuplicates,
                }
              : {
                  mode: "tailwind",
                  sortEnabled,
                  removeDuplicates: sortEnabled && removeDuplicates,
                },
          removedCount: activeRemovedDuplicatesCount,
        }),
      });

      const result = await response.json();

      if (response.status === 409) {
        setHistoryQuota({
          used: result.limit || historyQuota.limit,
          limit: result.limit || historyQuota.limit,
          remaining: 0,
        });
        setHistoryFeedback(
          "Your saved history is full. Remove an item to save another.",
        );
        return;
      }

      if (!response.ok) {
        throw new Error(result.error || "This result could not be saved.");
      }

      setHistoryQuota(result.quota);
      setIsHistorySaved(true);
      setHistoryFeedback(
        `Saved to your private history · ${result.quota.used}/${result.quota.limit}`,
      );
    } catch (error) {
      setHistoryFeedback(
        error?.message || "This result could not be saved. Try again.",
      );
    } finally {
      setIsSavingHistory(false);
    }
  };

  /* =========================================================
     COPY
  ========================================================= */

  const handleCopy = async () => {
    if (!output) {
      return;
    }

    try {
      await navigator.clipboard.writeText(output);

      setCopied(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 1400);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  /* =========================================================
     CLEANUP
  ========================================================= */

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  /* =========================================================
     INPUT STATE
  ========================================================= */

  /*
   * Border is active only after
   * the user has entered something.
   */

  const hasInput = input.trim().length > 0;

  return (
    <>
      <div
        className="
                    min-h-[calc(100vh-64px)]

                    bg-background

                    transition-colors
                    duration-300

                    dark:bg-dark-background
                "
      >
        <div
          className="
                        mx-auto

                        grid

                        min-h-[calc(100vh-64px)]

                        w-full
                        max-w-[1900px]

                        grid-cols-1

                        gap-3

                        p-3

                        sm:p-4

                        lg:grid-cols-2
                    "
        >
          <div className="col-span-1 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-editor-border bg-editor-surface px-3 py-2.5 dark:border-dark-editor-border dark:bg-dark-editor-surface lg:col-span-2">
            <div className="min-w-0">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-editor-text-muted dark:text-dark-editor-text-muted">
                Formatter mode
              </p>
              <p className="mt-0.5 text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
                Format Tailwind utilities or complete component source
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center rounded-lg border border-editor-border bg-editor p-1 dark:border-dark-editor-border dark:bg-dark-editor">
                <button
                  type="button"
                  aria-pressed={mode === "tailwind"}
                  onClick={() => setMode("tailwind")}
                  className={`h-8 rounded-md px-3 text-[10px] font-semibold transition-colors ${mode === "tailwind" ? "bg-[#EAF2DE] text-[#4D6534] dark:bg-[#1C2819] dark:text-[#C0D69D]" : "text-editor-text-muted hover:text-editor-text dark:text-dark-editor-text-muted dark:hover:text-dark-editor-text"}`}
                >
                  Tailwind
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "component"}
                  onClick={() => setMode("component")}
                  className={`h-8 rounded-md px-3 text-[10px] font-semibold transition-colors ${mode === "component" ? "bg-[#EAF2DE] text-[#4D6534] dark:bg-[#1C2819] dark:text-[#C0D69D]" : "text-editor-text-muted hover:text-editor-text dark:text-dark-editor-text-muted dark:hover:text-dark-editor-text"}`}
                >
                  Component
                </button>
              </div>
              {mode === "component" && (
                <label className="flex h-10 items-center gap-2 rounded-lg border border-editor-border bg-editor px-2.5 dark:border-dark-editor-border dark:bg-dark-editor">
                  <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-editor-text-muted dark:text-dark-editor-text-muted">
                    Parser
                  </span>
                  <select
                    value={parser}
                    onChange={(event) => setParser(event.target.value)}
                    aria-label="Component parser"
                    className="max-w-[90px] bg-transparent text-[10px] font-semibold text-editor-text outline-none dark:text-dark-editor-text"
                  >
                    <option value="jsx">JSX</option>
                    <option value="tsx">TSX</option>
                  </select>
                </label>
              )}
            </div>
          </div>
          {mode === "component" && componentError && (
            <output
              aria-live="polite"
              className="col-span-1 block rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3.5 py-2.5 text-[11px] leading-5 text-[#A04D42] dark:border-[#57342F] dark:bg-[#261714] dark:text-[#E2A49B] lg:col-span-2"
            >
              {componentError}
            </output>
          )}

          {/* =================================================
                        INPUT
                    ================================================= */}

          <InputEditor
            input={input}
            setInput={setInput}
            classCount={classCount}
            mode={mode}
          />

          {/* =================================================
                        OUTPUT
                    ================================================= */}

          <GeminiBorder active={hasInput} continuous={false}>
            <OutputEditor
              output={output}
              copied={copied}
              handleCopy={handleCopy}
              sortEnabled={activeSortEnabled}
              setSortEnabled={
                mode === "component" ? setComponentSortEnabled : setSortEnabled
              }
              removeDuplicates={activeRemoveDuplicates}
              setRemoveDuplicates={
                mode === "component"
                  ? setComponentRemoveDuplicates
                  : setRemoveDuplicates
              }
              isSorting={isProcessing}
              removedDuplicatesCount={activeRemovedDuplicatesCount}
              mode={mode}
              onSaveHistory={handleSaveHistory}
              canSaveHistory={Boolean(
                input.trim() &&
                  output.trim() &&
                  !isProcessing &&
                  !isSavingHistory,
              )}
              isSavingHistory={isSavingHistory}
              isHistorySaved={isHistorySaved}
              historyQuotaUsed={historyQuota.used}
              historyQuotaLimit={historyQuota.limit}
            />
          </GeminiBorder>
        </div>

        {historyFeedback && (
          <motion.output
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            aria-live="polite"
            className="mx-3 mb-3 flex items-center justify-between gap-3 rounded-lg border border-editor-border bg-editor-surface px-3.5 py-2.5 text-[11px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted sm:mx-4"
          >
            <span className="min-w-0">{historyFeedback}</span>

            {historyFeedback.includes("history is full") && (
              <Link
                href="/history"
                className="shrink-0 font-semibold text-editor-success underline decoration-editor-success/30 underline-offset-4 dark:text-dark-editor-success"
              >
                Manage history
              </Link>
            )}
          </motion.output>
        )}
      </div>

      {/* =====================================================
                COPY TOAST
            ===================================================== */}

      <CopyToast copied={copied} classCount={classCount} />
    </>
  );
}
