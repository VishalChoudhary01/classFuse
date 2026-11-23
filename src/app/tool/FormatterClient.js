"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { InputEditor, OutputEditor, ToastViewport } from "@/app/components";
import CopyScreenGlow from "@/app/components/CopyScreenGlow";

import GeminiBorder from "@/app/components/HOC/motion/GeminiBorder";
import FormatterHeader from "@/app/components/layout/FormatterHeader";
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
  const [toasts, setToasts] = useState([]);
  const toastTimersRef = useRef(new Map());
  const toastSequenceRef = useRef(0);
  const toastDedupeRef = useRef(new Map());
  const toastDedupeByIdRef = useRef(new Map());
  const pendingProcessingActionRef = useRef(null);

  const dismissToast = useCallback((toastId) => {
    const timer = toastTimersRef.current.get(toastId);
    if (timer) {
      clearTimeout(timer);
      toastTimersRef.current.delete(toastId);
    }

    const dedupeKey = toastDedupeByIdRef.current.get(toastId);
    if (dedupeKey && toastDedupeRef.current.get(dedupeKey) === toastId) {
      toastDedupeRef.current.delete(dedupeKey);
    }
    toastDedupeByIdRef.current.delete(toastId);

    setToasts((current) => current.filter((toast) => toast.id !== toastId));
  }, []);

  const showToast = useCallback(
    ({
      type = "info",
      title,
      description = "",
      action,
      duration,
      dedupeKey,
    }) => {
      const existingToastId = dedupeKey
        ? toastDedupeRef.current.get(dedupeKey)
        : null;
      const toastId = existingToastId ?? ++toastSequenceRef.current;
      const lifetime = duration ?? (type === "error" ? 6000 : 3500);
      const toast = {
        id: toastId,
        type,
        title,
        description,
        action,
        duration: lifetime,
        dedupeKey,
      };

      const existingTimer = toastTimersRef.current.get(toastId);
      if (existingTimer) {
        clearTimeout(existingTimer);
      }

      setToasts((current) => {
        const alreadyVisible = current.some((item) => item.id === toastId);
        return alreadyVisible
          ? current.map((item) => (item.id === toastId ? toast : item))
          : [...current, toast].slice(-3);
      });

      if (dedupeKey) {
        toastDedupeRef.current.set(dedupeKey, toastId);
        toastDedupeByIdRef.current.set(toastId, dedupeKey);
      }

      const timer = setTimeout(() => {
        toastTimersRef.current.delete(toastId);

        if (
          dedupeKey &&
          toastDedupeRef.current.get(dedupeKey) === toastId
        ) {
          toastDedupeRef.current.delete(dedupeKey);
        }
        toastDedupeByIdRef.current.delete(toastId);
        setToasts((current) => current.filter((item) => item.id !== toastId));
      }, lifetime);
      toastTimersRef.current.set(toastId, timer);
    },
    [],
  );

  const handleProcessingAction = useCallback((action) => {
    pendingProcessingActionRef.current = { ...action };
  }, []);

  const notifyProcessingSuccess = useCallback(
    (currentMode, result = {}) => {
      const pending = pendingProcessingActionRef.current;
      if (!pending) return;
      if (pending.mode !== currentMode) {
        pendingProcessingActionRef.current = null;
        return;
      }
      pendingProcessingActionRef.current = null;

      if (pending.kind === "order" && !pending.enabled) {
        showToast({
          type: "success",
          title:
            currentMode === "component"
              ? "Original component class order preserved"
              : "Original class order restored",
          description: "Your source order has been preserved.",
        });
        return;
      }

      if (pending.kind === "order") {
        showToast({
          type: "success",
          title:
            currentMode === "component"
              ? "Component source formatted"
              : "Tailwind classes ordered",
          description: pending.removeDuplicates
            ? result.removedCount > 0
              ? `${result.removedCount} duplicate ${result.removedCount === 1 ? "class" : "classes"} removed.`
              : "Ordering completed. No duplicate classes found."
            : "Recommended utility order applied.",
        });
        return;
      }

      if (pending.kind === "duplicates") {
        showToast({
          type: "success",
          title: pending.enabled
            ? "Duplicate removal complete"
            : "Duplicate removal disabled",
          description: pending.enabled
            ? result.removedCount > 0
              ? `${result.removedCount} duplicate ${result.removedCount === 1 ? "class" : "classes"} removed.`
              : "No duplicate classes were found."
            : "Duplicate classes are preserved in the output.",
        });
      }
    },
    [showToast],
  );

  const notifyProcessingFailure = useCallback(
    (currentMode, error) => {
      const pending = pendingProcessingActionRef.current;
      if (!pending) return;
      if (pending.mode !== currentMode) {
        pendingProcessingActionRef.current = null;
        return;
      }
      pendingProcessingActionRef.current = null;
      showToast({
        type: "error",
        title:
          currentMode === "component"
            ? "Component formatting failed"
            : "Tailwind ordering failed",
        description: error?.message || "Please try again.",
      });
    },
    [showToast],
  );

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
      notifyProcessingSuccess("tailwind", { removedCount: 0 });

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
          notifyProcessingSuccess("tailwind", result);
        }
      } catch (error) {
        console.error("Tailwind formatting failed:", error);

        if (!cancelled) {
          setSortedOutput(normalizedOutput);

          setRemovedDuplicatesCount(0);
          notifyProcessingFailure("tailwind", error);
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
  }, [
    mode,
    normalizedOutput,
    sortEnabled,
    removeDuplicates,
    notifyProcessingSuccess,
    notifyProcessingFailure,
  ]);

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
          notifyProcessingSuccess("component", result);
        }
      } catch (error) {
        if (!cancelled && error?.name !== "AbortError") {
          setComponentOutput("");
          setComponentClassCount(0);
          setComponentRemovedDuplicatesCount(0);
          setComponentError(
            error?.message || "The component could not be formatted.",
          );
          notifyProcessingFailure("component", error);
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
  }, [
    mode,
    input,
    parser,
    componentSortEnabled,
    componentRemoveDuplicates,
    notifyProcessingSuccess,
    notifyProcessingFailure,
  ]);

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
        showToast({
          type: "warning",
          title: "Private history is full",
          description: "Remove a saved item before saving another result.",
          action: { label: "Manage history", href: "/history" },
          duration: 6000,
        });
        return;
      }

      if (!response.ok) {
        throw new Error(result.error || "This result could not be saved.");
      }

      setHistoryQuota(result.quota);
      setIsHistorySaved(true);
      showToast({
        type: "success",
        title: "Saved to private history",
        description: `Your result is saved · ${result.quota.used}/${result.quota.limit} slots used.`,
      });
    } catch (error) {
      showToast({
        type: "error",
        title: "Could not save to history",
        description: error?.message || "Please try again.",
      });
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

      showToast({
        type: "success",
        dedupeKey: "copy-success",
        title: "Copied to clipboard",
        description:
          mode === "component"
            ? "Formatted component source copied successfully."
            : `${classCount} ${classCount === 1 ? "class" : "classes"} copied successfully.`,
      });
      setCopied(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 1400);
    } catch (error) {
      console.error("Failed to copy:", error);
      showToast({
        type: "error",
        title: "Copy failed",
        description: "Clipboard access was unavailable. Please try again.",
      });
    }
  };

  /* =========================================================
     CLEANUP
  ========================================================= */

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      for (const timer of toastTimersRef.current.values()) {
        clearTimeout(timer);
      }
      toastTimersRef.current.clear();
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
      <main
        className="
                    flex
                    min-h-[calc(100vh-64px)]
                    flex-col

                    bg-background

                    transition-colors
                    duration-300

                    dark:bg-dark-background
                "
      >
        <FormatterHeader
          parser={parser}
          setParser={setParser}
          setMode={setMode}
        />
        <div
          className="
                        mx-auto
                        grid
                        min-h-[400px]
                        w-full
                        max-w-[1900px]
                        flex-1
                        grid-cols-1
                        gap-3
                        p-3
                        sm:p-4
                        lg:min-h-0
                        lg:grid-cols-2
                    "
        >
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
            parser={parser}
          />

          {/* =================================================
                        OUTPUT
                    ================================================= */}

          <GeminiBorder active={hasInput} continuous={false}>
            <OutputEditor
              output={output}
              copied={copied}
              handleCopy={handleCopy}
              onProcessingAction={handleProcessingAction}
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
              parser={parser}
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
      </main>

      {/* =====================================================
                TOAST NOTIFICATIONS
            ===================================================== */}

      <CopyScreenGlow active={copied} />
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
