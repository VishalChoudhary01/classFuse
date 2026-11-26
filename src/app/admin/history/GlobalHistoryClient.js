"use client";

import { motion } from "motion/react";
import { HistoryIcon, LayersIcon, ShieldCheckIcon } from "@animateicons/react/lucide";
import AnimatedBreadcrumbs from "@/app/components/layout/AnimatedBreadcrumbs";
import { useCallback, useEffect, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiFileText,
  FiRefreshCw,
  FiSearch,
  FiTrash2,
  FiX,
} from "react-icons/fi";

function formatDate(value) {
  if (!value) return "Not available";

  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return "Recently";
  }
}

function ActionButton({
  children,
  onClick,
  disabled = false,
  tone = "neutral",
}) {
  const styles =
    tone === "danger"
      ? "border-[#E5C7C2] bg-[#FBF0EE] text-[#9E5D54] hover:bg-[#F6E5E2] dark:border-[#573A35] dark:bg-[#271815] dark:text-[#DCA49B] workspace-action-danger"
      : "border-editor-border bg-editor-surface text-editor-text-muted hover:border-[#AFC48B] dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted workspace-action-neutral";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-8 w-fit shrink-0 items-center justify-center gap-1.5 rounded-md border px-2.5 text-[10px] font-medium transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 focus-visible:ring-offset-2 focus-visible:ring-offset-editor disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none dark:focus-visible:ring-offset-dark-editor ${styles}`}
    >
      {children}
    </button>
  );
}

export default function GlobalHistoryClient() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [selectedId, setSelectedId] = useState("");
  const [detail, setDetail] = useState(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingId, setPendingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadHistory = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        search: appliedSearch,
        page: String(page),
        limit: "20",
      });
      const response = await fetch(`/api/admin/history?${params}`, {
        cache: "no-store",
      });
      const result = await response.json();

      if (response.status === 401) {
        window.location.assign("/?auth=login&callbackUrl=%2Fadmin%2Fhistory");
        return;
      }

      if (!response.ok) {
        throw new Error(result.error || "Global history could not be loaded.");
      }

      setItems(Array.isArray(result.items) ? result.items : []);
      setPagination(
        result.pagination || { page: 1, limit: 20, total: 0, totalPages: 0 },
      );
    } catch (loadError) {
      setError(loadError?.message || "Global history could not be loaded.");
    } finally {
      setIsLoading(false);
    }
  }, [appliedSearch, page]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const loadDetail = async (historyId) => {
    setSelectedId(historyId);
    setDetail(null);
    setIsDetailLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/history/${encodeURIComponent(historyId)}`,
        { cache: "no-store" },
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "The history record could not be loaded.",
        );
      }

      setDetail(result.item);
    } catch (detailError) {
      setError(
        detailError?.message || "The history record could not be loaded.",
      );
    } finally {
      setIsDetailLoading(false);
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Permanently delete "${item.title}" submitted by ${item.owner?.name || "this user"}? This also frees the owner's saved-history slot and cannot be undone.`,
    );

    if (!confirmed) return;

    setPendingId(item.id);
    setError("");
    setNotice("");

    try {
      const response = await fetch(
        `/api/admin/history/${encodeURIComponent(item.id)}`,
        { method: "DELETE" },
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "The history record could not be deleted.",
        );
      }

      setNotice(result.message || "History record deleted.");
      if (selectedId === item.id) {
        setSelectedId("");
        setDetail(null);
      }

      if (items.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await loadHistory();
      }
    } catch (deleteError) {
      setError(
        deleteError?.message || "The history record could not be deleted.",
      );
    } finally {
      setPendingId("");
    }
  };

  return (
    <main className="workspace-page min-h-[calc(100vh-64px)] bg-background px-3 pb-16 pt-8 transition-colors duration-300 dark:bg-dark-background sm:px-5 sm:pt-10">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <AnimatedBreadcrumbs
              className="mb-2"
              items={[
                { href: "/tool", label: "Workspace", Icon: LayersIcon },
                { href: "/admin", label: "Admin", Icon: ShieldCheckIcon },
                { label: "History", Icon: HistoryIcon, active: true },
              ]}
            />
            <h1 className="text-[27px] font-semibold leading-tight tracking-[-0.045em] text-foreground dark:text-dark-foreground sm:text-[30px]">
              Global formatting history
            </h1>
            <p className="mt-2 max-w-[560px] text-[12px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
              Inspect saved formatter records across accounts. Open a record to
              view its source and output.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-lg border border-editor-border bg-editor-surface px-3 py-2 dark:border-dark-editor-border dark:bg-dark-editor-surface">
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                RECORDS
              </p>
              <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-editor-text dark:text-dark-editor-text">
                {pagination.total}
              </p>
            </div>
            <button
              type="button"
              onClick={loadHistory}
              disabled={isLoading}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-editor-border bg-editor-surface px-3 text-[10.5px] font-medium text-editor-text-muted hover:border-[#AFC48B] disabled:opacity-50 dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted workspace-action-neutral"
            >
              <FiRefreshCw
                aria-hidden="true"
                className={isLoading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <output
            aria-live="polite"
            className="mb-4 block rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3.5 py-2.5 text-[11px] text-[#A04D42] dark:border-[#57342F] dark:bg-[#261714] dark:text-[#E2A49B]"
          >
            {error}
          </output>
        )}
        {notice && (
          <output
            aria-live="polite"
            className="mb-4 block rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3.5 py-2.5 text-[11px] text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8] workspace-feedback-success"
          >
            {notice}
          </output>
        )}

        <section className="overflow-hidden rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setPage(1);
              setAppliedSearch(search.trim());
            }}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-editor-border bg-editor-surface px-3 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface sm:px-4"
          >
            <div>
              <h2 className="text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                All saved records
              </h2>
              <p className="mt-0.5 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                Search by title, user name, email, or ID.
              </p>
            </div>
            <div className="flex w-full gap-1.5 sm:w-auto">
              <label className="relative min-w-0 flex-1 sm:w-[300px]">
                <span className="sr-only">Search saved history</span>
                <FiSearch
                  aria-hidden="true"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[12px] text-editor-text-muted dark:text-dark-editor-text-muted"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  maxLength={100}
                  placeholder="Search records or user..."
                  className="h-8 w-full rounded-md border border-editor-border bg-editor pl-8 pr-2.5 text-[10px] text-editor-text outline-none placeholder:text-editor-text-muted/70 focus:border-[#9FB878] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted/70"
                />
              </label>
              <button
                type="submit"
                className="h-8 rounded-md border border-editor-border bg-editor px-3 text-[10px] font-medium text-editor-text-muted hover:border-[#AFC48B] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted workspace-action-neutral"
              >
                Search
              </button>
            </div>
          </form>

          <div data-lenis-prevent-horizontal className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="border-b border-editor-border bg-editor-surface-subtle dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle">
                <tr className="font-mono text-[8px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                  <th className="px-4 py-3 font-medium">Saved record</th>
                  <th className="px-3 py-3 font-medium">Owner</th>
                  <th className="px-3 py-3 font-medium">Formatter counts</th>
                  <th className="px-3 py-3 font-medium">Saved at</th>
                  <th className="px-3 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-editor-border dark:divide-dark-editor-border">
                {isLoading
                  ? [0, 1, 2, 3].map((index) => (
                      <tr key={index}>
                        <td colSpan={5} className="px-4 py-5">
                          <div className="h-8 animate-pulse rounded-md bg-editor-surface dark:bg-dark-editor-surface" />
                        </td>
                      </tr>
                    ))
                  : items.map((item) => (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-editor-surface-subtle/70 dark:hover:bg-dark-editor-surface-subtle/60"
                      >
                        <td className="max-w-[390px] px-4 py-3.5">
                          <p className="truncate text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                            {item.title}
                          </p>
                          <p className="mt-1 truncate font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                            {item.preview || "Source preview unavailable"}
                          </p>
                        </td>
                        <td className="px-3 py-3.5">
                          <p className="text-[10px] font-medium text-editor-text dark:text-dark-editor-text">
                            {item.owner?.name || "Unknown user"}
                          </p>
                          <p className="mt-1 max-w-[180px] truncate text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                            {item.owner?.email || item.owner?.id || "No owner"}
                          </p>
                        </td>
                        <td className="px-3 py-3.5">
                          <div className="flex flex-wrap gap-1.5 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                            <span>{item.inputClassCount} in</span>
                            <span>/</span>
                            <span>{item.outputClassCount} out</span>
                            {item.removedCount > 0 && (
                              <span className="text-editor-success dark:text-dark-editor-success">
                                {item.removedCount} removed
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-3.5 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                          {formatDate(item.createdAt)}
                        </td>
                        <td className="px-3 py-3.5">
                          <div className="flex justify-end gap-1.5">
                            <ActionButton onClick={() => loadDetail(item.id)}>
                              <FiEye aria-hidden="true" /> Inspect
                            </ActionButton>
                            <ActionButton
                              disabled={pendingId === item.id}
                              onClick={() => handleDelete(item)}
                              tone="danger"
                            >
                              <FiTrash2 aria-hidden="true" /> Delete
                            </ActionButton>
                          </div>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          {!isLoading && items.length === 0 && (
            <div className="px-5 py-12 text-center">
              <FiFileText
                aria-hidden="true"
                className="mx-auto text-[18px] text-editor-text-muted dark:text-dark-editor-text-muted"
              />
              <p className="mt-3 text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
                No history records found
              </p>
              <p className="mt-1 text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
                Try a different search term.
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-editor-border bg-editor-surface px-4 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface">
            <p className="text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
              {pagination.total
                ? `Showing ${(page - 1) * pagination.limit + 1}–${Math.min(page * pagination.limit, pagination.total)} of ${pagination.total}`
                : "No records"}
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={page <= 1 || isLoading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                aria-label="Previous page"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-editor-border bg-editor text-editor-text-muted disabled:opacity-40 dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted workspace-action-neutral"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <span className="min-w-[64px] text-center font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                {page} / {Math.max(1, pagination.totalPages)}
              </span>
              <button
                type="button"
                disabled={page >= pagination.totalPages || isLoading}
                onClick={() => setPage((current) => current + 1)}
                aria-label="Next page"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-editor-border bg-editor text-editor-text-muted disabled:opacity-40 dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted workspace-action-neutral"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {selectedId && (
          <section className="mt-5 overflow-hidden rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-editor-border bg-editor-surface px-4 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface">
              <div className="flex items-center gap-2">
                <FiEye
                  aria-hidden="true"
                  className="text-[14px] text-editor-text-muted dark:text-dark-editor-text-muted"
                />
                <h2 className="text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                  History record detail
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedId("");
                  setDetail(null);
                }}
                aria-label="Close history detail"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-editor-border bg-editor text-editor-text-muted transition-colors hover:border-editor-border-success hover:bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted dark:hover:border-dark-editor-border-success dark:hover:bg-dark-editor-surface workspace-action-neutral"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            {isDetailLoading
              ? <div className="p-5">
                  <div className="h-40 animate-pulse rounded-lg bg-editor-surface dark:bg-dark-editor-surface" />
                </div>
              : detail && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-[13px] font-semibold text-editor-text dark:text-dark-editor-text">
                          {detail.title}
                        </h3>
                        <p className="mt-1 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                          {detail.owner?.name} ·{" "}
                          {detail.owner?.email || "No email"} ·{" "}
                          {formatDate(detail.createdAt)}
                        </p>
                      </div>
                      <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 font-mono text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                        SLOT{" "}
                        {Number.isInteger(detail.slot) ? detail.slot + 1 : "—"}
                        /5
                      </span>
                    </div>
                    <div className="grid gap-3 lg:grid-cols-2">
                      <div className="min-w-0 rounded-lg border border-editor-border bg-editor-surface p-3 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                          Original input
                        </p>
                        <pre
                          data-lenis-prevent
                          className="classfuse-scrollbar max-h-[420px] overflow-auto whitespace-pre-wrap break-words font-mono text-[10px] leading-[1.7] text-editor-text dark:text-dark-editor-text"
                        >
                          {detail.originalInput || "No source saved."}
                        </pre>
                      </div>
                      <div className="min-w-0 rounded-lg border border-editor-border bg-editor-surface p-3 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                          Formatted output
                        </p>
                        <pre
                          data-lenis-prevent
                          className="classfuse-scrollbar max-h-[420px] overflow-auto whitespace-pre-wrap break-words font-mono text-[10px] leading-[1.7] text-editor-text dark:text-dark-editor-text"
                        >
                          {detail.formattedOutput ||
                            "No formatted output saved."}
                        </pre>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                      <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        {detail.inputClassCount} input utilities
                      </span>
                      <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        {detail.outputClassCount} output utilities
                      </span>
                      <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        {detail.removedCount} removed
                      </span>
                      <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        Sort {detail.options?.sortEnabled ? "on" : "off"}
                      </span>
                      <span className="rounded-md border border-editor-border bg-editor-surface px-2 py-1 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        Deduplicate{" "}
                        {detail.options?.removeDuplicates ? "on" : "off"}
                      </span>
                    </div>
                    <div className="flex justify-end">
                      <ActionButton
                        tone="danger"
                        disabled={pendingId === detail.id}
                        onClick={() =>
                          handleDelete({
                            id: detail.id,
                            title: detail.title,
                            owner: detail.owner,
                          })
                        }
                      >
                        <FiTrash2 aria-hidden="true" /> Delete record
                      </ActionButton>
                    </div>
                  </motion.div>
                )}
          </section>
        )}
      </div>
    </main>
  );
}
