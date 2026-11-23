"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];

function getInitials(name) {
  return (
    name
      ?.trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "CF"
  );
}

function ArrowIcon({ direction = "next" }) {
  const isNext = direction === "next";

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="size-[18px]"
    >
      <motion.path
        d={isNext ? "M3.5 10h12m-5-5 5 5-5 5" : "M16.5 10h-12m5-5-5 5 5 5"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        whileHover={{ x: isNext ? 2 : -2 }}
        transition={{ duration: 0.2, ease: EASE }}
      />
    </svg>
  );
}

function TestimonialCard({ item, index, total, reduceMotion, direction }) {
  const name = item.name || "ClassFuse user";
  const attribution = [item.role, item.company].filter(Boolean).join(" · ");

  return (
    <motion.article
      key={item.id}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, x: direction * 34, y: 8, filter: "blur(5px)" }
      }
      animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      exit={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, x: direction * -28, y: -5, filter: "blur(4px)" }
      }
      transition={{
        duration: reduceMotion ? 0.12 : 0.48,
        ease: EASE,
      }}
      drag={total > 1 && !reduceMotion ? "x" : false}
      dragDirectionLock
      dragElastic={0.12}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 65 || Math.abs(info.velocity.x) > 450) {
          window.dispatchEvent(
            new CustomEvent("classfuse-testimonial-swipe", {
              detail: { direction: info.offset.x < 0 ? 1 : -1 },
            }),
          );
        }
      }}
      className="relative min-h-[290px] cursor-grab touch-pan-y select-none rounded-[12px] border border-border bg-surface-subtle/55 p-5 active:cursor-grabbing dark:border-dark-border dark:bg-dark-surface-subtle/35 sm:min-h-[315px] sm:p-7 lg:p-8"
      aria-label={`Testimonial ${index + 1} of ${total}`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-lime/70 to-transparent" />
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-foreground-subtle dark:text-dark-foreground-subtle">
          DEVELOPER NOTE
        </span>
        <span className="font-mono text-[10px] tabular-nums text-foreground-subtle dark:text-dark-foreground-subtle">
          {String(index + 1).padStart(2, "0")} <span className="px-1 opacity-40">/</span> {String(total).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-5 flex min-h-[125px] items-start gap-4 sm:mt-6 sm:min-h-[140px] sm:gap-5">
        <motion.span
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.7, rotate: -12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.08, ease: EASE }}
          className="hidden shrink-0 font-serif text-[76px] leading-[0.8] text-brand-green/65 dark:text-brand-lime/65 sm:block"
        >
          “
        </motion.span>
        <p className="max-w-[780px] text-pretty text-[clamp(1.15rem,2vw,1.75rem)] font-medium leading-[1.42] tracking-[-0.035em] text-foreground dark:text-dark-foreground sm:leading-[1.38]">
          {item.content}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4 dark:border-dark-border sm:mt-7 sm:pt-5">
        <div className="flex min-w-0 items-center gap-3">
          {item.avatarUrl ? (
            <img
              src={item.avatarUrl}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="size-11 shrink-0 rounded-full border border-border object-cover dark:border-dark-border"
            />
          ) : (
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-brand-green/20 bg-brand-green/[0.07] font-mono text-[11px] font-semibold text-brand-text-green dark:border-brand-lime/20 dark:bg-brand-lime/[0.06] dark:text-brand-lime">
              {getInitials(name)}
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-foreground dark:text-dark-foreground sm:text-[13px]">
              {name}
            </p>
            {attribution && (
              <p className="mt-1 truncate text-[10px] text-foreground-muted dark:text-dark-foreground-muted sm:text-[11px]">
                {attribution}
              </p>
            )}
          </div>
        </div>
        <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-foreground-subtle dark:text-dark-foreground-subtle sm:block">
          VERIFIED SUBMISSION
        </span>
      </div>
    </motion.article>
  );
}

export default function TestimonialsSection() {
  const [items, setItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();

    async function loadTestimonials() {
      try {
        const response = await fetch("/api/testimonials", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const result = await response.json();
        setItems(Array.isArray(result.items) ? result.items : []);
      } catch (error) {
        if (error?.name !== "AbortError") setItems([]);
      } finally {
        if (!controller.signal.aborted) setIsLoaded(true);
      }
    }

    loadTestimonials();
    return () => controller.abort();
  }, []);

  const count = items.length;
  const activeItem = items[activeIndex];
  const canNavigate = count > 1;

  const goTo = useCallback(
    (nextIndex) => {
      if (!count) return;
      const normalized = (nextIndex + count) % count;
      setDirection(normalized >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, count],
  );

  useEffect(() => {
    const handleSwipe = (event) => goTo(activeIndex + event.detail.direction);
    window.addEventListener("classfuse-testimonial-swipe", handleSwipe);
    return () => window.removeEventListener("classfuse-testimonial-swipe", handleSwipe);
  }, [activeIndex, goTo]);

  const progress = useMemo(
    () => (count ? ((activeIndex + 1) / count) * 100 : 0),
    [activeIndex, count],
  );

  if (!isLoaded || count === 0) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-56 top-0 size-[560px] rounded-full bg-brand-lime/[0.035] blur-[150px] dark:bg-brand-lime/[0.025]"
      />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-end lg:gap-16">
          <div>
            <SectionTitle title="Developer feedback" titleNum="07" />
            <motion.h2
              id="testimonials-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: reduceMotion ? 0 : 0.58, ease: EASE }}
              className="mt-6 max-w-[620px] text-[clamp(2.35rem,4.2vw,4.2rem)] font-semibold leading-[0.99] tracking-[-0.06em] text-foreground dark:text-dark-foreground"
            >
              A better flow,
              <span className="block text-foreground-muted dark:text-dark-foreground-muted">
                told in their words.
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.08, ease: EASE }}
            className="flex items-end justify-between gap-5 lg:pb-1"
          >
            <p className="max-w-[490px] text-[13px] leading-[1.9] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px]">
              Notes from developers who have shared their experience using ClassFuse in their component workflow.
            </p>
            <span className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground-subtle dark:text-dark-foreground-subtle sm:block">
              REAL FEEDBACK <span className="text-brand-green dark:text-brand-lime">/</span> NO SCRIPT
            </span>
          </motion.div>
        </div>

        <div className="mx-auto mt-8 grid max-w-[1280px] grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_180px] lg:items-stretch lg:gap-8">
          <div className="min-w-0">
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <TestimonialCard
                  key={activeItem.id}
                  item={activeItem}
                  index={activeIndex}
                  total={count}
                  reduceMotion={reduceMotion}
                  direction={direction}
                />
              </AnimatePresence>
            </div>

            {canNavigate && (
              <div className="mt-5 flex items-center gap-4">
                <div className="h-[2px] flex-1 overflow-hidden bg-border dark:bg-dark-border">
                  <motion.div
                    className="h-full origin-left bg-brand-green dark:bg-brand-lime"
                    animate={{ scaleX: progress / 100 }}
                    transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE }}
                  />
                </div>
                <span className="min-w-[48px] text-right font-mono text-[10px] tabular-nums text-foreground-muted dark:text-dark-foreground-muted">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-row items-center justify-between gap-5 border-t border-border pt-5 dark:border-dark-border lg:flex-col lg:items-stretch lg:justify-between lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 dark:lg:border-dark-border">
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-foreground-subtle dark:text-dark-foreground-subtle">
                THE COMMUNITY
              </p>
              <p className="mt-2 text-[13px] font-medium text-foreground dark:text-dark-foreground">
                {count === 1 ? "One shared perspective" : `${count} shared perspectives`}
              </p>
              <p className="mt-1 text-[11px] leading-5 text-foreground-muted dark:text-dark-foreground-muted">
                Every note is published with approval.
              </p>
            </div>

            {canNavigate && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Previous testimonial"
                  className="group flex size-11 items-center justify-center rounded-[8px] border border-border text-foreground transition-colors hover:border-brand-green/50 hover:bg-brand-green/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green dark:border-dark-border dark:text-dark-foreground dark:hover:border-brand-lime/50 dark:hover:bg-brand-lime/[0.06] dark:focus-visible:ring-brand-lime"
                >
                  <ArrowIcon direction="previous" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Next testimonial"
                  className="group flex size-11 items-center justify-center rounded-[8px] border border-foreground bg-foreground text-background transition-colors hover:bg-brand-green hover:text-white hover:border-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green dark:border-dark-foreground dark:bg-dark-foreground dark:text-dark-background dark:hover:border-brand-lime dark:hover:bg-brand-lime dark:hover:text-dark-background dark:focus-visible:ring-brand-lime"
                >
                  <ArrowIcon />
                </button>
              </div>
            )}
          </div>
        </div>

        {canNavigate && (
          <div className="mt-8 flex flex-wrap items-center gap-2" aria-label="Choose testimonial">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className="group flex h-8 items-center rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green dark:focus-visible:ring-brand-lime"
              >
                <span
                  className={
                    "h-[3px] transition-[width,background-color] duration-300 " +
                    (index === activeIndex
                      ? "w-9 bg-brand-green dark:bg-brand-lime"
                      : "w-4 bg-border group-hover:bg-foreground-subtle dark:bg-dark-border dark:group-hover:bg-dark-foreground-subtle")
                  }
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
