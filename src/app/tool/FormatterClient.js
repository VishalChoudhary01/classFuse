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


export default function Formatter() {
  const [input, setInput] =
    useState("");


  const [copied, setCopied] =
    useState(false);


  const [
    sortEnabled,
    setSortEnabled,
  ] = useState(false);


  const [
    removeDuplicates,
    setRemoveDuplicates,
  ] = useState(false);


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


    /*
     * Small debounce so the API isn't
     * called on every single keystroke.
     */

    const timer =
      setTimeout(
        async () => {
          setIsSorting(true);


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
            />
          </GeminiBorder>

        </div>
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