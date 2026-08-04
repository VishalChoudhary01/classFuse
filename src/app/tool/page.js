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
     TAILWIND ORDER
  ========================================================= */

  const [
    sortEnabled,
    setSortEnabled,
  ] = useState(false);

  /* =========================================================
     DUPLICATE / CONFLICT RESOLUTION
  ========================================================= */

  const [
    removeDuplicates,
    setRemoveDuplicates,
  ] = useState(false);

  /* =========================================================
     FORMATTED OUTPUT
  ========================================================= */

  const [
    sortedOutput,
    setSortedOutput,
  ] = useState("");

  const [
    isSorting,
    setIsSorting,
  ] = useState(false);

  const timeoutRef =
    useRef(null);

  /* =========================================================
     NORMALIZE

     This ONLY:
     multiline -> one line

     No Tailwind logic happens here.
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

  const output =
    sortEnabled
      ? sortedOutput
      : normalizedOutput;

  /* =========================================================
     TAILWIND PROCESSING
  ========================================================= */

  useEffect(() => {
    /*
     * Tailwind order disabled.
     *
     * ClassFuse behaves as the simple
     * multiline -> one-line formatter.
     */

    if (!sortEnabled) {
      setSortedOutput(
        normalizedOutput
      );

      setIsSorting(false);

      return;
    }

    /*
     * Nothing to process.
     */

    if (!normalizedOutput) {
      setSortedOutput("");

      setIsSorting(false);

      return;
    }

    let cancelled = false;

    /*
     * Debounce API calls while typing.
     */

    const timer =
      setTimeout(
        async () => {
          setIsSorting(
            true
          );

          try {
            const formatted =
              await sortTailwindClasses(
                normalizedOutput,
                {
                  removeDuplicates,
                }
              );

            if (
              !cancelled
            ) {
              setSortedOutput(
                formatted
              );
            }
          } catch (
          error
          ) {
            console.error(
              "Tailwind formatting failed:",
              error
            );

            /*
             * Never make ClassFuse
             * unusable because the
             * Tailwind API failed.
             */

            if (
              !cancelled
            ) {
              setSortedOutput(
                normalizedOutput
              );
            }
          } finally {
            if (
              !cancelled
            ) {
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

      return output.split(
        /\s+/
      ).length;
    }, [output]);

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

        if (
          timeoutRef.current
        ) {
          clearTimeout(
            timeoutRef.current
          );
        }

        timeoutRef.current =
          setTimeout(
            () => {
              setCopied(
                false
              );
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
      if (
        timeoutRef.current
      ) {
        clearTimeout(
          timeoutRef.current
        );
      }
    };
  }, []);

  /* =========================================================
     RENDER
  ========================================================= */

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
            setInput={
              setInput
            }
            classCount={
              classCount
            }
          />

          <OutputEditor
            output={output}
            copied={copied}
            handleCopy={handleCopy}

            sortEnabled={sortEnabled}
            setSortEnabled={setSortEnabled}

            removeDuplicates={removeDuplicates}
            setRemoveDuplicates={setRemoveDuplicates}

            isSorting={isSorting}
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