"use client";

import { AnimatePresence, motion } from "motion/react";
import { HistoryIcon, LayersIcon } from "@animateicons/react/lucide";
import AnimatedBreadcrumbs from "@/app/components/layout/AnimatedBreadcrumbs";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useOptimistic,
  useState,
  useTransition,
} from "react";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiEye,
  FiRefreshCw,
  FiRotateCcw,
  FiTrash2,
  FiX,
} from "react-icons/fi";

import { useFormatterDraft } from "@/app/Provider/FormatterDraftProvider";

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return "Saved recently";
  }
}

function ActionButton({
  children,
  onClick,
  disabled = false,
  tone = "neutral",
}) {
  const toneClass =
    tone === "danger"
      ? "border-[#E7D1CD] bg-[#FCF5F3] text-[#9D5B51] hover:border-[#D9B8B2] hover:bg-[#F9ECE9] dark:border-[#553B37] dark:bg-[#251917] dark:text-[#DCA39A] dark:hover:border-[#72504A] dark:hover:bg-[#2E1D1A] workspace-action-danger"
      : tone === "primary"
        ? "border-[#AFC48B] bg-[#F1F6E9] text-[#4D6534] hover:border-[#94AF68] hover:bg-[#EAF2DE] dark:border-[#526640] dark:bg-[#1C2819] dark:text-[#C0D69D] dark:hover:border-[#6B8652] dark:hover:bg-[#22311D] workspace-action-primary"
        : "border-editor-border bg-editor-surface-subtle text-editor-text-muted hover:border-editor-border-success hover:bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle dark:text-dark-editor-text-muted dark:hover:border-dark-editor-border-success dark:hover:bg-dark-editor-surface workspace-action-neutral";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`
                inline-flex
                h-8
                items-center
                justify-center
                gap-1.5
                rounded-md
                border
                px-2.5
                text-[10.5px]
                font-medium
                transition-colors
                duration-150
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-brand-green/30
                disabled:cursor-not-allowed
                disabled:opacity-50
                ${toneClass}
            `}
    >
      {children}
    </button>
  );
}

function DialogFrame({ children, onClose, labelledBy }) {
  return (
    <AnimatePresence>
      <motion.div
        key="history-dialog-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        data-lenis-prevent
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
        className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-[#11170F]/45 p-3 backdrop-blur-[4px] sm:p-6"
      >
        <motion.section
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          initial={{ opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.99 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="my-auto w-full max-w-[720px] overflow-hidden rounded-[16px] border border-editor-border bg-editor shadow-[0_20px_64px_rgba(8,15,7,0.16)] dark:border-[#293329] dark:bg-[#101510] dark:shadow-[0_24px_72px_rgba(0,0,0,0.42)]"
        >
          {children}
        </motion.section>
      </motion.div>
    </AnimatePresence>
  );
}

function DialogHeader({ title, id, onClose }) {
  return (
    <div className="flex items-center justify-between border-b border-editor-border bg-editor-surface px-4 py-3.5 text-editor-text dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text sm:px-5">
      <div>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#879181] dark:text-[#7A8777]">
          CLASSFUSE / HISTORY
        </p>
        <h2
          id={id}
          className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-editor-text dark:text-dark-editor-text"
        >
          {title}
        </h2>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close dialog"
        className="flex h-8 w-8 items-center justify-center rounded-md border border-editor-border bg-editor-surface text-editor-text-muted transition-colors hover:border-editor-border-success hover:bg-editor-surface-subtle dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted dark:hover:border-dark-editor-border-success dark:hover:bg-dark-editor-surface-subtle workspace-action-neutral"
      >
        <FiX aria-hidden="true" />
      </button>
    </div>
  );
}

export default function HistoryClient() {
  const router = useRouter();
  const {
    input,
    setInput,
    setParser,
    setComponentSortEnabled,
    setComponentRemoveDuplicates,
    setRestoreNotice,
  } = useFormatterDraft();

  const [items, setItems] = useState([]);
  const [quota, setQuota] = useState({
    used: 0,
    limit: 5,
    remaining: 5,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [previewItem, setPreviewItem] = useState(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [restoreTarget, setRestoreTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [optimisticItems, removeOptimisticItem] = useOptimistic(
    items,
    (currentItems, removedId) =>
      currentItems.filter((item) => item.id !== removedId),
  );

  const [isPending, startTransition] = useTransition();

  const loadHistory = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/history", {
        cache: "no-store",
      });

      if (response.status === 401) {
        router.replace("/?auth=login&callbackUrl=%2Fhistory");
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Your history could not be loaded.");
      }

      setItems(Array.isArray(result.items) ? result.items : []);

      if (result.quota) {
        setQuota(result.quota);
      }
    } catch (loadError) {
      setError(
        loadError?.message || "Your history could not be loaded. Try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const fetchHistoryItem = async (id) => {
    const response = await fetch(`/api/history/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "This history item could not be loaded.");
    }

    return result.item;
  };

  const handlePreview = async (id) => {
    setIsPreviewLoading(true);
    setFeedback("");

    try {
      const item = await fetchHistoryItem(id);
      setPreviewItem(item);
    } catch (previewError) {
      setFeedback(
        previewError?.message || "This history item could not be previewed.",
      );
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const handleRestoreRequest = async (id) => {
    setFeedback("");

    try {
      const item = await fetchHistoryItem(id);

      if (input.trim()) {
        setRestoreTarget(item);
        return;
      }

      applyRestore(item);
    } catch (restoreError) {
      setFeedback(
        restoreError?.message || "This history item could not be restored.",
      );
    }
  };

  const applyRestore = (item) => {
    const isComponentRecord = item.options?.mode === "component";
    const sortEnabled = item.options?.sortEnabled === true;
    const removeDuplicates = sortEnabled && item.options?.removeDuplicates === true;
    const savedSource = item.originalInput || "";
    let restoredSource = savedSource;
    setRestoreNotice("");

    if (!isComponentRecord) {
      const trimmedSource = savedSource.trim();
      const containsMarkup = /<\s*\/?\s*[A-Za-z][\w:.-]*(?=[\s/>])/.test(trimmedSource);
      if (containsMarkup) {
        restoredSource = trimmedSource;
        setRestoreNotice("An older Tailwind save containing JSX markup was restored as component source. Its original history entry is unchanged.");
      } else {
        restoredSource = [
          "export function RestoredTailwindClasses() {",
          `  return <div className={${JSON.stringify(trimmedSource)}} />;`,
          "}",
        ].join("\n");
        setRestoreNotice("An older class-only save was wrapped in a JSX component so you can continue editing it. Its original history entry is unchanged.");
      }
    }

    setInput(restoredSource);
    setParser(item.options?.parser === "tsx" ? "tsx" : "jsx");
    setComponentSortEnabled(isComponentRecord && sortEnabled);
    setComponentRemoveDuplicates(isComponentRecord && removeDuplicates);
    setRestoreTarget(null);
    router.push("/tool");
  };

  const handleDelete = () => {
    if (!deleteTarget) {
      return;
    }

    const targetId = deleteTarget.id;
    setDeleteTarget(null);
    setFeedback("");

    startTransition(async () => {
      removeOptimisticItem(targetId);

      try {
        const response = await fetch(
          `/api/history/${encodeURIComponent(targetId)}`,
          { method: "DELETE" },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "This item could not be deleted.");
        }

        setItems((currentItems) =>
          currentItems.filter((item) => item.id !== targetId),
        );

        setQuota((currentQuota) => ({
          ...currentQuota,
          used: Math.max(0, currentQuota.used - 1),
          remaining: Math.min(currentQuota.limit, currentQuota.remaining + 1),
        }));

        setFeedback("History item deleted.");
      } catch (deleteError) {
        setFeedback(
          deleteError?.message ||
            "Delete failed. Your saved item is still available.",
        );
      }
    });
  };

  return (
    <main className="workspace-page min-h-[calc(100vh-64px)] bg-background px-3 pb-12 pt-8 transition-colors duration-300 dark:bg-dark-background sm:px-5 sm:pt-10">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <AnimatedBreadcrumbs
              className="mb-2"
              items={[
                { href: "/tool", label: "Workspace", Icon: LayersIcon },
                { label: "History", Icon: HistoryIcon, active: true },
              ]}
            />

            <h1 className="text-[25px] font-semibold leading-tight tracking-[-0.045em] text-foreground dark:text-dark-foreground sm:text-[30px]">
              Formatting history
            </h1>

            <p className="mt-2 max-w-[470px] text-[12px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
              Keep the original source, formatted result, and settings together.
              Saved items stay private to your account.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="rounded-lg border border-editor-border bg-editor-surface px-3 py-2 dark:border-dark-editor-border dark:bg-dark-editor-surface">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-editor-text-muted dark:text-dark-editor-text-muted">
                SAVED
              </p>
              <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-editor-text dark:text-dark-editor-text">
                {quota.used}
                <span className="px-1 text-editor-text-muted dark:text-dark-editor-text-muted">
                  /
                </span>
                {quota.limit}
              </p>
            </div>

            <Link
              href="/tool"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#B7CB90] bg-[#F3F8EA] px-3 text-[11px] font-semibold text-[#465F2D] transition-colors hover:border-[#9DBB68] hover:bg-[#EAF3DB] dark:border-[#40533A] dark:bg-[#172117] dark:text-[#C5DCA9] dark:hover:border-[#5A744E] dark:hover:bg-[#1D2A1C] workspace-action-primary"
            >
              <FiArrowLeft aria-hidden="true" />
              Formatter
            </Link>
          </div>
        </div>

        {feedback && (
          <output
            aria-live="polite"
            className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-editor-border bg-editor-surface px-3.5 py-2.5 text-[11px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted"
          >
            <span>{feedback}</span>
            {feedback.toLowerCase().includes("delete") &&
              quota.remaining > 0 && (
                <FiCheck
                  aria-hidden="true"
                  className="shrink-0 text-editor-success dark:text-dark-editor-success"
                />
              )}
          </output>
        )}

        {isLoading
          ? <div className="grid gap-3 md:grid-cols-2">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-[210px] animate-pulse rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor"
                />
              ))}
            </div>
          : error
            ? <section className="rounded-xl border border-editor-border bg-editor p-8 text-center dark:border-dark-editor-border dark:bg-dark-editor">
                <p className="text-[13px] font-semibold text-editor-text dark:text-dark-editor-text">
                  History is unavailable
                </p>
                <p className="mx-auto mt-2 max-w-sm text-[11px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                  {error}
                </p>
                <button
                  type="button"
                  onClick={loadHistory}
                  className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg border border-editor-border bg-editor-surface px-3 text-[11px] font-medium text-editor-text transition-colors hover:border-editor-border-success dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text workspace-action-neutral"
                >
                  <FiRefreshCw aria-hidden="true" />
                  Try again
                </button>
              </section>
            : optimisticItems.length === 0
              ? <section className="rounded-xl border border-dashed border-editor-border bg-editor/70 px-5 py-14 text-center dark:border-dark-editor-border dark:bg-dark-editor/60">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                    <FiClock aria-hidden="true" className="text-[18px]" />
                  </div>

                  <h2 className="mt-4 text-[15px] font-semibold tracking-[-0.02em] text-editor-text dark:text-dark-editor-text">
                    No saved formatting yet
                  </h2>

                  <p className="mx-auto mt-2 max-w-sm text-[11px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                    Save a result from the formatter to keep its original
                    source, output, and options here.
                  </p>

                  <Link
                    href="/tool"
                    className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg border border-[#AFC48B] bg-[#F1F6E9] px-3 text-[11px] font-semibold text-[#4D6534] transition-colors hover:border-[#94AF68] hover:bg-[#EAF2DE] dark:border-[#526640] dark:bg-[#1C2819] dark:text-[#C0D69D] workspace-action-primary"
                  >
                    Open formatter
                    <FiArrowUpRight aria-hidden="true" />
                  </Link>
                </section>
              : <div className="grid gap-3 md:grid-cols-2">
                  <AnimatePresence initial={false}>
                    {optimisticItems.map((item) => (
                      <motion.article
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6, scale: 0.985 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="group overflow-hidden rounded-xl border border-editor-border bg-editor transition-colors duration-200 hover:border-[#C7D4BB] dark:border-dark-editor-border dark:bg-dark-editor dark:hover:border-[#4A5C43]"
                      >
                        <div className="flex items-start justify-between gap-3 border-b border-editor-border bg-editor-surface px-4 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                          <div className="min-w-0">
                            <h2 className="truncate text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
                              {item.title || "Saved format"}
                            </h2>
                            <p className="mt-1 flex items-center gap-1.5 font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                              <FiClock aria-hidden="true" />
                              {formatDate(item.createdAt)}
                            </p>
                          </div>

                          <span className="shrink-0 rounded-md border border-editor-border bg-editor px-2 py-1 font-mono text-[9px] tabular-nums text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted">
                            SLOT {item.slot + 1}/5
                          </span>
                        </div>

                        <div className="px-4 py-3.5">
                          <pre className="classfuse-scrollbar max-h-[78px] overflow-auto whitespace-pre-wrap break-words rounded-lg border border-editor-border bg-editor-surface-subtle px-3 py-2.5 font-mono text-[10px] leading-[1.65] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle dark:text-dark-editor-text-muted">
                            {item.preview || "Source preview unavailable"}
                          </pre>

                          <div className="mt-3 flex flex-wrap items-center gap-1.5">
                            <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                              {item.inputClassCount} input
                            </span>
                            <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                              {item.outputClassCount} output
                            </span>
                            {item.removedCount > 0 && (
                              <span className="rounded-md border border-editor-border-success/40 bg-editor-surface-success px-2 py-1 font-mono text-[9px] text-editor-success dark:border-dark-editor-border-success/40 dark:bg-dark-editor-surface-success dark:text-dark-editor-success">
                                {item.removedCount} removed
                              </span>
                            )}
                            <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] uppercase tracking-[0.06em] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                              {item.options?.mode === "component"
                                ? `Component · ${item.options?.parser === "tsx" ? "TSX" : "JSX"}`
                                : "Tailwind"}
                            </span>
                            {item.options?.sortEnabled && (
                              <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                                Sorted
                              </span>
                            )}
                            {item.options?.removeDuplicates && (
                              <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                                Deduplicated
                              </span>
                            )}
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-editor-border pt-3 dark:border-dark-editor-border">
                            <ActionButton
                              onClick={() => handlePreview(item.id)}
                              disabled={isPreviewLoading}
                            >
                              <FiEye aria-hidden="true" />
                              Preview
                            </ActionButton>

                            <ActionButton
                              tone="primary"
                              onClick={() => handleRestoreRequest(item.id)}
                            >
                              <FiRotateCcw aria-hidden="true" />
                              Restore
                            </ActionButton>

                            <button
                              type="button"
                              disabled={isPending}
                              onClick={() => setDeleteTarget(item)}
                              className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-[10.5px] font-medium text-[#946058] transition-colors hover:bg-[#F8EEEB] hover:text-[#A14E43] disabled:opacity-50 dark:text-[#C58B82] dark:hover:bg-[#2A1D1A] dark:hover:text-[#E2A49B] workspace-action-danger"
                            >
                              <FiTrash2 aria-hidden="true" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>}

        <p className="mt-4 text-right font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
          {quota.remaining} {quota.remaining === 1 ? "save" : "saves"} remaining
        </p>
      </div>

      {previewItem && (
        <DialogFrame
          onClose={() => setPreviewItem(null)}
          labelledBy="history-preview-title"
        >
          <DialogHeader
            id="history-preview-title"
            title={previewItem.title || "Saved format"}
            onClose={() => setPreviewItem(null)}
          />

          <div
            data-lenis-prevent
            className="max-h-[72vh] space-y-4 overflow-y-auto p-4 sm:p-5"
          >
            <div>
              <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#899284] dark:text-[#899686]">
                ORIGINAL SOURCE
              </p>
              <pre
                data-lenis-prevent
                className="classfuse-scrollbar max-h-[260px] overflow-auto whitespace-pre-wrap break-words rounded-lg border border-editor-border bg-editor-surface px-3.5 py-3 font-mono text-[10px] leading-[1.7] text-editor-text dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text"
              >
                {previewItem.originalInput}
              </pre>
            </div>

            <div>
              <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#899284] dark:text-[#899686]">
                FORMATTED OUTPUT
              </p>
              <pre
                data-lenis-prevent
                className="classfuse-scrollbar max-h-[220px] overflow-auto whitespace-pre-wrap break-words rounded-lg border border-editor-border bg-editor-surface px-3.5 py-3 font-mono text-[10px] leading-[1.7] text-editor-text dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text"
              >
                {previewItem.formattedOutput}
              </pre>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                {previewItem.options?.mode === "component"
                  ? `Component · ${previewItem.options?.parser === "tsx" ? "TSX" : "JSX"}`
                  : "Tailwind formatter"}
              </span>
              <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                {previewItem.options?.sortEnabled
                  ? "Tailwind sort on"
                  : "Original order"}
              </span>
              {previewItem.options?.removeDuplicates && (
                <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                  Remove duplicates on
                </span>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-editor-border px-4 py-3 dark:border-dark-editor-border">
            <ActionButton onClick={() => setPreviewItem(null)}>
              Close
            </ActionButton>
            <ActionButton
              tone="primary"
              onClick={() => {
                setPreviewItem(null);
                handleRestoreRequest(previewItem.id);
              }}
            >
              <FiRotateCcw aria-hidden="true" />
              Restore this source
            </ActionButton>
          </div>
        </DialogFrame>
      )}

      {restoreTarget && (
        <DialogFrame
          onClose={() => setRestoreTarget(null)}
          labelledBy="history-restore-title"
        >
          <DialogHeader
            id="history-restore-title"
            title="Replace current formatter source?"
            onClose={() => setRestoreTarget(null)}
          />

          <div className="p-4 sm:p-5">
            <p className="text-[12px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
              Your current formatter contains unsaved source. Restoring{" "}
              <strong className="font-semibold text-editor-text dark:text-dark-editor-text">
                {restoreTarget.title}
              </strong>{" "}
              will replace it with the saved original source and its formatting
              options.
            </p>
          </div>

          <div className="flex justify-end gap-2 border-t border-editor-border px-4 py-3 dark:border-dark-editor-border">
            <ActionButton onClick={() => setRestoreTarget(null)}>
              Keep current source
            </ActionButton>
            <ActionButton
              tone="primary"
              onClick={() => applyRestore(restoreTarget)}
            >
              <FiRotateCcw aria-hidden="true" />
              Replace and open
            </ActionButton>
          </div>
        </DialogFrame>
      )}

      {deleteTarget && (
        <DialogFrame
          onClose={() => setDeleteTarget(null)}
          labelledBy="history-delete-title"
        >
          <DialogHeader
            id="history-delete-title"
            title="Delete saved formatting?"
            onClose={() => setDeleteTarget(null)}
          />

          <div className="p-4 sm:p-5">
            <p className="text-[12px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
              <strong className="font-semibold text-editor-text dark:text-dark-editor-text">
                {deleteTarget.title}
              </strong>{" "}
              will be permanently removed from your history. This also frees one
              of your five save slots.
            </p>
          </div>

          <div className="flex justify-end gap-2 border-t border-editor-border px-4 py-3 dark:border-dark-editor-border">
            <ActionButton onClick={() => setDeleteTarget(null)}>
              Cancel
            </ActionButton>
            <ActionButton
              tone="danger"
              onClick={handleDelete}
              disabled={isPending}
            >
              <FiTrash2 aria-hidden="true" />
              Delete history
            </ActionButton>
          </div>
        </DialogFrame>
      )}
    </main>
  );
}
