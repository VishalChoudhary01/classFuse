"use client";

import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  EyeOffIcon,
  HistoryIcon,
  LayersIcon,
  MessageSquareIcon,
  RefreshCwIcon,
  SearchIcon,
  ShieldCheckIcon,
  Trash2Icon,
  XIcon,
} from "@animateicons/react/lucide";
import AnimatedBreadcrumbs from "@/app/components/layout/AnimatedBreadcrumbs";

import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";


const FILTERS = [
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
  { label: "Hidden", value: "hidden" },
  { label: "Withdrawn", value: "withdrawn" },
  { label: "All", value: "all" },
];

const STATUS_STYLES = {
  pending:
    "border-[#D8C99A] bg-[#FAF6E9] text-[#88713A] dark:border-[#594D2E] dark:bg-[#282313] dark:text-[#D8C58C] workspace-status-pending",
  approved:
    "border-[#BDD2A8] bg-[#F0F6E9] text-[#52723A] dark:border-[#405638] dark:bg-[#182516] dark:text-[#B9D69A] workspace-status-approved",
  rejected:
    "border-[#E5C7C2] bg-[#FBF0EE] text-[#9E5D54] dark:border-[#573A35] dark:bg-[#271815] dark:text-[#DCA49B] workspace-status-rejected",
  hidden:
    "border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted",
  withdrawn:
    "border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted",
};

const AUTH_PROVIDER_LABELS = {
  google: "Google",
  github: "GitHub",
  credentials: "Email + password",
};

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

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] ${STATUS_STYLES[status] || STATUS_STYLES.pending}`}
    >
      {status === "pending" && <ClockIcon aria-hidden="true" size={12} duration={0.75} />}
      {status === "approved" && <CheckIcon aria-hidden="true" size={13} duration={0.75} />}
      {status === "rejected" && <XIcon aria-hidden="true" size={13} duration={0.75} />}
      {status}
    </span>
  );
}

function QueueActionIcon({ Icon, active }) {
  const iconRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const icon = iconRef.current;
    if (!icon) return;

    if (active && !prefersReducedMotion) icon.startAnimation();
    else icon.stopAnimation();
  }, [active, prefersReducedMotion]);

  return (
    <Icon
      ref={iconRef}
      aria-hidden="true"
      size={14}
      duration={0.72}
      className="shrink-0"
    />
  );
}

function QueueAction({
  children,
  icon: Icon,
  onClick,
  disabled = false,
  busy = false,
  tone = "secondary",
  size = "compact",
  type = "button",
  iconOnly = false,
  ariaLabel,
  className = "",
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const toneClass =
    tone === "primary"
      ? "workspace-action-primary"
      : tone === "danger"
        ? "workspace-action-danger"
        : tone === "dangerQuiet"
          ? "border-transparent bg-transparent text-[#946058] hover:border-[#E7D1CD] hover:bg-[#FCF5F3] hover:text-[#9D5B51] dark:text-[#C58B82] dark:hover:border-[#573B37] dark:hover:bg-[#2A1D1A] dark:hover:text-[#E2A49B]"
          : "workspace-action-neutral";

  const sizeClass =
    size === "regular"
      ? "h-9 px-3 text-[10.5px]"
      : "h-8 px-2.5 text-[10px]";

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      aria-busy={busy ? "true" : undefined}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={"inline-flex w-fit shrink-0 items-center justify-center gap-1.5 rounded-md border font-medium transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 focus-visible:ring-offset-2 focus-visible:ring-offset-editor disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none dark:focus-visible:ring-offset-dark-editor " + sizeClass + " " + (iconOnly ? "h-8 w-8 px-0 " : "") + toneClass + " " + className}
    >
      {Icon && (
        <QueueActionIcon
          Icon={Icon}
          active={hovered || focused || busy}
        />
      )}
      {children}
    </button>
  );
}

function QueueFilterButton({ filter, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={"inline-flex h-8 w-fit shrink-0 items-center justify-center rounded-md border px-2.5 text-[10px] font-medium transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 focus-visible:ring-offset-2 focus-visible:ring-offset-editor dark:focus-visible:ring-offset-dark-editor motion-reduce:transform-none motion-reduce:transition-none " + (active ? "workspace-action-primary" : "workspace-action-neutral")}
    >
      {filter.label}
    </button>
  );
}
export default function TestimonialQueueClient() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [moderationNotes, setModerationNotes] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [pendingId, setPendingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadQueue = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        status,
        search: appliedSearch,
        page: String(page),
        limit: "20",
      });

      const response = await fetch(`/api/admin/testimonials?${params}`, {
        cache: "no-store",
      });

      const result = await response.json();

      if (response.status === 401) {
        window.location.assign(
          "/?auth=login&callbackUrl=%2Fadmin%2Ftestimonials",
        );
        return;
      }

      if (!response.ok) {
        throw new Error(
          result.error || "The moderation queue could not be loaded.",
        );
      }

      setItems(Array.isArray(result.items) ? result.items : []);
      setPagination(
        result.pagination || {
          page: 1,
          limit: 20,
          total: 0,
          totalPages: 0,
        },
      );
    } catch (loadError) {
      setError(
        loadError?.message || "The moderation queue could not be loaded.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [status, appliedSearch, page]);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const handleModeration = async (item, nextStatus) => {
    setPendingId(item.id);
    setError("");
    setNotice("");

    try {
      const response = await fetch(
        `/api/admin/testimonials/${encodeURIComponent(item.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: nextStatus,
            moderationNote:
              moderationNotes[item.id] ?? item.moderationNote ?? "",
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "The testimonial could not be updated.",
        );
      }

      setNotice(result.message || `Testimonial ${nextStatus}.`);
      await loadQueue();
    } catch (actionError) {
      setError(
        actionError?.message || "The moderation action could not be completed.",
      );
    } finally {
      setPendingId("");
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      "Permanently delete this testimonial? This action cannot be undone.",
    );

    if (!confirmed) return;

    setPendingId(item.id);
    setError("");
    setNotice("");

    try {
      const response = await fetch(
        `/api/admin/testimonials/${encodeURIComponent(item.id)}`,
        { method: "DELETE" },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "The testimonial could not be deleted.",
        );
      }

      setNotice(result.message || "Testimonial permanently deleted.");

      if (items.length === 1 && page > 1) {
        setPage((currentPage) => currentPage - 1);
      } else {
        await loadQueue();
      }
    } catch (deleteError) {
      setError(deleteError?.message || "The testimonial could not be deleted.");
    } finally {
      setPendingId("");
    }
  };

  const handleFilter = (nextStatus) => {
    setStatus(nextStatus);
    setPage(1);
    setNotice("");
  };

  return (
    <main className="workspace-page min-h-[calc(100vh-64px)] bg-background px-3 pb-16 pt-8 transition-colors duration-300 dark:bg-dark-background sm:px-5 sm:pt-10">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
<AnimatedBreadcrumbs
              className="mb-2"
              items={[
                { href: "/tool", label: "Workspace", Icon: LayersIcon },
                { href: "/admin", label: "Admin", Icon: ShieldCheckIcon },
                { label: "Testimonials", Icon: MessageSquareIcon, active: true },
              ]}
            />

            <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.045em] text-foreground dark:text-dark-foreground sm:text-[30px]">
              Testimonial moderation
            </h1>

            <p className="mt-2 max-w-[520px] text-[12px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
              Review community feedback before it becomes eligible for public
              display.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-lg border border-editor-border bg-editor-surface px-3 py-2 dark:border-dark-editor-border dark:bg-dark-editor-surface">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-editor-text-muted dark:text-dark-editor-text-muted">
                MATCHES
              </p>
              <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-editor-text dark:text-dark-editor-text">
                {pagination.total}
              </p>
            </div>

            <QueueAction
              icon={RefreshCwIcon}
              onClick={loadQueue}
              disabled={isLoading}
              busy={isLoading}
              size="regular"
              className="rounded-lg"
            >
              Refresh
            </QueueAction>
          </div>
        </div>

        {error && (
          <output
            aria-live="polite"
            className="mb-4 block rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3.5 py-2.5 text-[11px] leading-5 text-[#A04D42] dark:border-[#57342F] dark:bg-[#261714] dark:text-[#E2A49B]"
          >
            {error}
          </output>
        )}

        {notice && (
          <output
            aria-live="polite"
            className="mb-4 block rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3.5 py-2.5 text-[11px] leading-5 text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8] workspace-feedback-success"
          >
            {notice}
          </output>
        )}

        <section className="overflow-hidden rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor">
          <div className="border-b border-editor-border bg-editor-surface px-3 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface sm:px-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {FILTERS.map((filter) => (
                  <QueueFilterButton
                    key={filter.value}
                    filter={filter}
                    active={status === filter.value}
                    onClick={() => handleFilter(filter.value)}
                  />
                ))}
              </div>

              <form
                onSubmit={handleSearch}
                className="flex w-full gap-1.5 sm:w-auto"
              >
                <label className="relative min-w-0 flex-1 sm:w-[230px]">
                  <span className="sr-only">Search testimonials</span>
                  <SearchIcon
                    aria-hidden="true"
                    size={13}
                    duration={0.75}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-editor-text-muted dark:text-dark-editor-text-muted"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    maxLength={100}
                    placeholder="Search feedback or user..."
                    className="h-8 w-full rounded-md border border-editor-border bg-editor px-8 pr-2.5 text-[10px] text-editor-text outline-none transition-colors placeholder:text-editor-text-muted/70 focus:border-[#9FB878] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted/70"
                  />
                </label>

                <QueueAction
                  type="submit"
                  icon={SearchIcon}
                  tone="secondary"
                >
                  Search
                </QueueAction>
              </form>
            </div>
          </div>

          <div className="space-y-3 p-3 sm:p-4">
            {isLoading
              ? <div className="space-y-3">
                  {[0, 1, 2].map((index) => (
                    <div
                      key={index}
                      className="h-[210px] animate-pulse rounded-lg border border-editor-border bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor-surface"
                    />
                  ))}
                </div>
              : items.length === 0
                ? <div className="rounded-lg border border-dashed border-editor-border px-5 py-14 text-center dark:border-dark-editor-border">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                      <MessageSquareIcon
                        aria-hidden="true"
                        size={20}
                        duration={0.85}
                      />
                    </div>
                    <h2 className="mt-4 text-[13px] font-semibold text-editor-text dark:text-dark-editor-text">
                      No testimonials found
                    </h2>
                    <p className="mt-2 text-[10.5px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                      There are no records matching this status and search.
                    </p>
                  </div>
                : <div className="space-y-3">
                    {items.map((item) => (
                      <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 7 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden rounded-lg border border-editor-border bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor-surface"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-editor-border px-3.5 py-3 dark:border-dark-editor-border sm:px-4">
                          <div className="flex min-w-0 flex-wrap items-center gap-2">
                            <StatusBadge status={item.status} />
                            <span className="text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                              Submitted {formatDate(item.submittedAt)}
                            </span>
                          </div>

                          <span className="font-mono text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                            ID {item.id.slice(-8).toUpperCase()}
                          </span>
                        </div>

                        <div className="grid gap-4 p-3.5 sm:p-4 lg:grid-cols-[minmax(0,1fr)_230px]">
                          <div className="min-w-0">
                            <p className="whitespace-pre-wrap break-words text-[12px] leading-[1.85] text-editor-text dark:text-dark-editor-text">
                              {item.content}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-md border border-editor-border bg-editor px-2 py-1 text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted">
                                <ShieldCheckIcon aria-hidden="true" size={12} duration={0.75} />
                                {item.attributionConsent
                                  ? "Attribution consented"
                                  : "No attribution consent"}
                              </span>

                              {item.attributionConsent &&
                                item.attribution?.name && (
                                  <span className="rounded-md border border-editor-border bg-editor px-2 py-1 text-[9px] text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted">
                                    Public name: {item.attribution.name}
                                  </span>
                                )}
                            </div>

                            {item.moderationNote && (
                              <p className="mt-3 rounded-md border border-editor-border bg-editor px-3 py-2 text-[10px] leading-5 text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted">
                                Previous note: {item.moderationNote}
                              </p>
                            )}
                          </div>

                          <aside className="rounded-lg border border-editor-border bg-editor px-3 py-3 dark:border-dark-editor-border dark:bg-dark-editor">
                            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                              SUBMITTED BY
                            </p>

                            <p className="mt-2 truncate text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                              {item.owner?.name || "ClassFuse user"}
                            </p>
                            <p className="mt-1 break-all text-[9px] leading-4 text-editor-text-muted dark:text-dark-editor-text-muted">
                              {item.owner?.email || "Email unavailable"}
                            </p>

                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {(item.owner?.authProviders || []).length > 0 ? (
                                item.owner.authProviders.map((provider) => (
                                  <span
                                    key={provider}
                                    className="rounded-md border border-editor-border bg-editor-surface px-1.5 py-1 text-[8px] font-medium text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted"
                                  >
                                    {AUTH_PROVIDER_LABELS[provider] || provider}
                                  </span>
                                ))
                              ) : (
                                <span className="text-[8px] text-editor-text-muted dark:text-dark-editor-text-muted">
                                  Sign-in method unavailable
                                </span>
                              )}
                            </div>

                            <div className="mt-3 border-t border-editor-border pt-3 dark:border-dark-editor-border">
                              <label
                                htmlFor={`moderation-note-${item.id}`}
                                className="mb-1.5 block text-[9px] font-medium text-editor-text-muted dark:text-dark-editor-text-muted"
                              >
                                Moderation note
                              </label>
                              <textarea
                                id={`moderation-note-${item.id}`}
                                value={
                                  moderationNotes[item.id] ??
                                  item.moderationNote ??
                                  ""
                                }
                                onChange={(event) =>
                                  setModerationNotes((current) => ({
                                    ...current,
                                    [item.id]: event.target.value.slice(0, 500),
                                  }))
                                }
                                rows={2}
                                maxLength={500}
                                placeholder="Optional internal note..."
                                className="w-full resize-y rounded-md border border-editor-border bg-editor-surface px-2.5 py-2 text-[10px] leading-5 text-editor-text outline-none transition-colors placeholder:text-editor-text-muted/70 focus:border-[#9FB878] dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted/70"
                              />
                            </div>
                          </aside>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-editor-border bg-editor px-3.5 py-3 dark:border-dark-editor-border dark:bg-[#101012] sm:px-4">
                          <p className="max-w-[380px] text-[9px] leading-4 text-editor-text-muted dark:text-dark-editor-text-muted">
                            {!item.attributionConsent
                              ? "Approval publishes the feedback anonymously; the author's name and avatar stay private."
                              : item.status === "approved"
                                ? "This approved testimonial is public with the author's chosen attribution."
                                : "Approval publishes the feedback; attribution appears only with consent."}
                          </p>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {item.status !== "approved" &&
                              item.status !== "withdrawn" && (
                                <QueueAction
                                  icon={CheckIcon}
                                  disabled={pendingId === item.id}
                                  busy={pendingId === item.id}
                                  onClick={() =>
                                    handleModeration(item, "approved")
                                  }
                                  tone="primary"
                                >
                                  Approve
                                </QueueAction>
                              )}

                            {item.status !== "rejected" &&
                              item.status !== "withdrawn" && (
                                <QueueAction
                                  icon={XIcon}
                                  disabled={pendingId === item.id}
                                  busy={pendingId === item.id}
                                  onClick={() =>
                                    handleModeration(item, "rejected")
                                  }
                                  tone="danger"
                                >
                                  Reject
                                </QueueAction>
                              )}

                            {item.status !== "hidden" &&
                              item.status !== "withdrawn" && (
                                <QueueAction
                                  icon={EyeOffIcon}
                                  disabled={pendingId === item.id}
                                  busy={pendingId === item.id}
                                  onClick={() =>
                                    handleModeration(item, "hidden")
                                  }
                                  tone="secondary"
                                >
                                  Hide
                                </QueueAction>
                              )}

                            <QueueAction
                              icon={Trash2Icon}
                              disabled={pendingId === item.id}
                              busy={pendingId === item.id}
                              onClick={() => handleDelete(item)}
                              tone="dangerQuiet"
                              className="sm:ml-1"
                            >
                              Delete
                            </QueueAction>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-editor-border bg-editor-surface px-3.5 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface sm:px-4">
            <p className="text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
              {pagination.total === 0
                ? "No records"
                : `Showing ${(page - 1) * pagination.limit + 1}–${Math.min(page * pagination.limit, pagination.total)} of ${pagination.total}`}
            </p>

            <div className="flex items-center gap-1.5">
              <QueueAction
                icon={ChevronLeftIcon}
                iconOnly
                ariaLabel="Previous page"
                disabled={page <= 1 || isLoading}
                onClick={() =>
                  setPage((currentPage) => Math.max(1, currentPage - 1))
                }
              />

              <span className="min-w-[70px] text-center font-mono text-[9px] tabular-nums text-editor-text-muted dark:text-dark-editor-text-muted">
                {page} / {Math.max(1, pagination.totalPages)}
              </span>

              <QueueAction
                icon={ChevronRightIcon}
                iconOnly
                ariaLabel="Next page"
                disabled={page >= pagination.totalPages || isLoading}
                onClick={() => setPage((currentPage) => currentPage + 1)}
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
