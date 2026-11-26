"use client";

import { LayersIcon, ShieldCheckIcon, UsersIcon } from "@animateicons/react/lucide";
import AnimatedBreadcrumbs from "@/app/components/layout/AnimatedBreadcrumbs";

import { motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
  FiFileText,
  FiRefreshCw,
  FiSearch,
  FiTrash2,
  FiUser,
  FiUserCheck,
  FiUserX,
} from "react-icons/fi";

function formatDate(value) {
  if (!value) return "Never";

  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return "Not available";
  }
}

function Badge({ children, tone = "neutral" }) {
  const styles =
    tone === "success"
      ? "border-[#BDD2A8] bg-[#F0F6E9] text-[#52723A] dark:border-[#405638] dark:bg-[#182516] dark:text-[#B9D69A] workspace-status-approved"
      : tone === "warning"
        ? "border-[#D8C99A] bg-[#FAF6E9] text-[#88713A] dark:border-[#594D2E] dark:bg-[#282313] dark:text-[#D8C58C] workspace-status-pending"
        : tone === "danger"
          ? "border-[#E5C7C2] bg-[#FBF0EE] text-[#9E5D54] dark:border-[#573A35] dark:bg-[#271815] dark:text-[#DCA49B] workspace-status-rejected"
          : "border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.07em] ${styles}`}
    >
      {children}
    </span>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-lg border border-editor-border bg-editor-surface px-3 py-2.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
      <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
        {label}
      </p>
      <p className="mt-1 text-[17px] font-semibold tabular-nums text-editor-text dark:text-dark-editor-text">
        {value ?? 0}
      </p>
    </div>
  );
}

function ActionButton({
  children,
  onClick,
  disabled = false,
  tone = "neutral",
  busy = false,
}) {
  const toneClass =
    tone === "danger"
      ? "border-[#E5C7C2] bg-[#FBF0EE] text-[#9E5D54] hover:bg-[#F6E5E2] dark:border-[#573A35] dark:bg-[#271815] dark:text-[#DCA49B] workspace-action-danger"
      : tone === "success"
        ? "border-[#BDD2A8] bg-[#F0F6E9] text-[#52723A] hover:bg-[#E7F0DC] dark:border-[#405638] dark:bg-[#182516] dark:text-[#B9D69A] workspace-action-primary"
        : "border-editor-border bg-editor-surface text-editor-text-muted hover:border-[#AFC48B] dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted workspace-action-neutral";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-busy={busy ? "true" : undefined}
      className={`inline-flex h-8 w-fit shrink-0 items-center justify-center gap-1.5 rounded-md border px-2.5 text-[10px] font-medium transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 focus-visible:ring-offset-2 focus-visible:ring-offset-editor disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none dark:focus-visible:ring-offset-dark-editor ${toneClass}`}
    >
      {children}
    </button>
  );
}

export default function UserDirectoryClient() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("all");
  const [role, setRole] = useState("all");
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });
  const [summary, setSummary] = useState(null);
  const [dataQuality, setDataQuality] = useState({ activityAvailable: true });
  const [selectedId, setSelectedId] = useState("");
  const [detail, setDetail] = useState(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingId, setPendingId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        status,
        role,
        search: appliedSearch,
        page: String(page),
        limit: "20",
      });
      const response = await fetch(`/api/admin/users?${params}`, {
        cache: "no-store",
      });
      const result = await response.json().catch(() => null);

      if (response.status === 401) {
        window.location.assign("/?auth=login&callbackUrl=%2Fadmin%2Fusers");
        return;
      }

      if (!response.ok) {
        throw new Error(
          result?.error ||
            `The user directory request failed (HTTP ${response.status}).`,
        );
      }

      const hasValidSummary =
        result?.summary &&
        Number.isFinite(result.summary.total) &&
        Number.isFinite(result.summary.active) &&
        Number.isFinite(result.summary.suspended) &&
        Number.isFinite(result.summary.matches);

      const hasValidPagination =
        result?.pagination &&
        Number.isFinite(result.pagination.total) &&
        Number.isFinite(result.pagination.page) &&
        Number.isFinite(result.pagination.totalPages);

      if (
        !Array.isArray(result?.items) ||
        !hasValidPagination ||
        !hasValidSummary
      ) {
        throw new Error(
          "The server returned incomplete user directory data. Refresh the page; if the issue continues, check that the latest admin API deployment is active.",
        );
      }

      setItems(result.items);
      setPagination(result.pagination);
      setSummary(result.summary);
      setDataQuality(result.dataQuality || { activityAvailable: false });
    } catch (loadError) {
      setError(loadError?.message || "The user directory could not be loaded.");
    } finally {
      setIsLoading(false);
    }
  }, [status, role, appliedSearch, page]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const loadDetail = async (userId) => {
    setSelectedId(userId);
    setDetail(null);
    setIsDetailLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/users/${encodeURIComponent(userId)}`,
        { cache: "no-store" },
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "User details could not be loaded.");
      }

      setDetail(result.user);
    } catch (detailError) {
      setError(detailError?.message || "User details could not be loaded.");
    } finally {
      setIsDetailLoading(false);
    }
  };

  const handleStatusChange = async (user) => {
    const nextStatus = user.status === "active" ? "suspended" : "active";
    const confirmed = window.confirm(
      nextStatus === "suspended"
        ? `Suspend ${user.name}? Their existing sessions will be invalidated.`
        : `Reactivate ${user.name}? They will need to sign in again.`,
    );

    if (!confirmed) return;

    setPendingId(user.id);
    setError("");
    setNotice("");

    try {
      const response = await fetch(
        `/api/admin/users/${encodeURIComponent(user.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        },
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "The account status could not be changed.",
        );
      }

      setNotice(result.message);
      await loadUsers();

      if (selectedId === user.id) {
        await loadDetail(user.id);
      }
    } catch (actionError) {
      setError(
        actionError?.message || "The account status could not be changed.",
      );
    } finally {
      setPendingId("");
    }
  };

  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Permanently delete ${user.name} (${user.email || user.id}) and all associated histories, testimonials, sign-in accounts, password credentials, and action tokens? This cannot be undone.`,
    );

    if (!confirmed) return;

    setPendingId(user.id);
    setError("");
    setNotice("");

    try {
      const response = await fetch(
        `/api/admin/users/${encodeURIComponent(user.id)}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ confirm: true }),
        },
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "The account could not be deleted.");
      }

      setNotice(result.message || "User permanently deleted.");
      if (selectedId === user.id) {
        setSelectedId("");
        setDetail(null);
      }

      if (items.length === 1 && page > 1) {
        setPage((currentPage) => currentPage - 1);
      } else {
        await loadUsers();
      }
    } catch (deleteError) {
      setError(deleteError?.message || "The account could not be deleted.");
    } finally {
      setPendingId("");
    }
  };

  const applyFilters = (nextStatus, nextRole) => {
    setStatus(nextStatus);
    setRole(nextRole);
    setPage(1);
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
                { label: "Users", Icon: UsersIcon, active: true },
              ]}
            />
            <h1 className="text-[27px] font-semibold leading-tight tracking-[-0.045em] text-foreground dark:text-dark-foreground sm:text-[30px]">
              User management
            </h1>
            <p className="mt-2 max-w-[540px] text-[12px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
              Search accounts, inspect activity, and manage account access.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg border border-editor-border bg-editor-surface px-3 py-2 dark:border-dark-editor-border dark:bg-dark-editor-surface">
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                MATCHES
              </p>
              <p className="mt-0.5 text-[14px] font-semibold tabular-nums text-editor-text dark:text-dark-editor-text">
                {summary?.matches ?? "—"}
              </p>
            </div>
            <button
              type="button"
              onClick={loadUsers}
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
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3.5 py-3 dark:border-[#57342F] dark:bg-[#261714]">
            <output
              aria-live="polite"
              className="min-w-0 flex-1 text-[11px] leading-5 text-[#A04D42] dark:text-[#E2A49B]"
            >
              {error}
            </output>
            <button
              type="button"
              onClick={loadUsers}
              disabled={isLoading}
              className="workspace-action-neutral inline-flex h-8 w-fit shrink-0 items-center justify-center rounded-md border px-3 text-[10px] font-medium transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/30 focus-visible:ring-offset-2 focus-visible:ring-offset-editor disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none dark:focus-visible:ring-offset-dark-editor"
            >
              Try again
            </button>
          </div>
        )}
        {notice && (
          <output
            aria-live="polite"
            className="mb-4 block rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3.5 py-2.5 text-[11px] text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8]"
          >
            {notice}
          </output>
        )}

        <div className="mb-4 grid grid-cols-3 gap-2 sm:gap-3">
          <Metric label="Total users" value={summary?.total ?? "—"} />
          <Metric label="Active accounts" value={summary?.active ?? "—"} />
          <Metric label="Suspended" value={summary?.suspended ?? "—"} />
        </div>

        {dataQuality.activityAvailable === false && !error && (
          <output className="mb-4 block rounded-lg border border-[#D8C99A] bg-[#FAF6E9] px-3.5 py-2.5 text-[10px] leading-5 text-[#88713A] dark:border-[#594D2E] dark:bg-[#282313] dark:text-[#D8C58C]">
            Account records loaded, but history and testimonial activity counts
            are temporarily unavailable. Those values are shown as dashes rather
            than incorrect zeros.
          </output>
        )}

        <section className="overflow-hidden rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-editor-border bg-editor-surface px-3 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface sm:px-4">
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter by account status"
                value={status}
                onChange={(event) => applyFilters(event.target.value, role)}
                className="h-8 rounded-md border border-editor-border bg-editor px-2.5 text-[10px] text-editor-text outline-none dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text"
              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
              </select>
              <select
                aria-label="Filter by account role"
                value={role}
                onChange={(event) => applyFilters(status, event.target.value)}
                className="h-8 rounded-md border border-editor-border bg-editor px-2.5 text-[10px] text-editor-text outline-none dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text"
              >
                <option value="all">All roles</option>
                <option value="user">Users</option>
                <option value="admin">Admins</option>
              </select>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                setPage(1);
                setAppliedSearch(search.trim());
              }}
              className="flex w-full gap-1.5 sm:w-auto"
            >
              <label className="relative min-w-0 flex-1 sm:w-[260px]">
                <span className="sr-only">Search users</span>
                <FiSearch
                  aria-hidden="true"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[12px] text-editor-text-muted dark:text-dark-editor-text-muted"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  maxLength={100}
                  placeholder="Name, email, or user ID..."
                  className="h-8 w-full rounded-md border border-editor-border bg-editor pl-8 pr-2.5 text-[10px] text-editor-text outline-none placeholder:text-editor-text-muted/70 focus:border-[#9FB878] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted/70"
                />
              </label>
              <button
                type="submit"
                className="h-8 rounded-md border border-editor-border bg-editor-surface px-2.5 text-[10px] font-medium text-editor-text-muted hover:border-[#AFC48B] dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted workspace-action-neutral"
              >
                Search
              </button>
            </form>
          </div>

          <div data-lenis-prevent-horizontal className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="border-b border-editor-border bg-editor-surface-subtle dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle">
                <tr className="font-mono text-[8px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted">
                  <th className="px-4 py-3 font-medium">User</th>
                  <th className="px-3 py-3 font-medium">Status / role</th>
                  <th className="px-3 py-3 font-medium">Activity</th>
                  <th className="px-3 py-3 font-medium">Last sign-in</th>
                  <th className="px-3 py-3 text-right font-medium">Details</th>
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
                  : items.map((user) => (
                      <tr
                        key={user.id}
                        className="transition-colors hover:bg-editor-surface-subtle/70 dark:hover:bg-dark-editor-surface-subtle/60"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-editor-border bg-editor-surface text-[10px] font-semibold text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted">
                              {user.avatar
                                ? <Image
                                    src={user.avatar}
                                    alt=""
                                    width={32}
                                    height={32}
                                    unoptimized
                                    className="h-full w-full object-cover"
                                  />
                                : (user.name || "U").slice(0, 1).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="max-w-[230px] truncate text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                                {user.name}
                              </p>
                              <p className="max-w-[230px] truncate text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                                {user.email || user.id}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3.5">
                          <div className="flex flex-wrap gap-1.5">
                            <Badge
                              tone={
                                user.status === "active" ? "success" : "danger"
                              }
                            >
                              {user.status}
                            </Badge>
                            <Badge>{user.role}</Badge>
                          </div>
                        </td>
                        <td className="px-3 py-3.5">
                          <div className="flex flex-wrap gap-2 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                            <span className="inline-flex items-center gap-1">
                              <FiFileText aria-hidden="true" />{" "}
                              {user.historyCount ?? "—"} histories
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <FiUser aria-hidden="true" />{" "}
                              {user.testimonialCount ?? "—"} testimonials
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3.5 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                          {formatDate(user.lastLoginAt)}
                        </td>
                        <td className="px-3 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => loadDetail(user.id)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-editor-border bg-editor-surface px-2.5 text-[10px] font-medium text-editor-text-muted hover:border-[#AFC48B] dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted workspace-action-neutral"
                          >
                            View
                            <FiArrowUpRight aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>

          {!isLoading && !error && items.length === 0 && (
            <div className="px-5 py-12 text-center">
              <FiSearch
                aria-hidden="true"
                className="mx-auto text-[18px] text-editor-text-muted dark:text-dark-editor-text-muted"
              />
              <p className="mt-3 text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
                {summary?.total === 0
                  ? "No accounts registered yet"
                  : "No users match these filters"}
              </p>
              <p className="mt-1 text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
                {summary?.total === 0
                  ? "New user accounts will appear here after someone registers."
                  : "Try clearing your search or selecting all statuses and roles."}
              </p>
              {(summary?.total > 0 ||
                appliedSearch ||
                status !== "all" ||
                role !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setAppliedSearch("");
                    setStatus("all");
                    setRole("all");
                    setPage(1);
                  }}
                  className="mt-3 h-8 rounded-md border border-editor-border bg-editor-surface px-3 text-[10px] font-medium text-editor-text-muted transition-colors hover:border-[#AFC48B] dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted workspace-action-neutral"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

          {!isLoading && error && items.length === 0 && (
            <div className="px-5 py-10 text-center">
              <p className="text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
                User records unavailable
              </p>
              <p className="mt-1 text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
                The request failed, so no empty-state result is being assumed.
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-editor-border bg-editor-surface px-4 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface">
            <p className="text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
              {error && !summary
                ? "Directory totals unavailable"
                : pagination.total
                  ? `Showing ${(page - 1) * pagination.limit + 1}–${Math.min(page * pagination.limit, pagination.total)} of ${pagination.total}`
                  : summary?.total === 0
                    ? "No user accounts"
                    : "No matching records"}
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
                <FiUserCheck
                  aria-hidden="true"
                  className="text-[14px] text-editor-text-muted dark:text-dark-editor-text-muted"
                />
                <h2 className="text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                  Account details
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedId("");
                  setDetail(null);
                }}
                className="rounded-md border border-editor-border bg-editor px-2.5 py-1 text-[10px] text-editor-text-muted transition-colors hover:border-editor-border-success hover:bg-editor-surface dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted dark:hover:border-dark-editor-border-success dark:hover:bg-dark-editor-surface dark:hover:text-dark-editor-text workspace-action-neutral"
              >
                Close
              </button>
            </div>

            {isDetailLoading
              ? <div className="p-5">
                  <div className="h-24 animate-pulse rounded-lg bg-editor-surface dark:bg-dark-editor-surface" />
                </div>
              : detail && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-editor-text dark:text-dark-editor-text">
                          {detail.name}
                        </p>
                        <p className="mt-1 break-all text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
                          {detail.email || "No email"}
                        </p>
                        <p className="mt-1 break-all font-mono text-[8px] text-editor-text-muted dark:text-dark-editor-text-muted">
                          {detail.id}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <Badge
                            tone={
                              detail.status === "active" ? "success" : "danger"
                            }
                          >
                            {detail.status}
                          </Badge>
                          <Badge>{detail.role}</Badge>
                          <Badge
                            tone={detail.emailVerified ? "success" : "warning"}
                          >
                            {detail.emailVerified
                              ? "Email verified"
                              : "Email not verified"}
                          </Badge>
                        </div>
                      </div>
                      {detail.role === "user" && (
                        <div className="flex flex-wrap gap-2">
                          <ActionButton
                            disabled={pendingId === detail.id}
                            onClick={() =>
                              handleStatusChange({
                                id: detail.id,
                                name: detail.name,
                                status: detail.status,
                              })
                            }
                            tone={
                              detail.status === "active" ? "danger" : "success"
                            }
                          >
                            {detail.status === "active"
                              ? <FiUserX aria-hidden="true" />
                              : <FiUserCheck aria-hidden="true" />}
                            {detail.status === "active"
                              ? "Suspend"
                              : "Reactivate"}
                          </ActionButton>
                          <ActionButton
                            disabled={pendingId === detail.id}
                            onClick={() =>
                              handleDelete({
                                id: detail.id,
                                name: detail.name,
                                email: detail.email,
                              })
                            }
                            tone="danger"
                          >
                            <FiTrash2 aria-hidden="true" />
                            Delete account
                          </ActionButton>
                        </div>
                      )}
                    </div>

                    <div className="grid gap-2 sm:grid-cols-4">
                      <Metric
                        label="Histories"
                        value={detail.activity?.historyCount}
                      />
                      <Metric
                        label="Testimonials"
                        value={detail.activity?.testimonialCount}
                      />
                      <Metric
                        label="Providers"
                        value={detail.authProviders?.length || 0}
                      />
                      <Metric
                        label="Password login"
                        value={detail.hasPasswordCredential ? "Yes" : "No"}
                      />
                    </div>

                    <div className="grid gap-4 lg:grid-cols-2">
                      <div className="rounded-lg border border-editor-border bg-editor-surface p-3.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        <h3 className="text-[10px] font-semibold text-editor-text dark:text-dark-editor-text">
                          Account timeline
                        </h3>
                        <div className="mt-3 space-y-2 text-[10px] text-editor-text-muted dark:text-dark-editor-text-muted">
                          <p className="flex items-center justify-between gap-2">
                            <span>Registered</span>
                            <span>{formatDate(detail.createdAt)}</span>
                          </p>
                          <p className="flex items-center justify-between gap-2">
                            <span>Last sign-in</span>
                            <span>{formatDate(detail.lastLoginAt)}</span>
                          </p>
                          <p className="flex items-center justify-between gap-2">
                            <span>Last updated</span>
                            <span>{formatDate(detail.updatedAt)}</span>
                          </p>
                          <p className="flex items-center justify-between gap-2">
                            <span>Sign-in providers</span>
                            <span>
                              {detail.authProviders?.join(", ") || "None"}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-editor-border bg-editor-surface p-3.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                        <h3 className="text-[10px] font-semibold text-editor-text dark:text-dark-editor-text">
                          Recent saved formatting
                        </h3>
                        {detail.recentHistories?.length
                          ? <div className="mt-2 space-y-2">
                              {detail.recentHistories.map((history) => (
                                <div
                                  key={history.id}
                                  className="border-t border-editor-border pt-2 first:border-0 first:pt-0 dark:border-dark-editor-border"
                                >
                                  <p className="truncate text-[10px] font-medium text-editor-text dark:text-dark-editor-text">
                                    {history.title}
                                  </p>
                                  <p className="mt-0.5 text-[8px] text-editor-text-muted dark:text-dark-editor-text-muted">
                                    {formatDate(history.createdAt)} ·{" "}
                                    {history.inputClassCount} input /{" "}
                                    {history.outputClassCount} output
                                  </p>
                                </div>
                              ))}
                            </div>
                          : <p className="mt-2 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                              No saved history records.
                            </p>}
                      </div>
                    </div>

                    <div className="rounded-lg border border-editor-border bg-editor-surface p-3.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                      <h3 className="text-[10px] font-semibold text-editor-text dark:text-dark-editor-text">
                        Recent testimonials
                      </h3>
                      {detail.recentTestimonials?.length
                        ? <div className="mt-2 space-y-2">
                            {detail.recentTestimonials.map((testimonial) => (
                              <div
                                key={testimonial.id}
                                className="border-t border-editor-border pt-2 first:border-0 first:pt-0 dark:border-dark-editor-border"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <Badge
                                    tone={
                                      testimonial.status === "approved"
                                        ? "success"
                                        : testimonial.status === "pending"
                                          ? "warning"
                                          : "neutral"
                                    }
                                  >
                                    {testimonial.status}
                                  </Badge>
                                  <span className="text-[8px] text-editor-text-muted dark:text-dark-editor-text-muted">
                                    {formatDate(testimonial.submittedAt)}
                                  </span>
                                </div>
                                <p className="mt-2 line-clamp-3 whitespace-pre-wrap text-[10px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                                  {testimonial.content}
                                </p>
                              </div>
                            ))}
                          </div>
                        : <p className="mt-2 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                            No testimonial submissions.
                          </p>}
                    </div>
                  </motion.div>
                )}
          </section>
        )}
      </div>
    </main>
  );
}
