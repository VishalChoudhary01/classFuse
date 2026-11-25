"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useIconHover } from "@animateicons/react";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  FileCodeIcon,
} from "@animateicons/react/lucide";

import SectionTitle from "../../presentation/SectionTitle";

const JSX_SAMPLE = [
  'import { motion } from "motion/react";',
  "",
  "export function FeatureCard({ active, onSelect, title }) {",
  "  return (",
  "    <motion.button",
  '      type="button"',
  "      aria-pressed={active}",
  "      initial={{ opacity: 0, y: 8 }}",
  "      whileHover={{ y: -2 }}",
  "      onClick={onSelect}",
  '      className="',
  "        group relative flex flex-col gap-4 gap-4",
  "        items-start rounded-xl rounded-xl",
  "        border border-zinc-200 bg-white px-5 py-4",
  "        dark:border-zinc-800 dark:bg-zinc-950",
  '      "',
  "    >",
  "      <span",
  '        className={active ? "text-lime-600" : "text-zinc-950"}',
  '      >',
  "        {title}",
  "      </span>",
  "    </motion.button>",
  "  );",
  "}",
].join("\n");

const TSX_SAMPLE = [
  'import { motion } from "motion/react";',
  "",
  "type FeatureCardProps = {",
  "  active: boolean;",
  "  onSelect: () => void;",
  "  title: string;",
  "};",
  "",
  "export function FeatureCard({",
  "  active,",
  "  onSelect,",
  "  title,",
  "}: FeatureCardProps) {",
  "  return (",
  "    <motion.button",
  '      type="button"',
  "      aria-pressed={active}",
  "      initial={{ opacity: 0, y: 8 }}",
  "      whileHover={{ y: -2 }}",
  "      onClick={onSelect}",
  '      className="',
  "        group relative flex flex-col gap-4 gap-4",
  "        items-start rounded-xl rounded-xl",
  "        border border-zinc-200 bg-white px-5 py-4",
  "        dark:border-zinc-800 dark:bg-zinc-950",
  '      "',
  "    >",
  "      <span",
  '        className={active ? "text-lime-600" : "text-zinc-950"}',
  "      >",
  "        {title}",
  "      </span>",
  "    </motion.button>",
  "  );",
  "}",
].join("\n");

const EASE = [0.22, 1, 0.36, 1];

function CodePaneHeader({ label, fileName, trailing }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-3 border-b border-editor-border px-3 dark:border-dark-editor-border sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <FileCodeIcon
          size={16}
          duration={0.8}
          aria-hidden="true"
          className="shrink-0 text-brand-text-green dark:text-brand-lime"
        />
        <div className="min-w-0">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.11em] text-editor-text-muted dark:text-dark-editor-text-muted">
            {label}
          </p>
          <p className="truncate font-mono text-[10px] text-editor-text dark:text-dark-editor-text">
            {fileName}
          </p>
        </div>
      </div>
      {trailing}
    </div>
  );
}

function OptionToggle({
  checked,
  onChange,
  children,
  disabled = false,
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={children}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={
        "group inline-flex min-h-9 items-center gap-2.5 rounded-[8px] text-left text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70 " +
        (disabled
          ? "cursor-not-allowed opacity-40"
          : "text-foreground-muted hover:text-foreground dark:text-dark-foreground-muted dark:hover:text-dark-foreground")
      }
    >
      <span
        className={
          "relative inline-flex h-[19px] w-[34px] shrink-0 items-center rounded-full border p-[2px] transition-colors duration-200 " +
          (checked
            ? "border-brand-green bg-brand-green dark:border-brand-lime dark:bg-brand-lime"
            : "border-border bg-surface-subtle dark:border-dark-border dark:bg-dark-surface-subtle")
        }
      >
        <motion.span
          aria-hidden="true"
          animate={{ x: checked ? 15 : 0 }}
          transition={{ type: "spring", stiffness: 520, damping: 34 }}
          className={
            "size-[13px] rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.18)] " +
            (checked ? "dark:bg-dark-background" : "bg-foreground-subtle dark:bg-dark-foreground-subtle")
          }
        />
      </span>
      <span className="whitespace-nowrap">{children}</span>
    </button>
  );
}

function FeatureStatus({ active, children }) {
  const icon = useIconHover();

  return (
    <span
      className={
        "inline-flex min-h-7 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] transition-colors " +
        (active
          ? "border-brand-green/25 bg-brand-green/[0.07] text-foreground dark:border-brand-lime/25 dark:bg-brand-lime/[0.07] dark:text-dark-foreground"
          : "border-border/70 bg-surface-subtle/70 text-foreground-subtle dark:border-dark-border/70 dark:bg-dark-surface-subtle/70 dark:text-dark-foreground-subtle")
      }
    >
      <CheckIcon
        ref={icon.ref}
        size={12}
        duration={0.65}
        aria-hidden="true"
        className={active ? "text-brand-text-green dark:text-brand-lime" : "opacity-45"}
      />
      {children}
    </span>
  );
}

export default function ComponentDemo() {
  const [parser, setParser] = useState("jsx");
  const [source, setSource] = useState(JSX_SAMPLE);
  const [isCustomSource, setIsCustomSource] = useState(false);
  const [sortEnabled, setSortEnabled] = useState(false);
  const [removeDuplicates, setRemoveDuplicates] = useState(false);
  const [result, setResult] = useState(null);
  const [formatStatus, setFormatStatus] = useState("idle");
  const [formatError, setFormatError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const requestRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const formatIcon = useIconHover();
  const copyIcon = useIconHover();

  useEffect(() => {
    return () => requestRef.current?.abort();
  }, []);

  const invalidateResult = () => {
    requestRef.current?.abort();
    requestRef.current = null;
    setResult(null);
    setFormatError("");
    setCopyStatus("");
    setFormatStatus("idle");
  };

  const handleParserChange = (nextParser) => {
    if (nextParser === parser) return;

    invalidateResult();
    setParser(nextParser);

    // Keep the quick-start experience useful without ever replacing source
    // a visitor has edited or pasted into the demo.
    if (!isCustomSource) {
      setSource(nextParser === "tsx" ? TSX_SAMPLE : JSX_SAMPLE);
    }
  };

  const handleSourceChange = (event) => {
    invalidateResult();
    setIsCustomSource(true);
    setSource(event.target.value);
  };

  const handleFormat = async () => {
    if (!source.trim() || formatStatus === "formatting") return;

    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;

    setFormatStatus("formatting");
    setFormatError("");
    setResult(null);
    setCopyStatus("");

    try {
      const response = await fetch("/api/format-component", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          code: source,
          parser,
          sortEnabled,
          removeDuplicates: sortEnabled && removeDuplicates,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const location = Number.isInteger(payload?.line)
          ? " (line " +
            payload.line +
            (Number.isInteger(payload.column) ? ", column " + payload.column : "") +
            ")"
          : "";

        throw new Error(
          (payload?.error || "The component could not be formatted.") + location,
        );
      }

      if (controller.signal.aborted) return;

      if (typeof payload?.output !== "string" || !payload.output.trim()) {
        throw new Error(
          "The formatter returned an empty result. Check the source and selected parser, then try again.",
        );
      }

      setResult({
        output: payload.output,
        classCount: Number.isInteger(payload?.classCount)
          ? payload.classCount
          : 0,
        removedCount: Number.isInteger(payload?.removedCount)
          ? payload.removedCount
          : 0,
      });
      setFormatStatus("complete");
    } catch (error) {
      if (error?.name === "AbortError") return;
      setFormatError(
        error instanceof Error
          ? error.message
          : "Something went wrong while formatting this component.",
      );
      setFormatStatus("error");
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
      }
    }
  };

  const handleCopy = async () => {
    if (!result?.output) return;

    try {
      await navigator.clipboard.writeText(result.output);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Clipboard unavailable");
    }
  };

  const sourceFileName = parser === "tsx" ? "FeatureCard.tsx" : "FeatureCard.jsx";
  const sourceLineCount = source.split("\n").length;

  return (
    <section
      id="component-demo"
      aria-labelledby="component-demo-heading"
      className="landing-section relative isolate overflow-hidden border-y border-border bg-background dark:border-dark-border dark:bg-dark-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-[8%] size-[430px] rounded-full bg-brand-lime/[0.035] blur-[150px] dark:bg-brand-lime/[0.025]"
      />

      <div className="landing-container relative">
        <div className="mb-9 grid grid-cols-1 gap-6 lg:mb-11 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-16">
          <div className="max-w-[650px]">
            <SectionTitle titleNum="02" title="The transformation" />
            <motion.h2
              id="component-demo-heading"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.58,
                ease: EASE,
              }}
              className="landing-heading mt-6 text-foreground dark:text-dark-foreground"
            >
              One component.
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">
                A cleaner read.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.56,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: EASE,
            }}
            className="landing-copy max-w-[500px] pb-1 text-foreground-muted dark:text-dark-foreground-muted"
          >
            This is the actual component formatter, not a pre-baked animation.
            Run the example to format the full source, normalize supported
            Tailwind values, and keep props, event handlers, dynamic expressions
            and Motion settings in place.
          </motion.p>
        </div>

        <div className="mb-4 flex flex-col gap-4 border-y border-border py-3 dark:border-dark-border xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-foreground-subtle dark:text-dark-foreground-subtle">
              Parser
            </span>
            <div
              role="group"
              aria-label="Component source parser"
              className="inline-flex items-center rounded-[7px] border border-border bg-surface-subtle p-0.5 dark:border-dark-border dark:bg-dark-surface-subtle"
            >
              {["jsx", "tsx"].map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={parser === option}
                  aria-controls="component-source-editor"
                  aria-label={`Use ${option.toUpperCase()} parser`}
                  onClick={() => handleParserChange(option)}
                  className={
                    "min-w-14 rounded-[7px] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70 " +
                    (parser === option
                      ? "bg-foreground text-background dark:bg-dark-foreground dark:text-dark-background"
                      : "text-foreground-muted hover:text-foreground dark:text-dark-foreground-muted dark:hover:text-dark-foreground")
                  }
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[9px] text-foreground-subtle dark:text-dark-foreground-subtle">
                {sourceFileName}
              </p>
              <p className="mt-1 text-[10px] leading-4 text-foreground-subtle dark:text-dark-foreground-subtle">
                {isCustomSource
                  ? "Your edited source stays intact when you switch parsers."
                  : "Starter source follows the selected parser."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <OptionToggle
              checked={sortEnabled}
              onChange={(checked) => {
                invalidateResult();
                setSortEnabled(checked);
              }}
            >
              Tailwind order
            </OptionToggle>

            <OptionToggle
              checked={removeDuplicates}
              disabled={!sortEnabled}
              onChange={(checked) => {
                invalidateResult();
                setRemoveDuplicates(checked);
              }}
            >
              Remove duplicates
            </OptionToggle>

            <motion.button
              type="button"
              {...formatIcon.triggerProps}
              onClick={handleFormat}
              disabled={!source.trim() || formatStatus === "formatting"}
              aria-busy={formatStatus === "formatting"}
              whileHover={
                shouldReduceMotion || formatStatus === "formatting"
                  ? undefined
                  : { y: -1 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="landing-cta w-full border border-transparent bg-foreground text-background transition-colors hover:bg-foreground/90 disabled:cursor-wait disabled:opacity-55 sm:w-[190px] sm:min-w-[190px] dark:bg-dark-foreground dark:text-dark-background dark:hover:bg-dark-foreground/90"
            >
              <span>
                {formatStatus === "formatting" ? "Formatting…" : "Format component"}
              </span>
              <ArrowRightIcon
                ref={formatIcon.ref}
                size={15}
                duration={0.8}
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <FeatureStatus active>Whitespace normalized</FeatureStatus>
          <FeatureStatus active={sortEnabled}>
            Tailwind order {sortEnabled ? "enabled" : "optional"}
          </FeatureStatus>
          <FeatureStatus active={removeDuplicates}>
            Conflict cleanup {removeDuplicates ? "enabled" : "optional"}
          </FeatureStatus>
        </div>

        <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_34px_minmax(0,1fr)] xl:items-stretch">
          <div className="min-w-0 overflow-hidden rounded-[10px] border border-editor-border bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor">
            <CodePaneHeader
              label="01 / Original component"
              fileName={sourceFileName}
              trailing={
                <span className="shrink-0 font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                  {sourceLineCount} lines
                </span>
              }
            />
            <textarea
              id="component-source-editor"
              aria-label="Editable original component source"
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              value={source}
              onChange={handleSourceChange}
              className="classfuse-scrollbar block min-h-[300px] w-full resize-y bg-transparent px-3 py-3.5 font-mono text-[10px] leading-[1.8] text-editor-text outline-none selection:bg-brand-lime/20 placeholder:text-editor-text-muted focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-brand-green dark:text-dark-editor-text sm:min-h-[420px] sm:px-4 sm:py-4 sm:text-[11px]"
            />
          </div>

          <div aria-hidden="true" className="hidden items-center justify-center xl:flex">
            <div className="h-px w-full bg-linear-to-r from-transparent via-brand-lime/55 to-transparent" />
          </div>

          <div className="min-w-0 overflow-hidden rounded-[10px] border border-editor-border bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor">
            <CodePaneHeader
              label="02 / Formatted component"
              fileName={sourceFileName.replace(".", ".formatted.")}
              trailing={
                <div className="flex items-center gap-2">
                  <span
                    className={
                      "size-1.5 rounded-full " +
                      (formatStatus === "complete"
                        ? "bg-brand-green"
                        : formatStatus === "error"
                          ? "bg-editor-code-danger dark:bg-dark-editor-code-danger"
                          : "bg-editor-text-muted/40 dark:bg-dark-editor-text-muted/40")
                    }
                  />
                  <span className="font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                    {formatStatus === "complete"
                      ? "Ready"
                      : formatStatus === "formatting"
                        ? "Working"
                        : formatStatus === "error"
                          ? "Needs attention"
                          : "Awaiting format"}
                  </span>
                </div>
              }
            />

            <div
              className="classfuse-scrollbar min-h-[340px] max-h-[560px] overflow-auto px-3 py-3.5 sm:min-h-[450px] sm:px-4 sm:py-4"
              aria-live="polite"
              aria-busy={formatStatus === "formatting"}
            >
              {result?.output ? (
                <pre className="whitespace-pre font-mono text-[10px] leading-[1.85] text-editor-text dark:text-dark-editor-text sm:text-[11px]">
                  <code>{result.output}</code>
                </pre>
              ) : (
                <div className="flex min-h-[350px] flex-col items-start justify-center">
                  {formatStatus === "formatting" ? (
                    <>
                      <span className="mb-3 h-px w-14 animate-pulse bg-brand-green" />
                      <p className="text-[12px] font-medium text-editor-text dark:text-dark-editor-text">
                        Formatting the component
                      </p>
                      <p className="mt-1 max-w-[290px] text-[10px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                        Sending this source through the JSX/TSX formatter.
                      </p>
                    </>
                  ) : (
                    <>
                      <span className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-editor-text-muted dark:text-dark-editor-text-muted">
                        Output preview
                      </span>
                      <p className="max-w-[310px] text-[12px] leading-6 text-editor-text-muted dark:text-dark-editor-text-muted">
                        Run the formatter to generate output from this exact
                        source and these selected options.
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="flex min-h-11 items-center justify-between gap-3 border-t border-editor-border px-3.5 dark:border-dark-editor-border sm:px-4">
              <div className="min-w-0">
                {formatError ? (
                  <p className="text-[10px] leading-5 text-editor-code-danger dark:text-dark-editor-code-danger">
                    {formatError}
                  </p>
                ) : result ? (
                  <p className="truncate font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                    {result.classCount} static class tokens
                  </p>
                ) : (
                  <p className="font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                    Output is not executed
                  </p>
                )}
              </div>

              <button
                type="button"
                {...copyIcon.triggerProps}
                onClick={handleCopy}
                disabled={!result?.output}
                aria-label="Copy formatted component"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] px-2 py-2 text-[10px] font-semibold text-editor-text-muted transition-colors hover:text-editor-success disabled:cursor-not-allowed disabled:opacity-35 dark:text-dark-editor-text-muted dark:hover:text-dark-editor-success"
              >
                <CopyIcon
                  ref={copyIcon.ref}
                  size={15}
                  duration={0.75}
                  aria-hidden="true"
                />
                {copyStatus || "Copy output"}
              </button>
            </div>
          </div>
        </div>

        {result && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: EASE }}
            className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-4 font-mono text-[9px] text-foreground-muted dark:border-dark-border dark:text-dark-foreground-muted"
          >
            <span>{result.classCount} static class tokens in output</span>
            {sortEnabled && <span>Tailwind order applied</span>}
            {sortEnabled && removeDuplicates && (
              <span>{result.removedCount} duplicates/conflicts removed</span>
            )}
            <span>Dynamic expression preserved</span>
          </motion.div>
        )}

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[640px] text-[10px] leading-5 text-foreground-subtle dark:text-dark-foreground-subtle">
            ClassFuse formats source code; it does not run your component. Review
            the output before using it in your project.
          </p>
          {formatStatus === "complete" && (
            <p className="font-mono text-[9px] font-medium text-editor-success dark:text-dark-editor-success">
              Source formatted successfully
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
