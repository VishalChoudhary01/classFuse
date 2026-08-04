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

export default function Formatter() {
  const [input, setInput] =
    useState("");

  const [copied, setCopied] =
    useState(false);

  /* =========================================================
     SORT STATE
  ========================================================= */

  const [sortEnabled, setSortEnabled] =
    useState(false);

  const [sortedOutput, setSortedOutput] =
    useState("");

  const [isSorting, setIsSorting] =
    useState(false);

  const timeoutRef = useRef(null);

  /* =========================================================
     NORMALIZE
  ========================================================= */

  const normalizedOutput =
    useMemo(() => {
      return normalizeClasses(
        input
      );
    }, [input]);

  /* =========================================================
     FINAL OUTPUT
  ========================================================= */

  const output = sortEnabled
    ? sortedOutput
    : normalizedOutput;

  /* =========================================================
     TAILWIND SORTING
  ========================================================= */

  useEffect(() => {
    /*
     * Sorting disabled:
     *
     * immediately use normal ClassFuse
     * multiline → one-line behavior.
     */

    if (!sortEnabled) {
      setSortedOutput(
        normalizedOutput
      );

      setIsSorting(false);

      return;
    }

    /*
     * Nothing to sort.
     */

    if (!normalizedOutput) {
      setSortedOutput("");
      setIsSorting(false);

      return;
    }

    let cancelled = false;

    /*
     * Small debounce prevents sending an API
     * request after every single keystroke.
     */

    const timer = setTimeout(
      async () => {
        setIsSorting(true);

        try {
          const sorted =
            await sortTailwindClasses(
              normalizedOutput
            );

          if (!cancelled) {
            setSortedOutput(
              sorted
            );
          }
        } catch (error) {
          console.error(
            "Tailwind sorting failed:",
            error
          );

          /*
           * Important:
           *
           * ClassFuse should NEVER become
           * unusable because sorting failed.
           */

          if (!cancelled) {
            setSortedOutput(
              normalizedOutput
            );
          }
        } finally {
          if (!cancelled) {
            setIsSorting(
              false
            );
          }
        }
      },
      200
    );

    return () => {
      cancelled = true;

      clearTimeout(timer);
    };
  }, [
    normalizedOutput,
    sortEnabled,
  ]);

  /* =========================================================
     CLASS COUNT
  ========================================================= */

  const classCount =
    useMemo(() => {
      if (!output) {
        return 0;
      }

      return output.split(
        /\s+/
      ).length;
    }, [output]);

  /* =========================================================
     COPY
  ========================================================= */

  const handleCopy =
    async () => {
      if (!output) return;

      try {
        await navigator.clipboard.writeText(
          output
        );

        setCopied(true);

        if (
          timeoutRef.current
        ) {
          clearTimeout(
            timeoutRef.current
          );
        }

        timeoutRef.current =
          setTimeout(() => {
            setCopied(false);
          }, 1400);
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
      if (
        timeoutRef.current
      ) {
        clearTimeout(
          timeoutRef.current
        );
      }
    };
  }, []);

  return (
    <>
      <div
        className="
                    min-h-[calc(100vh-64px)]

                    bg-background
                    dark:bg-dark-background

                    transition-colors
                    duration-300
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
          <InputEditor
            input={input}
            setInput={setInput}
            classCount={
              classCount
            }
          />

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
            isSorting={
              isSorting
            }
          />
        </div>
      </div>

      <CopyToast
        copied={copied}
        classCount={
          classCount
        }
      />
    </>
  );
}