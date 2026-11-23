"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { MessageSquareIcon, XIcon } from "@animateicons/react/lucide";

const PROMPT_DELAY_MS = 15_000;
const STORAGE_PREFIX = "classfuse:feedback-invite:v1";

function getStorageValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setStorageValue(key) {
  try {
    window.localStorage.setItem(key, "shown");
  } catch {
    // The prompt still works for this session when browser storage is blocked.
  }
}

export default function FeedbackPrompt() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const identity = session?.user?.id || session?.user?.email || "";
  const storageKey = identity
    ? `${STORAGE_PREFIX}:${encodeURIComponent(String(identity))}`
    : "";

  const [eligible, setEligible] = useState(false);
  const [visible, setVisible] = useState(false);
  const messageIconRef = useRef(null);
  const closeIconRef = useRef(null);
  const [closeInteracting, setCloseInteracting] = useState(false);

  const isFeedbackPage =
    pathname === "/settings/testimonial" ||
    pathname?.startsWith("/settings/testimonial/");
  const isEligibleSurface =
    pathname === "/" || pathname === "/tool" || pathname === "/history";

  useEffect(() => {
    if (!storageKey || !isFeedbackPage) return;

    // A direct visit to the testimonial flow is already an explicit feedback
    // action, so don't show the invitation later in the same account session.
    setStorageValue(storageKey);
    setVisible(false);
  }, [isFeedbackPage, storageKey]);

  useEffect(() => {
    setEligible(false);
    setVisible(false);

    if (
      status !== "authenticated" ||
      !identity
    ) {
      return undefined;
    }

    if (getStorageValue(storageKey)) {
      return undefined;
    }

    const controller = new AbortController();

    const checkFeedbackEligibility = async () => {
      try {
        const response = await fetch("/api/testimonials/me", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) return;

        const result = await response.json();
        if (controller.signal.aborted) return;

        const hasActiveSubmission =
          result.item && result.item.status !== "withdrawn";

        setEligible(!hasActiveSubmission);
      } catch (error) {
        if (error?.name !== "AbortError") {
          // Fail closed: don't show a submit prompt when submission status
          // could not be confirmed.
          setEligible(false);
        }
      }
    };

    checkFeedbackEligibility();

    return () => controller.abort();
  }, [identity, session?.user?.role, status, storageKey]);

  useEffect(() => {
    if (
      !eligible ||
      status !== "authenticated" ||
      !storageKey ||
      !isEligibleSurface ||
      isFeedbackPage
    ) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      if (getStorageValue(storageKey)) return;

      setStorageValue(storageKey);
      setVisible(true);
    }, PROMPT_DELAY_MS);

    return () => window.clearTimeout(timerId);
  }, [
    eligible,
    isEligibleSurface,
    isFeedbackPage,
    pathname,
    status,
    storageKey,
  ]);

  useEffect(() => {
    if (visible) {
      messageIconRef.current?.startAnimation();
    }
  }, [visible]);

  useEffect(() => {
    const icon = closeIconRef.current;
    if (!icon) return;

    if (closeInteracting) icon.startAnimation();
    else icon.stopAnimation();
  }, [closeInteracting]);

  const dismissPrompt = () => {
    if (storageKey) setStorageValue(storageKey);
    setVisible(false);
  };

  const openFeedbackPage = () => {
    dismissPrompt();
    router.push("/settings/testimonial");
  };

  const motionState = reduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.12 },
      }
    : {
        initial: { opacity: 0, x: 18, y: 14, scale: 0.98 },
        animate: { opacity: 1, x: 0, y: 0, scale: 1 },
        exit: { opacity: 0, x: 18, y: 8, scale: 0.98 },
        transition: {
          type: "spring",
          stiffness: 360,
          damping: 30,
          mass: 0.8,
        },
      };

  return (
    <AnimatePresence initial={false}>
      {visible && isEligibleSurface && !isFeedbackPage && (
        <motion.aside
          key={storageKey}
          {...motionState}
          className="pointer-events-none fixed bottom-4 right-3 z-[70] w-[min(370px,calc(100vw-24px))] sm:bottom-6 sm:right-6"
        >
          <section
            aria-labelledby="classfuse-feedback-prompt-title"
            className="pointer-events-auto relative isolate overflow-hidden rounded-xl border border-[#D7E3CC] bg-[#FBFDF9] p-4 shadow-[0_16px_46px_rgba(25,42,20,0.16)] dark:border-[#344A31] dark:bg-[#121912] dark:shadow-[0_18px_52px_rgba(0,0,0,0.46)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#AFCB83] to-transparent opacity-80 dark:via-[#66894D]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-16 size-36 rounded-full bg-[#DCEBCB]/60 blur-3xl dark:bg-[#304A27]/30"
            />

            <div className="relative flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#D5E2C9] bg-[#EEF5E7] text-[#54752E] dark:border-[#344A31] dark:bg-[#1C2819] dark:text-[#C4E39A]">
                <MessageSquareIcon
                  ref={messageIconRef}
                  size={17}
                  duration={0.85}
                  aria-hidden="true"
                />
              </span>

              <div className="min-w-0 flex-1 pt-0.5">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#71845F] dark:text-[#9BAD8A]">
                  A quick request
                </p>
                <h2
                  id="classfuse-feedback-prompt-title"
                  className="mt-1 text-[13px] font-semibold tracking-[-0.02em] text-[#293326] dark:text-[#E6EEE1]"
                >
                  How’s ClassFuse working for you?
                </h2>
                <p className="mt-1.5 text-[10.5px] leading-[1.65] text-[#687363] dark:text-[#A5B09F]">
                  Share a quick note. We review every submission, and public
                  attribution is always optional.
                </p>
              </div>

              <button
                type="button"
                onClick={dismissPrompt}
                onMouseEnter={() => setCloseInteracting(true)}
                onMouseLeave={() => setCloseInteracting(false)}
                onFocus={() => setCloseInteracting(true)}
                onBlur={() => setCloseInteracting(false)}
                aria-label="Dismiss feedback invitation"
                className="relative -mr-1 -mt-1 flex size-7 shrink-0 items-center justify-center rounded-md text-[#879181] transition-colors hover:bg-[#EEF3E9] hover:text-[#465F2D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AFC48B]/50 dark:text-[#899684] dark:hover:bg-[#202A20] dark:hover:text-[#C4E39A] motion-reduce:transition-none"
              >
                <XIcon
                  ref={closeIconRef}
                  size={14}
                  duration={0.75}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="relative mt-4 flex items-center justify-end gap-2 border-t border-[#E7EDE1] pt-3 dark:border-[#293629]">
              <button
                type="button"
                onClick={dismissPrompt}
                className="inline-flex h-8 items-center justify-center rounded-lg px-3 text-[10px] font-medium text-[#788273] transition-colors hover:bg-[#F0F4EC] hover:text-[#465F2D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AFC48B]/50 dark:text-[#A0AB99] dark:hover:bg-[#202A20] dark:hover:text-[#D4E5C0] motion-reduce:transition-none"
              >
                Not now
              </button>
              <button
                type="button"
                onClick={openFeedbackPage}
                className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-[#AFC48B] bg-[#EAF2DF] px-3 text-[10px] font-semibold text-[#405A2C] transition-colors hover:border-[#91AD68] hover:bg-[#DFEBCF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AFC48B]/50 dark:border-[#526940] dark:bg-[#24331F] dark:text-[#C6DDA8] dark:hover:border-[#6B8954] dark:hover:bg-[#2A3B23] motion-reduce:transition-none"
              >
                Share feedback
              </button>
            </div>
          </section>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
