"use client";

import { LayersIcon, MessageSquareIcon, SettingsIcon } from "@animateicons/react/lucide";
import AnimatedBreadcrumbs from "@/app/components/layout/AnimatedBreadcrumbs";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  useCallback,
  useEffect,
  useOptimistic,
  useState,
  useTransition,
} from "react";
import {
  FiArrowLeft,
  FiCheck,
  FiClock,
  FiMessageSquare,
  FiSend,
  FiShield,
  FiTrash2,
} from "react-icons/fi";

import {
  CTA_BUTTON_BASE_CLASSES,
  CTA_BUTTON_GLOW_CLASS,
  CTA_BUTTON_PRIMARY_CLASSES,
} from "@/app/components/UI/ctaButtonStyles.js";

function formatDate(value) {
  if (!value) return "Not available";

  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return "Recently updated";
  }
}

const statusStyles = {
  pending:
    "border-[#D8C99A] bg-[#FAF6E9] text-[#88713A] dark:border-[#594D2E] dark:bg-[#282313] dark:text-[#D8C58C] workspace-status-pending",
  approved:
    "border-[#BDD2A8] bg-[#F0F6E9] text-[#52723A] dark:border-[#405638] dark:bg-[#182516] dark:text-[#B9D69A] workspace-status-approved",
  rejected:
    "border-[#E5C7C2] bg-[#FBF0EE] text-[#9E5D54] dark:border-[#573A35] dark:bg-[#271815] dark:text-[#DCA49B] workspace-status-rejected",
  withdrawn:
    "border-editor-border bg-editor-surface text-editor-text-muted dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text-muted",
};

function getStatusDescription(status, attributionConsent) {
  if (status === "pending") {
    return "Your testimonial is waiting for administrator review. It is not displayed publicly while pending.";
  }

  if (status === "approved" && attributionConsent) {
    return "Your testimonial has been approved and is eligible for public display.";
  }

  if (status === "approved") {
    return "Your testimonial has been approved and is displayed anonymously. Your name and profile photo remain private unless you opt into attribution.";
  }

  if (status === "rejected") {
    return "This submission was not approved. You can edit it and submit it for review again.";
  }

  if (status === "withdrawn") {
    return "You withdrew this submission. It is no longer eligible for public display.";
  }

  return "";
}

export default function TestimonialClient() {
  const router = useRouter();
  const { data: session } = useSession();

  const [item, setItem] = useState(null);
  const [content, setContent] = useState("");
  const [attributionConsent, setAttributionConsent] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const [optimisticItem, setOptimisticItem] = useOptimistic(
    item,
    (currentItem, action) => {
      if (action.type === "pending") {
        return {
          ...(currentItem || {}),
          content: action.content,
          status: "pending",
          updatedAt: new Date().toISOString(),
        };
      }

      if (action.type === "withdrawn") {
        return {
          ...(currentItem || {}),
          status: "withdrawn",
          withdrawnAt: new Date().toISOString(),
        };
      }

      return currentItem;
    },
  );

  const [isPending, startTransition] = useTransition();

  const loadTestimonial = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/testimonials/me", {
        cache: "no-store",
      });

      if (response.status === 401) {
        router.replace("/?auth=login&callbackUrl=%2Fsettings%2Ftestimonial");
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Your testimonial could not be loaded.",
        );
      }

      const record = result.item || null;

      setItem(record);
      setContent(record?.status !== "withdrawn" ? record?.content || "" : "");
      setAttributionConsent(
        record?.status !== "withdrawn" && record?.attributionConsent === true,
      );
      setName(
        record?.status !== "withdrawn"
          ? record?.attribution?.name || session?.user?.name || ""
          : session?.user?.name || "",
      );
      setRole(
        record?.status !== "withdrawn" ? record?.attribution?.role || "" : "",
      );
      setCompany(
        record?.status !== "withdrawn"
          ? record?.attribution?.company || ""
          : "",
      );
    } catch (loadError) {
      setError(loadError?.message || "Your testimonial could not be loaded.");
    } finally {
      setIsLoading(false);
    }
  }, [router, session?.user?.name]);

  useEffect(() => {
    loadTestimonial();
  }, [loadTestimonial]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    setFeedback("");

    const trimmedContent = content.trim();

    if (trimmedContent.length < 20 || trimmedContent.length > 1200) {
      setError(
        "Your testimonial must contain between 20 and 1,200 characters.",
      );
      return;
    }

    const hasActiveTestimonial = item && item.status !== "withdrawn";
    const endpoint = hasActiveTestimonial
      ? `/api/testimonials/${encodeURIComponent(item.id)}`
      : "/api/testimonials";

    const method = hasActiveTestimonial ? "PATCH" : "POST";

    const payload = {
      content: trimmedContent,
      attributionConsent,
      attribution: {
        name,
        avatarUrl: session?.user?.image || "",
        role,
        company,
      },
    };

    startTransition(async () => {
      setOptimisticItem({ type: "pending", content: trimmedContent });

      try {
        const response = await fetch(endpoint, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || "Your testimonial could not be saved.",
          );
        }

        setItem(result.item);
        setContent(result.item.content);
        setAttributionConsent(result.item.attributionConsent === true);
        setFeedback(
          result.message || "Your testimonial was submitted for review.",
        );
      } catch (submitError) {
        setError(
          submitError?.message || "Your testimonial could not be saved.",
        );
      }
    });
  };

  const handleWithdraw = () => {
    if (!item || item.status === "withdrawn") return;

    const confirmed = window.confirm(
      "Withdraw your testimonial? It will no longer be eligible for public display.",
    );

    if (!confirmed) return;

    setError("");
    setFeedback("");

    startTransition(async () => {
      setOptimisticItem({ type: "withdrawn" });

      try {
        const response = await fetch(
          `/api/testimonials/${encodeURIComponent(item.id)}`,
          { method: "DELETE" },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || "Your testimonial could not be withdrawn.",
          );
        }

        setItem((currentItem) => ({
          ...currentItem,
          status: "withdrawn",
          withdrawnAt: new Date().toISOString(),
        }));
        setContent("");
        setAttributionConsent(false);
        setRole("");
        setCompany("");
        setFeedback(result.message || "Your testimonial has been withdrawn.");
      } catch (withdrawError) {
        setError(
          withdrawError?.message || "Your testimonial could not be withdrawn.",
        );
      }
    });
  };

  const currentStatus = optimisticItem?.status;
  const hasActiveTestimonial = item && item.status !== "withdrawn";
  const canWithdraw = hasActiveTestimonial && !isPending;

  return (
    <main className="workspace-page min-h-[calc(100vh-64px)] bg-background px-3 pb-16 pt-8 transition-colors duration-300 dark:bg-dark-background sm:px-5 sm:pt-10">
      <div className="mx-auto w-full max-w-[900px]">
        <div className="mb-7">
<AnimatedBreadcrumbs
          className="mb-5"
          items={[
              { href: "/tool", label: "Workspace", Icon: LayersIcon },
              { href: "/settings/accounts", label: "Account", Icon: SettingsIcon },
              { label: "Community", Icon: MessageSquareIcon, active: true },
            ]}
        />

          <h1 className="mt-2 text-[27px] font-semibold tracking-[-0.045em] text-[#20261E] dark:text-[#EDF2E9]">
            Share your experience
          </h1>

          <p className="mt-2 max-w-xl text-[12px] leading-5 text-[#788273] dark:text-[#9DA997]">
            Tell us how ClassFuse fits into your workflow. Every submission is
            reviewed before it can appear on the public homepage.
          </p>
        </div>

        {error && (
          <output
            aria-live="polite"
            className="mb-4 block rounded-lg border border-[#E8CFCB] bg-[#FBF1EF] px-3 py-2.5 text-[11px] leading-5 text-[#A04D42] dark:border-[#57342F] dark:bg-[#261714] dark:text-[#E2A49B]"
          >
            {error}
          </output>
        )}

        {feedback && (
          <output
            aria-live="polite"
            className="mb-4 flex items-center gap-2 rounded-lg border border-[#CFE0C6] bg-[#F0F7EB] px-3 py-2.5 text-[11px] leading-5 text-[#49663C] dark:border-[#365336] dark:bg-[#162216] dark:text-[#B9D5A8] workspace-feedback-success"
          >
            <FiCheck aria-hidden="true" className="shrink-0" />
            {feedback}
          </output>
        )}

        {isLoading
          ? <div className="h-[420px] animate-pulse rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor" />
          : <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_270px]">
              <section className="overflow-hidden rounded-xl border border-editor-border bg-editor dark:border-dark-editor-border dark:bg-dark-editor">
                <div className="border-b border-editor-border bg-editor-surface px-4 py-3.5 dark:border-dark-editor-border dark:bg-dark-editor-surface sm:px-5">
                  <div className="flex items-center gap-2">
                    <FiMessageSquare className="text-[14px] text-editor-text-muted dark:text-dark-editor-text-muted" />
                    <h2 className="text-[12px] font-semibold text-editor-text dark:text-dark-editor-text">
                      Your testimonial
                    </h2>
                  </div>
                  <p className="mt-1 text-[10px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                    {hasActiveTestimonial
                      ? "You can update your submission at any time. Changes return to review."
                      : "Your feedback will be submitted privately for review."}
                  </p>
                </div>

                {currentStatus && (
                  <div className="border-b border-editor-border px-4 py-3 dark:border-dark-editor-border sm:px-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] ${statusStyles[currentStatus] || statusStyles.pending}`}
                      >
                        {currentStatus === "pending" && (
                          <FiClock aria-hidden="true" />
                        )}
                        {currentStatus === "approved" && (
                          <FiCheck aria-hidden="true" />
                        )}
                        {currentStatus}
                      </span>

                      <span className="text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                        Updated {formatDate(optimisticItem?.updatedAt)}
                      </span>
                    </div>

                    <p className="mt-2 text-[10.5px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                      {getStatusDescription(currentStatus, attributionConsent)}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <label
                        htmlFor="testimonial-content"
                        className="text-[11px] font-semibold text-editor-text dark:text-dark-editor-text"
                      >
                        What has your experience been like?
                      </label>
                      <span className="font-mono text-[9px] tabular-nums text-editor-text-muted dark:text-dark-editor-text-muted">
                        {content.length}/1200
                      </span>
                    </div>

                    <textarea
                      id="testimonial-content"
                      value={content}
                      onChange={(event) => setContent(event.target.value)}
                      minLength={20}
                      maxLength={1200}
                      rows={7}
                      required
                      placeholder="Share what you use ClassFuse for and how it helps your workflow..."
                      className="w-full resize-y rounded-lg border border-editor-border bg-editor-surface px-3.5 py-3 font-mono text-[11px] leading-[1.8] text-editor-text outline-none transition-colors placeholder:text-editor-text-muted/60 focus:border-[#9FB878] focus:ring-2 focus:ring-[#AFC48B]/15 dark:border-dark-editor-border dark:bg-dark-editor-surface dark:text-dark-editor-text dark:placeholder:text-dark-editor-text-muted/60 dark:focus:border-[#708D59]"
                    />

                    <p className="mt-1.5 text-[9px] text-editor-text-muted dark:text-dark-editor-text-muted">
                      Keep it genuine. Minimum 20 characters, maximum 1,200.
                    </p>
                  </div>

                  <div className="rounded-lg border border-editor-border bg-editor-surface-subtle p-3.5 dark:border-dark-editor-border dark:bg-dark-editor-surface-subtle">
                    <label className="flex cursor-pointer items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={attributionConsent}
                        onChange={(event) =>
                          setAttributionConsent(event.target.checked)
                        }
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#8DAF46]"
                      />
                      <span className="text-[10.5px] leading-5 text-editor-text dark:text-dark-editor-text">
                        I give ClassFuse permission to display my selected
                        attribution details alongside my testimonial if it is
                        approved.
                      </span>
                    </label>

                    {attributionConsent && (
                      <div className="mt-3 grid gap-3 border-t border-editor-border pt-3 dark:border-dark-editor-border sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="testimonial-name"
                            className="mb-1.5 block text-[10px] font-medium text-editor-text-muted dark:text-dark-editor-text-muted"
                          >
                            Public name
                          </label>
                          <input
                            id="testimonial-name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            maxLength={80}
                            placeholder="Your name"
                            className="h-9 w-full rounded-md border border-editor-border bg-editor px-3 text-[11px] text-editor-text outline-none transition-colors focus:border-[#9FB878] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text dark:focus:border-[#708D59]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="testimonial-role"
                            className="mb-1.5 block text-[10px] font-medium text-editor-text-muted dark:text-dark-editor-text-muted"
                          >
                            Role <span className="font-normal">(optional)</span>
                          </label>
                          <input
                            id="testimonial-role"
                            value={role}
                            onChange={(event) => setRole(event.target.value)}
                            maxLength={80}
                            placeholder="Frontend Developer"
                            className="h-9 w-full rounded-md border border-editor-border bg-editor px-3 text-[11px] text-editor-text outline-none transition-colors focus:border-[#9FB878] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text dark:focus:border-[#708D59]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="testimonial-company"
                            className="mb-1.5 block text-[10px] font-medium text-editor-text-muted dark:text-dark-editor-text-muted"
                          >
                            Company{" "}
                            <span className="font-normal">(optional)</span>
                          </label>
                          <input
                            id="testimonial-company"
                            value={company}
                            onChange={(event) => setCompany(event.target.value)}
                            maxLength={80}
                            placeholder="Company or organization"
                            className="h-9 w-full rounded-md border border-editor-border bg-editor px-3 text-[11px] text-editor-text outline-none transition-colors focus:border-[#9FB878] dark:border-dark-editor-border dark:bg-dark-editor dark:text-dark-editor-text dark:focus:border-[#708D59]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      disabled={
                        isPending ||
                        content.trim().length < 20 ||
                        content.trim().length > 1200
                      }
                      className={`${CTA_BUTTON_BASE_CLASSES} h-9 px-3.5 text-[10.5px] ${CTA_BUTTON_PRIMARY_CLASSES} disabled:cursor-not-allowed disabled:opacity-50`}
                    >
                      <span
                        aria-hidden="true"
                        className={CTA_BUTTON_GLOW_CLASS}
                      />
                      <FiSend aria-hidden="true" className="relative z-10" />
                      <span className="relative z-10">
                        {isPending
                          ? "Saving..."
                          : hasActiveTestimonial
                            ? "Save and resubmit"
                            : "Submit for review"}
                      </span>
                    </button>

                    {canWithdraw && (
                      <button
                        type="button"
                        onClick={handleWithdraw}
                        className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[#E7D1CD] bg-[#FCF5F3] px-3 text-[10.5px] font-medium text-[#9D5B51] transition-colors hover:border-[#D9B8B2] hover:bg-[#F9ECE9] dark:border-[#553B37] dark:bg-[#251917] dark:text-[#DCA39A] dark:hover:border-[#72504A] workspace-action-danger"
                      >
                        <FiTrash2 aria-hidden="true" />
                        Withdraw
                      </button>
                    )}
                  </div>
                </form>
              </section>

              <aside className="h-fit rounded-xl border border-editor-border bg-editor-surface p-4 dark:border-dark-editor-border dark:bg-dark-editor-surface">
                <div className="flex items-center gap-2 text-editor-text dark:text-dark-editor-text">
                  <FiShield aria-hidden="true" className="text-[14px]" />
                  <h2 className="text-[11px] font-semibold">
                    Review and privacy
                  </h2>
                </div>

                <div className="mt-3 space-y-3 text-[10.5px] leading-5 text-editor-text-muted dark:text-dark-editor-text-muted">
                  <p>
                    Your testimonial stays private until an administrator
                    approves it. Approved feedback can appear on the public
                    homepage.
                  </p>
                  <p>
                    Editing an approved testimonial sends it back into pending
                    review. The previous approval does not carry over.
                  </p>
                  <p>
                    Your account name and avatar remain private unless you
                    explicitly check the attribution consent box.
                  </p>
                  <p>
                    You can withdraw your testimonial at any time. Withdrawn
                    submissions are removed from public eligibility.
                  </p>
                </div>

                <div className="mt-4 flex items-start gap-2 border-t border-editor-border pt-3 text-[9.5px] leading-5 text-editor-text-muted dark:border-dark-editor-border dark:text-dark-editor-text-muted">
                  <FiCheck
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-editor-success dark:text-dark-editor-success"
                  />
                  You remain in control of your own submission.
                </div>
              </aside>
            </div>}
      </div>
    </main>
  );
}
