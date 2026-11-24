"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { InputEditor, OutputEditor, ToastViewport } from "@/app/components";
import CopyScreenGlow from "@/app/components/CopyScreenGlow";

import GeminiBorder from "@/app/components/HOC/motion/GeminiBorder";
import FormatterHeader from "@/app/components/layout/FormatterHeader";
import { useFormatterDraft } from "@/app/Provider/FormatterDraftProvider";

export default function Formatter() {
  const {
    input, setInput, parser, setParser,
    componentSortEnabled, setComponentSortEnabled,
    componentRemoveDuplicates, setComponentRemoveDuplicates,
    restoreNotice, setRestoreNotice,
  } = useFormatterDraft();
  const previousDraftRef = useRef({
    input, parser,
    sortEnabled: componentSortEnabled,
    removeDuplicates: componentRemoveDuplicates,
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

        if (dedupeKey && toastDedupeRef.current.get(dedupeKey) === toastId) {
          toastDedupeRef.current.delete(dedupeKey);
        }
        toastDedupeByIdRef.current.delete(toastId);
        setToasts((current) => current.filter((item) => item.id !== toastId));
      }, lifetime);
      toastTimersRef.current.set(toastId, timer);
    },
    [],
  );

  useEffect(() => {
    if (!restoreNotice) return;
    showToast({ type: "info", title: "Legacy history converted", description: restoreNotice, duration: 6000 });
    setRestoreNotice("");
  }, [restoreNotice, setRestoreNotice, showToast]);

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
              : "Original component class order restored",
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
              : "Component Tailwind classes ordered",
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
            : "Component formatting failed",
        description: error?.message || "Please try again.",
      });
    },
    [showToast],
  );

  const [output, setOutput] = useState("");
  const [classCount, setClassCount] = useState(0);
  const [removedDuplicatesCount, setRemovedDuplicatesCount] = useState(0);
  const [isFormatting, setIsFormatting] = useState(false);
  const [formatError, setFormatError] = useState("");
  const [isSavingHistory, setIsSavingHistory] = useState(false);
  const [isHistorySaved, setIsHistorySaved] = useState(false);
  const [historyQuota, setHistoryQuota] = useState({ used: 0, limit: 5, remaining: 5 });
  const timeoutRef = useRef(null);
  const activeFormatControllerRef = useRef(null);
  const formatRequestIdRef = useRef(0);
  const isProcessing = isFormatting;

  const handleParserChange = useCallback(
    (nextParser) => {
      if (nextParser === parser) return;

      // Invalidate the previous parser result without discarding the source.
      formatRequestIdRef.current += 1;
      activeFormatControllerRef.current?.abort();
      activeFormatControllerRef.current = null;
      setOutput("");
      setClassCount(0);
      setRemovedDuplicatesCount(0);
      setFormatError("");
      setIsFormatting(Boolean(input.trim()));
      setParser(nextParser);
    },
    [input, parser, setParser],
  );

  const handleSourceClearStart = useCallback(() => {
    // Stop in-flight requests before the editor's short clear animation runs.
    formatRequestIdRef.current += 1;
    activeFormatControllerRef.current?.abort();
    activeFormatControllerRef.current = null;
    setOutput("");
    setClassCount(0);
    setRemovedDuplicatesCount(0);
    setFormatError("");
    setIsFormatting(false);
    setIsHistorySaved(false);
    setCopied(false);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!input.trim()) {
      formatRequestIdRef.current += 1;
      setOutput("");
      setClassCount(0);
      setRemovedDuplicatesCount(0);
      setFormatError("");
      setIsFormatting(false);
      return undefined;
    }

    let cancelled = false;
    const requestId = ++formatRequestIdRef.current;
    const controller = new AbortController();
    activeFormatControllerRef.current = controller;

    setIsFormatting(true);
    setFormatError("");
    setOutput("");
    setClassCount(0);
    setRemovedDuplicatesCount(0);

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
            removeDuplicates:
              componentSortEnabled && componentRemoveDuplicates,
          }),
        });
        const result = await response.json().catch(() => null);

        if (!response.ok) {
          const message =
            result?.error ||
            `Component formatting failed (HTTP ${response.status}).`;
          const location = Number.isInteger(result?.line)
            ? ` (line ${result.line}${Number.isInteger(result.column) ? `, column ${result.column}` : ""})`
            : "";
          const formatError = new Error(`${message}${location}`);
          formatError.code = result?.code;
          formatError.line = result?.line;
          formatError.column = result?.column;
          throw formatError;
        }

        if (!cancelled && requestId === formatRequestIdRef.current) {
          setOutput(result.output || "");
          setClassCount(
            Number.isInteger(result.classCount) ? result.classCount : 0,
          );
          setRemovedDuplicatesCount(result.removedCount || 0);
          setFormatError("");
          notifyProcessingSuccess("component", result);
        }
      } catch (error) {
        if (
          !cancelled &&
          requestId === formatRequestIdRef.current &&
          error?.name !== "AbortError"
        ) {
          setOutput("");
          setClassCount(0);
          setRemovedDuplicatesCount(0);
          setFormatError(
            error?.message || "The component could not be formatted.",
          );
          notifyProcessingFailure("component", error);
        }
      } finally {
        if (!cancelled && requestId === formatRequestIdRef.current) {
          setIsFormatting(false);
          if (activeFormatControllerRef.current === controller) {
            activeFormatControllerRef.current = null;
          }
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
      if (activeFormatControllerRef.current === controller) {
        activeFormatControllerRef.current = null;
      }
    };
  }, [
    input,
    parser,
    componentSortEnabled,
    componentRemoveDuplicates,
    notifyProcessingSuccess,
    notifyProcessingFailure,
  ]);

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
      previousDraft.parser !== parser ||
      previousDraft.sortEnabled !== componentSortEnabled ||
      previousDraft.removeDuplicates !== componentRemoveDuplicates;
    if (hasDraftChanged) setIsHistorySaved(false);
    previousDraftRef.current = {
      input, parser,
      sortEnabled: componentSortEnabled,
      removeDuplicates: componentRemoveDuplicates,
    };
  }, [input, parser, componentSortEnabled, componentRemoveDuplicates]);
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
          options: {
            mode: "component",
            parser,
            sortEnabled: componentSortEnabled,
            removeDuplicates: componentSortEnabled && componentRemoveDuplicates,
          },
          removedCount: removedDuplicatesCount,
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
        description: "Formatted component source copied successfully.",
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
        className="flex min-h-[calc(100vh-64px)] flex-col bg-background transition-colors duration-300 dark:bg-dark-background lg:h-[calc(100dvh-64px)] lg:min-h-0 lg:overflow-hidden"
      >
        <FormatterHeader parser={parser} setParser={handleParserChange} />
        {formatError && (
          <output
            aria-live="polite"
            className="mx-auto mb-2 block w-full max-w-[1900px] shrink-0 px-3 text-[11px] leading-5 text-[#A04D42] sm:px-4 dark:text-[#E2A49B]"
          >
            <span className="block rounded-[7px] border border-[#E8CFCB] bg-[#FBF1EF] px-3 py-2 dark:border-[#57342F] dark:bg-[#261714]">
              {formatError}
            </span>
          </output>
        )}
        <div
          className="mx-auto grid min-h-[400px] w-full max-w-[1900px] flex-1 grid-cols-1 gap-2.5 px-3 pb-3 sm:gap-3 sm:px-4 sm:pb-4 lg:min-h-0 lg:grid-cols-2 lg:grid-rows-1"
        >

          {/* =================================================
                        INPUT
                    ================================================= */}

          <InputEditor
            input={input}
            setInput={setInput}
            classCount={classCount}
            parser={parser}
            onClearStart={handleSourceClearStart}
          />

          {/* =================================================
                        OUTPUT
                    ================================================= */}

          <GeminiBorder
            active={hasInput}
            continuous={false}
            radius="10px"
            className="h-full min-h-0"
          >
            <OutputEditor
              output={output}
              copied={copied}
              handleCopy={handleCopy}
              onProcessingAction={handleProcessingAction}
              sortEnabled={componentSortEnabled}
              setSortEnabled={setComponentSortEnabled}
              removeDuplicates={componentRemoveDuplicates}
              setRemoveDuplicates={setComponentRemoveDuplicates}
              isFormatting={isProcessing}
              removedDuplicatesCount={removedDuplicatesCount}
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
