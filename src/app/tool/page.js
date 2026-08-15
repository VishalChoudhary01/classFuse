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
    isSorting,
    setIsSorting,
  ] = useState(false);

  const timeoutRef =
    useRef(null);


  const normalizedOutput =
    useMemo(() => {
      return normalizeClasses(
        input
      );
    }, [input]);

  const output =
    sortEnabled
      ? sortedOutput
      : normalizedOutput;

  useEffect(() => {
    if (!sortEnabled) {
      setSortedOutput(
        normalizedOutput
      );

      setIsSorting(false);

      return;
    }

    if (!normalizedOutput) {
      setSortedOutput("");

      setIsSorting(false);

      return;
    }

    let cancelled = false;

    const timer =
      setTimeout(
        async () => {
          setIsSorting(true);

          try {
            const formatted =
              await sortTailwindClasses(
                normalizedOutput,
                {
                  removeDuplicates,
                }
              );

            if (!cancelled) {
              setSortedOutput(
                formatted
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
      clearTimeout(timer);
    };
  }, [
    normalizedOutput,
    sortEnabled,
    removeDuplicates,
  ]);

  const classCount =
    useMemo(() => {
      if (!output) {
        return 0;
      }

      return output.split(/\s+/).length;
    }, [output]);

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

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(
          timeoutRef.current
        );
      }
    };
  }, []);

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
            classCount={classCount}
          />

          <GeminiBorder
            active={hasInput}
            continuous={false}
          >
            <OutputEditor
              output={output}
              copied={copied}
              handleCopy={handleCopy}
              sortEnabled={sortEnabled}
              setSortEnabled={
                setSortEnabled
              }
              removeDuplicates={
                removeDuplicates
              }
              setRemoveDuplicates={
                setRemoveDuplicates
              }
              isSorting={isSorting}
            />
          </GeminiBorder>
        </div>
      </div>

      <CopyToast
        copied={copied}
        classCount={classCount}
      />
    </>
  );
}