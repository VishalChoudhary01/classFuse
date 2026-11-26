"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  EyeIcon,
  HistoryIcon,
  LayersIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  Trash2Icon,
  XIcon,
} from "@animateicons/react/lucide";
import AnimatedBreadcrumbs from "@/app/components/layout/AnimatedBreadcrumbs";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react";
import { FiCheck, FiClock } from "react-icons/fi";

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

function AnimatedButtonIcon({ Icon, active }) {
  const iconRef = useRef(null);

  useEffect(() => {
    const icon = iconRef.current;
    if (!icon) return;

    if (active) icon.startAnimation();
    else icon.stopAnimation();
  }, [active]);

  return (
    <Icon
      ref={iconRef}
      size={14}
      duration={0.72}
      aria-hidden="true"
      className="shrink-0"
    />
  );
}

function ActionButton({
  children,
  icon: Icon,
  onClick,
  disabled = false,
  busy = false,
  tone = "neutral",
  iconOnly = false,
  className = "",
  ariaLabel,
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const toneClass =
    tone === "danger"
      ? "workspace-action-danger"
      : tone === "primary"
        ? "workspace-action-primary"
        : "workspace-action-neutral";

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={"group inline-flex h-8 w-fit shrink-0 items-center justify-center gap-1.5 rounded-md border px-2.5 text-[10.5px] font-medium transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 focus-visible:ring-offset-2 focus-visible:ring-offset-editor disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none dark:focus-visible:ring-offset-dark-editor " + toneClass + " " + (iconOnly ? "h-8 w-8 px-0 " : "") + className}
    >
      {Icon && <AnimatedButtonIcon Icon={Icon} active={hovered || focused || busy} />}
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

      <ActionButton
        icon={XIcon}
        iconOnly
        ariaLabel="Close dialog"
        onClick={onClose}
      />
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
  const [previewingId, setPreviewingId] = useState("");
  const [restoringId, setRestoringId] = useState("");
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
    setPreviewingId(id);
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
      setPreviewingId("");
    }
  };

  const handleRestoreRequest = async (id) => {
    if (restoringId) return;

    setFeedback("");
    setRestoringId(id);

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
    } finally {
      setRestoringId("");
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

  const savedCount = optimisticItems.length;
  const componentCount = optimisticItems.filter(
    (item) => item.options?.mode === "component",
  ).length;
  const removedUtilities = optimisticItems.reduce(
    (total, item) =>
      total + (Number.isFinite(item.removedCount) ? item.removedCount : 0),
    0,
  );
  const historyLimit =
    Number.isFinite(quota.limit) && quota.limit > 0 ? quota.limit : 5;
  const remainingSlots = Math.max(0, historyLimit - savedCount);
  const capacityPercent = Math.min(100, (savedCount / historyLimit) * 100);

  return (
    <MotionConfig reducedMotion="user">
      <main className="workspace-page min-h-[calc(100vh-64px)] bg-background px-3 pb-12 pt-8 transition-colors duration-300 dark:bg-dark-background sm:px-5 sm:pt-10">
        <div className="mx-auto w-full max-w-[1040px]">
          <motion.header
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0">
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
                <p className="mt-2 max-w-[540px] text-[12px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                  Your saved components and Tailwind formatting work, ready to
                  pick up whenever you need them.
                </p>
              </div>

              <Link
                href="/tool"
                className="workspace-action-primary inline-flex h-9 w-fit shrink-0 items-center gap-1.5 rounded-lg border px-3 text-[11px] font-semibold transition-all duration-150 hover:-translate-y-px hover:border-[#6f9256] hover:bg-[#c9ddbb] active:translate-y-0 active:scale-[0.98] dark:hover:border-[#6b8652] dark:hover:bg-[#22311d] motion-reduce:transform-none motion-reduce:transition-none"
              >
                <ArrowLeftIcon size={14} aria-hidden="true" />
                Back to formatter
              </Link>
            </div>
          </motion.header>

          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            aria-label="History overview"
            className="mb-6 rounded-xl border border-editor-border bg-editor p-3.5 dark:border-dark-editor-border dark:bg-dark-editor sm:p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
                  Your history
                </h2>
                <p className="mt-0.5 text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
                  A quick overview of your saved formatting work.
                </p>
              </div>
              <p className="font-mono text-[10px] tabular-nums text-editor-text-muted dark:text-dark-editor-text-muted">
                {isLoading ? "—" : savedCount} / {historyLimit} saved
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="min-w-0 rounded-lg border border-editor-border bg-editor-surface px-3 py-2.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                  Saved formats
                </p>
                <p className="mt-1 text-[19px] font-semibold leading-none tabular-nums text-editor-text dark:text-dark-editor-text">
                  {isLoading ? "—" : savedCount}
                  <span className="ml-1 text-[11px] font-medium text-editor-text-muted dark:text-dark-editor-text-muted">
                    / {historyLimit}
                  </span>
                </p>
              </div>
              <div className="min-w-0 rounded-lg border border-editor-border bg-editor-surface px-3 py-2.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                  Components
                </p>
                <p className="mt-1 text-[19px] font-semibold leading-none tabular-nums text-editor-text dark:text-dark-editor-text">
                  {isLoading ? "—" : componentCount}
                </p>
              </div>
              <div className="min-w-0 rounded-lg border border-editor-border bg-editor-surface px-3 py-2.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                  Utilities removed
                </p>
                <p className="mt-1 text-[19px] font-semibold leading-none tabular-nums text-editor-text dark:text-dark-editor-text">
                  {isLoading ? "—" : removedUtilities}
                </p>
              </div>
            </div>

            <div className="mt-3.5">
              <div
                className="h-1.5 overflow-hidden rounded-full bg-editor-surface-subtle dark:bg-dark-editor-surface-subtle"
                role="progressbar"
                aria-label="History storage used"
                aria-valuemin={0}
                aria-valuemax={historyLimit}
                aria-valuenow={isLoading ? 0 : savedCount}
              >
                <motion.div
                  initial={false}
                  animate={{ width: isLoading ? "0%" : capacityPercent + "%" }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="h-full rounded-full bg-[#83AB52] dark:bg-[#91C826]"
                />
              </div>
              <p className="mt-1.5 text-right text-[9.5px] text-editor-text-muted dark:text-dark-editor-text-muted">
                {isLoading
                  ? "Checking your saved items..."
                  : remainingSlots > 0
                    ? remainingSlots + (remainingSlots === 1 ? " save slot available" : " save slots available")
                    : "Storage is full"}
              </p>
            </div>
          </motion.section>

          <AnimatePresence mode="wait" initial={false}>
            {feedback && (
              <motion.output
                key={feedback}
                initial={{ opacity: 0, y: 5, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -4, height: 0 }}
                transition={{ duration: 0.18 }}
                aria-live="polite"
                className="mb-4 block overflow-hidden rounded-lg border border-editor-border bg-editor-surface px-3.5 py-2.5 text-[11px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted"
              >
                <span className="flex items-center justify-between gap-3">
                  {feedback}
                  {feedback.toLowerCase().includes("delete") &&
                    quota.remaining > 0 && (
                      <FiCheck
                        aria-hidden="true"
                        className="shrink-0 text-editor-success dark:text-dark-editor-success"
                      />
                    )}
                </span>
              </motion.output>
            )}
          </AnimatePresence>

          <section aria-labelledby="saved-work-heading">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="saved-work-heading"
                  className="text-[13px] font-semibold text-editor-text dark:text-dark-editor-text"
                >
                  Saved work
                </h2>
                <p className="mt-1 text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
                  Open a preview, restore your source, or remove an item.
                </p>
              </div>
              {!isLoading && !error && optimisticItems.length > 0 && (
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                  Newest first
                </span>
              )}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {isLoading ? (
                <motion.div
                  key="history-loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                  aria-label="Loading saved history"
                >
                  {[0, 1, 2].map((item) => (
                    <div
                      key={item}
                      className="h-[174px] animate-pulse rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor"
                    />
                  ))}
                </motion.div>
              ) : error ? (
                <motion.section
                  key="history-error"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl border border-editor-border bg-editor px-5 py-10 text-center dark:border-dark-editor-border dark:bg-dark-editor"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                    <HistoryIcon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-[13px] font-semibold text-editor-text dark:text-dark-editor-text">
                    History is unavailable
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-sm text-[11px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                    {error}
                  </p>
                  <ActionButton icon={RefreshCwIcon} onClick={loadHistory} className="mt-4">
                    Try again
                  </ActionButton>
                </motion.section>
              ) : optimisticItems.length === 0 ? (
                <motion.section
                  key="history-empty"
                  initial={{ opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-xl border border-dashed border-editor-border bg-editor px-5 py-12 text-center dark:border-dark-editor-border dark:bg-dark-editor"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                    <AnimatedButtonIcon Icon={HistoryIcon} active />
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold tracking-[-0.02em] text-editor-text dark:text-dark-editor-text">
                    Your history starts here
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-[11px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                    Save a formatting result to keep its original source,
                    formatted output, and options together in one place.
                  </p>
                  <Link
                    href="/tool"
                    className="workspace-action-primary mt-5 inline-flex h-9 w-fit items-center gap-2 rounded-lg border px-3 text-[11px] font-semibold transition-all duration-150 hover:-translate-y-px hover:border-[#6f9256] hover:bg-[#c9ddbb] active:translate-y-0 active:scale-[0.98] dark:hover:border-[#6b8652] dark:hover:bg-[#22311d] motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    Open formatter
                    <ArrowUpRightIcon size={14} aria-hidden="true" />
                  </Link>
                  <p className="mt-3 text-[9.5px] text-editor-text-muted dark:text-dark-editor-text-muted">
                    Your work is not added to history automatically.
                  </p>
                </motion.section>
              ) : (
                <motion.div
                  key="history-list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <AnimatePresence initial={false}>
                    {optimisticItems.map((item) => (
                      <motion.article
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 9 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6, scale: 0.99 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="group overflow-hidden rounded-xl border border-editor-border bg-editor transition-colors duration-200 hover:border-[#BFCDB5] dark:border-dark-editor-border dark:bg-dark-editor dark:hover:border-[#465640]"
                      >
                        <div className="flex min-w-0 flex-col gap-3.5 p-3.5 sm:flex-row sm:items-stretch sm:gap-4 sm:p-4">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
                              <div className="min-w-0">
                                <h3 className="truncate text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
                                  {item.title || "Saved format"}
                                </h3>
                                <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                                  <FiClock aria-hidden="true" />
                                  {formatDate(item.createdAt)}
                                </p>
                              </div>
                              <span className="shrink-0 rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] uppercase tracking-[0.06em] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                                {item.options?.mode === "component"
                                  ? "Component · " + (item.options?.parser === "tsx" ? "TSX" : "JSX")
                                  : "Tailwind"}
                              </span>
                            </div>

                            <pre className="classfuse-scrollbar mt-3 max-h-[76px] overflow-auto whitespace-pre-wrap break-words rounded-lg border border-editor-border bg-editor-surface-subtle px-3 py-2.5 font-mono text-[10px] leading-[1.65] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle dark:text-dark-editor-text-muted">
                              {item.preview || "Source preview unavailable"}
                            </pre>

                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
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
                          </div>

                          <div className="flex min-w-0 flex-wrap items-center gap-1.5 border-t border-editor-border pt-3 dark:border-dark-editor-border sm:w-[148px] sm:shrink-0 sm:flex-col sm:items-start sm:justify-center sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                            <ActionButton
                              icon={EyeIcon}
                              onClick={() => handlePreview(item.id)}
                              disabled={isPreviewLoading}
                              busy={previewingId === item.id}
                            >
                              {previewingId === item.id ? "Loading..." : "Preview"}
                            </ActionButton>
                            <ActionButton
                              icon={RotateCcwIcon}
                              tone="primary"
                              onClick={() => handleRestoreRequest(item.id)}
                              disabled={Boolean(restoringId)}
                              busy={restoringId === item.id}
                            >
                              {restoringId === item.id ? "Restoring..." : "Restore"}
                            </ActionButton>
                            <ActionButton
                              icon={Trash2Icon}
                              tone="danger"
                              onClick={() => setDeleteTarget(item)}
                              disabled={isPending}
                              className="ml-auto sm:ml-0"
                            >
                              Delete
                            </ActionButton>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
          <p className="mt-4 text-right font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
            {isLoading
              ? "Loading saved history"
              : remainingSlots + (remainingSlots === 1 ? " save remaining" : " saves remaining")}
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
              icon={RotateCcwIcon}
              tone="primary"
              onClick={() => {
                setPreviewItem(null);
                handleRestoreRequest(previewItem.id);
              }}
              disabled={Boolean(restoringId)}
              busy={restoringId === previewItem.id}
            >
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
              <RotateCcwIcon size={14} aria-hidden="true" />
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
              icon={Trash2Icon}
              tone="danger"
              onClick={handleDelete}
              disabled={isPending}
              busy={isPending}
            >
              Delete history
            </ActionButton>
          </div>
        </DialogFrame>
      )}
      </main>
    </MotionConfig>
  );
}
