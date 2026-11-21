"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  CopyToast,
  InputEditor,
  OutputEditor,
} from "@/app/components";

import {
  normalizeClasses,
  sortTailwindClasses,
} from "@/app/lib/formatTailwindClasses";

import GeminiBorder from "@/app/components/HOC/motion/GeminiBorder";
import Link from "next/link";
import { useFormatterDraft } from "@/app/Provider/FormatterDraftProvider";


export default function Formatter() {
  const {
    input,
    setInput,
    sortEnabled,
    setSortEnabled,
    removeDuplicates,
    setRemoveDuplicates,
  } = useFormatterDraft();

  const [copied, setCopied] =
    useState(false);


  const [
    sortedOutput,
    setSortedOutput,
  ] = useState("");


  const [
    removedDuplicatesCount,
    setRemovedDuplicatesCount,
  ] = useState(0);


  const [
    isSorting,
    setIsSorting,
  ] = useState(false);

  const [isSavingHistory, setIsSavingHistory] = useState(false);
  const [isHistorySaved, setIsHistorySaved] = useState(false);
  const [historyFeedback, setHistoryFeedback] = useState("");
  const [historyQuota, setHistoryQuota] = useState({
    used: 0,
    limit: 5,
    remaining: 5,
  });


  const timeoutRef =
    useRef(null);


  /* =========================================================
     NORMALIZE INPUT
  ========================================================= */

  const normalizedOutput =
    useMemo(() => {
      return normalizeClasses(
        input
      );
    }, [input]);


  /* =========================================================
     OUTPUT
  ========================================================= */

  const output =
    sortEnabled
      ? sortedOutput
      : normalizedOutput;


  /* =========================================================
     TAILWIND SORTING
  ========================================================= */

  useEffect(() => {
    /*
     * Tailwind order disabled.
     *
     * We use the normalized input
     * directly.
     */

    if (!sortEnabled) {
      setSortedOutput(
        normalizedOutput
      );

      setRemovedDuplicatesCount(
        0
      );

      setIsSorting(false);

      return;
    }


    /*
     * No input.
     */

    if (!normalizedOutput) {
      setSortedOutput("");

      setRemovedDuplicatesCount(
        0
      );

      setIsSorting(false);

      return;
    }


    let cancelled = false;

    setIsSorting(true);


    /*
     * Small debounce so the API isn't
     * called on every single keystroke.
     */

    const timer =
      setTimeout(
        async () => {
          try {
            const result =
              await sortTailwindClasses(
                normalizedOutput,
                {
                  removeDuplicates,
                }
              );


            if (!cancelled) {
              setSortedOutput(
                result.output
              );


              setRemovedDuplicatesCount(
                removeDuplicates
                  ? result.removedCount
                  : 0
              );
            }

          } catch (error) {
            console.error(
              "Tailwind formatting failed:",
              error
            );


            if (!cancelled) {
              setSortedOutput(
                normalizedOutput
              );

              setRemovedDuplicatesCount(
                0
              );
            }

          } finally {
            if (!cancelled) {
              setIsSorting(false);
            }
          }
        },
        200
      );


    return () => {
      cancelled = true;

      clearTimeout(
        timer
      );
    };

  }, [
    normalizedOutput,
    sortEnabled,
    removeDuplicates,
  ]);


  /* =========================================================
     CLASS COUNT
  ========================================================= */

  const classCount =
    useMemo(() => {
      if (!output) {
        return 0;
      }

      return output
        .split(/\s+/)
        .filter(Boolean)
        .length;

    }, [output]);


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
    setIsHistorySaved(false);
    setHistoryFeedback("");
  }, [
    input,
    sortEnabled,
    removeDuplicates,
  ]);


  /* =========================================================
     SAVE HISTORY
  ========================================================= */

  const handleSaveHistory = async () => {
    if (
      !input.trim() ||
      !output.trim() ||
      isSorting ||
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
          options: {
            sortEnabled,
            removeDuplicates: sortEnabled && removeDuplicates,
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
        setHistoryFeedback(
          "Your saved history is full. Remove an item to save another."
        );
        return;
      }

      if (!response.ok) {
        throw new Error(
          result.error || "This result could not be saved."
        );
      }

      setHistoryQuota(result.quota);
      setIsHistorySaved(true);
      setHistoryFeedback(
        `Saved to your private history · ${result.quota.used}/${result.quota.limit}`
      );
    } catch (error) {
      setHistoryFeedback(
        error?.message || "This result could not be saved. Try again."
      );
    } finally {
      setIsSavingHistory(false);
    }
  };


  /* =========================================================
     COPY
  ========================================================= */

  const handleCopy =
    async () => {
      if (!output) {
        return;
      }


      try {
        await navigator.clipboard.writeText(
          output
        );


        setCopied(true);


        if (timeoutRef.current) {
          clearTimeout(
            timeoutRef.current
          );
        }


        timeoutRef.current =
          setTimeout(
            () => {
              setCopied(false);
            },
            1400
          );

      } catch (error) {
        console.error(
          "Failed to copy:",
          error
        );
      }
    };


  /* =========================================================
     CLEANUP
  ========================================================= */

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(
          timeoutRef.current
        );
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

  const hasInput =
    input.trim().length > 0;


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

          {/* =================================================
                        INPUT
                    ================================================= */}

          <InputEditor
            input={input}
            setInput={setInput}
            classCount={classCount}
          />


          {/* =================================================
                        OUTPUT
                    ================================================= */}

          <GeminiBorder
            active={hasInput}
            continuous={false}
          >
            <OutputEditor
              output={output}

              copied={copied}

              handleCopy={
                handleCopy
              }

              sortEnabled={
                sortEnabled
              }

              setSortEnabled={
                setSortEnabled
              }

              removeDuplicates={
                removeDuplicates
              }

              setRemoveDuplicates={
                setRemoveDuplicates
              }

              isSorting={
                isSorting
              }

              removedDuplicatesCount={
                removedDuplicatesCount
              }

              onSaveHistory={handleSaveHistory}
              canSaveHistory={Boolean(
                input.trim() &&
                output.trim() &&
                !isSorting &&
                !isSavingHistory
              )}
              isSavingHistory={isSavingHistory}
              isHistorySaved={isHistorySaved}
              historyQuotaUsed={historyQuota.used}
              historyQuotaLimit={historyQuota.limit}
            />
          </GeminiBorder>

        </div>

        {historyFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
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
          </motion.div>
        )}
      </div>


      {/* =====================================================
                COPY TOAST
            ===================================================== */}

      <CopyToast
        copied={copied}
        classCount={classCount}
      />
    </>
  );
}