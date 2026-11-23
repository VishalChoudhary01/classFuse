"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  FiActivity,
  FiArrowUpRight,
  FiClock,
  FiFileText,
  FiMessageSquare,
  FiRefreshCw,
  FiShield,
  FiUsers,
} from "react-icons/fi";

function formatNumber(value) {
  return new Intl.NumberFormat("en-IN").format(value || 0);
}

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

function Metric({ label, value, description }) {
  return (
    <div className="min-w-0 rounded-lg border border-editor-border bg-editor-surface px-3.5 py-3 dark:border-dark-editor-border dark:bg-dark-editor-surface">
      <p className="text-[9px] font-medium uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
        {label}
      </p>
      <p className="mt-2 text-[23px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-editor-text dark:text-dark-editor-text">
        {formatNumber(value)}
      </p>
      {description && (
        <p className="mt-2 text-[9px] leading-4 text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
          {description}
        </p>
      )}
    </div>
  );
}

function DashboardSection({ title, description, icon: Icon, children }) {
  return (
    <section className="rounded-xl border border-editor-border bg-editor p-4 dark:border-dark-editor-border dark:bg-dark-editor sm:p-5">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted workspace-action-neutral">
          <Icon aria-hidden="true" className="text-[14px]" />
        </div>
        <div>
          <h2 className="text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
            {title}
          </h2>
          <p className="mt-0.5 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
}

export default function AdminDashboardClient() {
  const [overview, setOverview] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOverview = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/overview", {
        cache: "no-store",
      });

      const result = await response.json();

      if (response.status === 401) {
        window.location.assign("/?auth=login&callbackUrl=%2Fadmin");
        return;
      }

      if (!response.ok) {
        throw new Error(
          result.error || "The admin overview could not be loaded.",
        );
      }

      setOverview(result);
    } catch (loadError) {
      setError(loadError?.message || "The admin overview could not be loaded.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const users = overview?.users;
  const histories = overview?.histories;
  const testimonials = overview?.testimonials;

  return (
    <main className="workspace-page min-h-[calc(100vh-64px)] bg-background px-3 pb-16 pt-8 transition-colors duration-300 dark:bg-dark-background sm:px-5 sm:pt-10">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 flex items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-[#829076] dark:text-[#8C9A84]">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
              CLASSFUSE / ADMIN
              <span className="text-[#B3BBAE] dark:text-[#566252]">/</span>
              OVERVIEW
            </p>

            <h1 className="text-[27px] font-semibold leading-tight tracking-[-0.045em] text-foreground dark:text-dark-foreground sm:text-[30px]">
              Admin workspace
            </h1>

            <p className="mt-2 max-w-[520px] text-[12px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
              Monitor account growth, saved formatting activity, and community
              feedback.
            </p>
          </div>

          <button
            type="button"
            onClick={loadOverview}
            disabled={isLoading}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-editor-border bg-editor-surface px-3 text-[10.5px] font-medium text-editor-text-muted transition-colors hover:border-[#AFC48B] disabled:opacity-50 dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted"
          >
            <FiRefreshCw
              aria-hidden="true"
              className={isLoading ? "animate-spin" : ""}
            />
            Refresh analytics
          </button>
        </div>

        {error && (
          <output
            aria-live="polite"
            className="mb-5 block rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3.5 py-2.5 text-[11px] leading-5 text-[#A04D42] dark:border-[#57342F] dark:bg-[#261714] dark:text-[#E2A49B]"
          >
            {error}
          </output>
        )}

        {isLoading && !overview
          ? <div className="grid gap-4 md:grid-cols-2">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-[205px] animate-pulse rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor"
                />
              ))}
            </div>
          : overview && (
              <>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
                    CURRENT PRODUCT METRICS
                  </p>
                  <p className="text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
                    Updated {formatDate(overview.generatedAt)}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <DashboardSection
                      title="User accounts"
                      description="Registered account status"
                      icon={FiUsers}
                    >
                      <div className="grid grid-cols-3 gap-2">
                        <Metric label="Total users" value={users.total} />
                        <Metric label="Active" value={users.active} />
                        <Metric label="Suspended" value={users.suspended} />
                      </div>
                    </DashboardSection>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24 }}
                  >
                    <DashboardSection
                      title="User activity"
                      description="Registration and latest sign-in records"
                      icon={FiActivity}
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <Metric
                          label="New users"
                          value={users.newLast7Days}
                          description={overview.periods.newUsers}
                        />
                        <Metric
                          label="Recent sign-ins"
                          value={users.signedInLast30Days}
                          description={overview.periods.recentSignIns}
                        />
                      </div>
                    </DashboardSection>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                  >
                    <DashboardSection
                      title="Formatting history"
                      description="Saved formatter records"
                      icon={FiFileText}
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <Metric label="Total saved" value={histories.total} />
                        <Metric
                          label="Saved recently"
                          value={histories.savedLast7Days}
                          description={overview.periods.savedHistories}
                        />
                      </div>
                    </DashboardSection>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32 }}
                  >
                    <DashboardSection
                      title="Testimonials"
                      description="Moderation status overview"
                      icon={FiMessageSquare}
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <Metric label="Pending" value={testimonials.pending} />
                        <Metric
                          label="Approved"
                          value={testimonials.approved}
                        />
                        <Metric
                          label="Rejected"
                          value={testimonials.rejected}
                        />
                        <Metric label="Hidden" value={testimonials.hidden} />
                      </div>
                    </DashboardSection>
                  </motion.div>
                </div>

                <section className="mt-5 overflow-hidden rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-editor-border bg-editor-surface px-4 py-3.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                    <div className="flex items-center gap-2">
                      <FiShield
                        aria-hidden="true"
                        className="text-[14px] text-editor-text-muted dark:text-dark-editor-text-muted"
                      />
                      <h2 className="text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                        Administration
                      </h2>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
                      QUICK ACCESS
                    </span>
                  </div>

                  <div className="grid gap-3 p-4 md:grid-cols-3">
                    <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-editor-border bg-editor-surface p-3.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                      <div>
                        <p className="text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                          User management
                        </p>
                        <p className="mt-1 text-[10px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
                          Search accounts, inspect activity, and manage access.
                        </p>
                      </div>
                      <Link
                        href="/admin/users"
                        className="inline-flex h-8 items-center gap-2 rounded-md border border-editor-border bg-editor px-2.5 text-[10px] font-medium text-editor-text-muted transition-colors hover:border-[#AFC48B] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted"
                      >
                        Manage users
                        <FiArrowUpRight aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-editor-border bg-editor-surface p-3.5 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                      <div>
                        <p className="text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                          Global history
                        </p>
                        <p className="mt-1 text-[10px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
                          Inspect saved formatter records and manage retention.
                        </p>
                      </div>
                      <Link
                        href="/admin/history"
                        className="inline-flex h-8 items-center gap-2 rounded-md border border-editor-border bg-editor px-2.5 text-[10px] font-medium text-editor-text-muted transition-colors hover:border-[#AFC48B] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text-muted"
                      >
                        Browse history
                        <FiArrowUpRight aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-editor-border-success bg-editor-surface-success p-3.5 dark:border-[#354333] dark:bg-[#151D14]">
                      <div>
                        <p className="text-[11px] font-semibold text-editor-text dark:text-dark-editor-text">
                          Testimonial moderation
                        </p>
                        <p className="mt-1 text-[10px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted workspace-action-neutral">
                          Review submissions and manage public eligibility.
                        </p>
                      </div>
                      <Link
                        href="/admin/testimonials"
                        className="inline-flex h-8 items-center gap-2 rounded-md border border-[#AFC48B] bg-[#F1F6E9] px-2.5 text-[10px] font-semibold text-[#4D6534] transition-colors hover:border-[#94AF68] hover:bg-[#EAF2DE] dark:border-[#526640] dark:bg-[#1C2819] dark:text-[#C0D69D] dark:hover:border-[#6B8652] workspace-action-primary"
                      >
                        Open moderation
                        <FiArrowUpRight aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </section>
              </>
            )}

        {!isLoading && !overview && !error && (
          <div className="rounded-xl border border-dashed border-editor-border px-5 py-12 text-center dark:border-dark-editor-border">
            <FiClock
              aria-hidden="true"
              className="mx-auto text-[20px] text-editor-text-muted dark:text-dark-editor-text-muted"
            />
            <p className="mt-3 text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
              No analytics available
            </p>
            <button
              type="button"
              onClick={loadOverview}
              className="mt-3 text-[10px] font-medium text-editor-success hover:underline dark:text-dark-editor-success"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
