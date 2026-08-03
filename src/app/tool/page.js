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

export default function ClassFuse() {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const timeoutRef = useRef(null);

  /* =========================================================
     CONVERT
  ========================================================= */

  const output = useMemo(() => {
    return input.trim().replace(/\s+/g, " ");
  }, [input]);

  /* =========================================================
     CLASS COUNT
  ========================================================= */

  const classCount = useMemo(() => {
    if (!output) return 0;

    return output.split(/\s+/).length;
  }, [output]);

  /* =========================================================
     COPY
  ========================================================= */

  const handleCopy = async () => {
    if (!output) return;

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

  return (
    <>
      {/* =================================================
                PAGE
            ================================================= */}

      <main
        className="
                    min-h-[calc(100svh-64px)]

                    bg-background
                    dark:bg-dark-background

                    text-foreground
                    dark:text-dark-foreground

                    transition-colors
                    duration-300
                "
      >
        {/* =============================================
                    EDITOR WORKSPACE
                ============================================= */}

        <div
          className="
                        mx-auto

                        grid
                        min-h-[calc(100svh-64px)]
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

          <OutputEditor
            output={output}
            copied={copied}
            handleCopy={handleCopy}
          />
        </div>
      </main>

      <CopyToast
        copied={copied}
        classCount={classCount}
      />
    </>
  );
}