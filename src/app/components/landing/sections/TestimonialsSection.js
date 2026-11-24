"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useState } from "react";
import SectionTitle from "../../presentation/SectionTitle";

const EASE = [0.22, 1, 0.36, 1];
const SPRING = { stiffness: 220, damping: 26, mass: 0.55 };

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
    <motion.svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="size-[18px]"
      whileHover={{ x: isNext ? 2 : -2 }}
      transition={{ duration: 0.18, ease: EASE }}
    >
      <path
        d={isNext ? "M3.5 10h12m-5-5 5 5-5 5" : "M16.5 10h-12m5-5-5 5 5 5"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

function TestimonialCard({
  item,
  index,
  total,
  reduceMotion,
  direction,
  isFinePointer,
  onNavigate,
}) {
  const name = item.name || "ClassFuse user";
  const attribution = [item.role, item.company].filter(Boolean).join(" · ");

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [1.35, -1.35]),
    SPRING,
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-1.6, 1.6]),
    SPRING,
  );
  const spotlightBackground = useMotionValue(
    "radial-gradient(circle 340px at 50% 50%, var(--testimonial-spot) 0%, var(--testimonial-spot-soft) 30%, transparent 74%)",
  );
  const [spotlightVisible, setSpotlightVisible] = useState(false);

  const handlePointerMove = (event) => {
    if (!isFinePointer || reduceMotion || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = Math.min(Math.max(event.clientX - rect.left, 0), rect.width);
    const y = Math.min(Math.max(event.clientY - rect.top, 0), rect.height);

    pointerX.set(x / rect.width - 0.5);
    pointerY.set(y / rect.height - 0.5);
    spotlightBackground.set(
      "radial-gradient(circle 340px at " +
        x +
        "px " +
        y +
        "px, var(--testimonial-spot) 0%, var(--testimonial-spot-soft) 30%, transparent 74%)",
    );
  };

  const handlePointerEnter = (event) => {
    if (!isFinePointer || reduceMotion || event.pointerType === "touch") return;
    setSpotlightVisible(true);
  };

  const resetPointer = () => {
    setSpotlightVisible(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleDragEnd = (_, info) => {
    const movedBy = Math.abs(info.offset.x);
    const velocity = Math.abs(info.velocity.x);
    if (movedBy > 68 || velocity > 520) {
      const movement = movedBy > 68 ? info.offset.x : info.velocity.x;
      onNavigate(movement < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onNavigate(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onNavigate(1);
    }
  };

  const cardVariants = {
    enter: (moveDirection) =>
      reduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: moveDirection * 30,
            y: 8,
            filter: "blur(4px)",
          },
    center: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
    },
    exit: (moveDirection) =>
      reduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            x: moveDirection * -24,
            y: -3,
            filter: "blur(3px)",
          },
  };

  return (
    <motion.article
      role="group"
      aria-roledescription="slide"
      aria-label={"Testimonial " + (index + 1) + " of " + total}
      tabIndex={total > 1 ? 0 : undefined}
      onKeyDown={total > 1 ? handleKeyDown : undefined}
      custom={direction}
      variants={cardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        duration: reduceMotion ? 0.14 : 0.42,
        ease: EASE,
      }}
      drag={total > 1 && !reduceMotion ? "x" : false}
      dragDirectionLock
      dragElastic={0.08}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
      whileHover={isFinePointer && !reduceMotion ? { y: -2 } : undefined}
      style={{
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        transformPerspective: 1200,
      }}
      className={
        "relative isolate min-h-[330px] overflow-hidden touch-pan-y cursor-grab select-none rounded-[12px] border bg-surface-subtle/65 p-5 transition-[border-color,background-color] duration-300 active:cursor-grabbing sm:min-h-[360px] sm:p-7 lg:p-9 " +
        "[--testimonial-spot:rgba(48,108,39,0.27)] [--testimonial-spot-soft:rgba(48,108,39,0.11)] " +
        "dark:bg-[#080a08]/85 dark:backdrop-blur-xl dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.035),0_18px_55px_rgba(0,0,0,0.22)] " +
        "dark:[--testimonial-spot:rgba(174,210,34,0.40)] dark:[--testimonial-spot-soft:rgba(174,210,34,0.16)] " +
        (spotlightVisible
          ? "border-brand-green/45 dark:border-brand-lime/40"
          : "border-border dark:border-dark-border")
      }
    >
      <motion.div
        aria-hidden="true"
        style={{
          background: spotlightBackground,
          mixBlendMode: "screen",
        }}
        animate={{ opacity: spotlightVisible ? 1 : 0 }}
        transition={{ duration: 0.2, ease: EASE }}
        className="pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-linear-to-r from-transparent via-brand-green/65 to-transparent dark:via-brand-lime/60"
      />
      <div className="relative z-10 flex min-h-[288px] flex-col sm:min-h-[314px]">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-foreground-subtle dark:text-dark-foreground-subtle">
            COMMUNITY NOTE
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.13em] text-brand-text-green dark:text-brand-lime">
            <span className="size-1.5 rounded-full bg-brand-green dark:bg-brand-lime" />
            PUBLISHED
          </span>
        </div>

        <div className="mt-8 flex flex-1 items-start gap-3 sm:mt-9 sm:gap-5">
          <motion.span
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.82, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.36,
              delay: reduceMotion ? 0 : 0.06,
              ease: EASE,
            }}
            className="hidden shrink-0 font-serif text-[44px] leading-[0.8] text-brand-green/75 dark:text-brand-lime/70 sm:block"
          >
            “
          </motion.span>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.38,
              delay: reduceMotion ? 0 : 0.04,
              ease: EASE,
            }}
            className="max-w-[900px] text-pretty text-[clamp(1.2rem,2.2vw,1.9rem)] font-medium leading-[1.42] tracking-[-0.035em] text-foreground dark:text-dark-foreground sm:leading-[1.38]"
          >
            {item.content}
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.32,
            delay: reduceMotion ? 0 : 0.12,
            ease: EASE,
          }}
          className="mt-8 flex items-center justify-between gap-4 border-t border-border/90 pt-5 dark:border-dark-border/90 sm:mt-9"
        >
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
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-brand-green/25 bg-brand-green/[0.08] font-mono text-[11px] font-semibold text-brand-text-green dark:border-brand-lime/25 dark:bg-brand-lime/[0.07] dark:text-brand-lime">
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
          <span className="hidden shrink-0 text-right font-mono text-[8px] uppercase leading-4 tracking-[0.13em] text-foreground-subtle dark:text-dark-foreground-subtle sm:block">
            PUBLISHED WITH
            <br />
            PERMISSION
          </span>
        </motion.div>
      </div>
    </motion.article>
  );
}

export default function TestimonialsSection() {
  const [items, setItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [headingSpotVisible, setHeadingSpotVisible] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  const headingPointerX = useMotionValue(0);
  const headingPointerY = useMotionValue(0);
  const headingSpotlight = useMotionValue(
    "radial-gradient(220px circle at 50% 50%, var(--testimonial-heading-spot), transparent 74%)",
  );
  const headingOffsetX = useSpring(
    useTransform(headingPointerX, [-0.5, 0.5], [-2.2, 2.2]),
    SPRING,
  );
  const headingOffsetY = useSpring(
    useTransform(headingPointerY, [-0.5, 0.5], [-1.5, 1.5]),
    SPRING,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerCapability = () => setIsFinePointer(mediaQuery.matches);

    updatePointerCapability();
    mediaQuery.addEventListener("change", updatePointerCapability);

    return () => mediaQuery.removeEventListener("change", updatePointerCapability);
  }, []);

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
    (nextIndex, directionHint) => {
      if (!count) return;

      const normalized = ((nextIndex % count) + count) % count;
      if (normalized === activeIndex) return;

      const clockwiseDistance = (normalized - activeIndex + count) % count;
      const nextDirection =
        directionHint === 1 || directionHint === -1
          ? directionHint
          : clockwiseDistance <= count / 2
            ? 1
            : -1;

      setDirection(nextDirection);
      setActiveIndex(normalized);
    },
    [activeIndex, count],
  );

  const handleCardNavigation = useCallback(
    (step) => goTo(activeIndex + step, step),
    [activeIndex, goTo],
  );

  const handleHeadingPointerMove = (event) => {
    if (!isFinePointer || reduceMotion || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = Math.min(Math.max(event.clientX - rect.left, 0), rect.width);
    const y = Math.min(Math.max(event.clientY - rect.top, 0), rect.height);

    headingPointerX.set(x / rect.width - 0.5);
    headingPointerY.set(y / rect.height - 0.5);
    headingSpotlight.set(
      "radial-gradient(220px circle at " +
        x +
        "px " +
        y +
        "px, var(--testimonial-heading-spot), transparent 74%)",
    );
  };

  const handleHeadingPointerEnter = (event) => {
    if (!isFinePointer || reduceMotion || event.pointerType === "touch") return;
    setHeadingSpotVisible(true);
  };

  const resetHeadingPointer = () => {
    setHeadingSpotVisible(false);
    headingPointerX.set(0);
    headingPointerY.set(0);
  };

  if (!isLoaded || count === 0) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden border-t border-border bg-background py-16 dark:border-dark-border dark:bg-dark-background sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-56 top-0 size-[560px] rounded-full bg-brand-lime/[0.04] blur-[150px] dark:bg-brand-lime/[0.025]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-64 bottom-[-28%] size-[460px] rounded-full bg-brand-green/[0.025] blur-[150px] dark:bg-brand-green/[0.025]"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <SectionTitle title="Community notes" titleNum="07" />
            <div
              onPointerEnter={handleHeadingPointerEnter}
              onPointerMove={handleHeadingPointerMove}
              onPointerLeave={resetHeadingPointer}
              onPointerCancel={resetHeadingPointer}
              className="relative isolate mt-6 max-w-[660px] [--testimonial-heading-spot:rgba(48,108,39,0.16)] dark:[--testimonial-heading-spot:rgba(174,210,34,0.17)]"
            >
              <motion.div
                aria-hidden="true"
                style={{ background: headingSpotlight }}
                animate={{ opacity: headingSpotVisible ? 1 : 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="pointer-events-none absolute -inset-x-5 -inset-y-4 z-0 rounded-[18px]"
              />
              <motion.h2
                id="testimonials-heading"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE }}
                className="relative z-10 text-[clamp(2.35rem,4.2vw,4.2rem)] font-semibold leading-[0.99] tracking-[-0.06em] text-foreground dark:text-dark-foreground"
              >
                A clearer flow,
                <motion.span
                  style={{
                    x: reduceMotion ? 0 : headingOffsetX,
                    y: reduceMotion ? 0 : headingOffsetY,
                  }}
                  className="block text-foreground-muted dark:text-dark-foreground-muted"
                >
                  in developers’ words.
                </motion.span>
              </motion.h2>
            </div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: reduceMotion ? 0 : 0.48,
              delay: reduceMotion ? 0 : 0.07,
              ease: EASE,
            }}
            className="flex flex-col items-start justify-between gap-4 lg:items-end lg:pb-1"
          >
            <p className="max-w-[470px] text-[13px] leading-[1.9] text-foreground-muted dark:text-dark-foreground-muted sm:text-[14px] lg:text-right">
              First-hand notes from developers who have shared how ClassFuse fits into their component workflow.
            </p>
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-foreground-subtle dark:text-dark-foreground-subtle">
              PUBLISHED <span className="px-1 text-brand-green dark:text-brand-lime">/</span> WITH PERMISSION
            </span>
          </motion.div>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Community testimonials"
          className="mx-auto mt-9 max-w-[1240px] lg:mt-11"
        >
          <div className="relative">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <TestimonialCard
                key={activeItem.id}
                item={activeItem}
                index={activeIndex}
                total={count}
                reduceMotion={reduceMotion}
                direction={direction}
                isFinePointer={isFinePointer}
                onNavigate={handleCardNavigation}
              />
            </AnimatePresence>
          </div>

          {canNavigate && (
            <div className="mt-5 flex items-center justify-between gap-3 sm:mt-6 sm:gap-5">
              <motion.button
                type="button"
                onClick={() => goTo(activeIndex - 1, -1)}
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.16, ease: EASE }}
                aria-label="Previous testimonial"
                className="group flex size-10 shrink-0 items-center justify-center rounded-[8px] border border-border bg-surface-subtle/55 text-foreground transition-[border-color,background-color,color] duration-200 hover:border-brand-green/45 hover:bg-brand-green/[0.06] dark:border-dark-border dark:bg-dark-surface-subtle/35 dark:text-dark-foreground dark:hover:border-brand-lime/40 dark:hover:bg-brand-lime/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70 sm:size-11"
              >
                <ArrowIcon direction="previous" />
              </motion.button>

              <div className="flex min-w-0 flex-1 items-center justify-center gap-3 sm:gap-5">
                <span
                  aria-live="polite"
                  className="shrink-0 font-mono text-[10px] tabular-nums text-foreground-muted dark:text-dark-foreground-muted"
                >
                  <span className="font-semibold text-foreground dark:text-dark-foreground">
                    {String(activeIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="px-1.5 opacity-40">/</span>
                  {String(count).padStart(2, "0")}
                </span>

                <div
                  role="group"
                  aria-label="Choose testimonial"
                  className="flex min-w-0 max-w-full items-center gap-1 overflow-x-auto py-1"
                >
                  {items.map((item, index) => {
                    const isActive = index === activeIndex;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goTo(index)}
                        aria-label={"Show testimonial " + (index + 1) + " of " + count}
                        aria-current={isActive ? "step" : undefined}
                        className="group flex h-7 shrink-0 items-center justify-center rounded-[6px] px-1 outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70"
                      >
                        <motion.span
                          initial={false}
                          animate={{
                            width: isActive ? 30 : 10,
                            opacity: isActive ? 1 : 0.78,
                          }}
                          transition={{
                            width: { type: "spring", stiffness: 420, damping: 32 },
                            opacity: { duration: 0.2 },
                          }}
                          className={
                            "block h-[3px] rounded-full transition-colors duration-200 " +
                            (isActive
                              ? "bg-brand-green dark:bg-brand-lime"
                              : "bg-border group-hover:bg-foreground-subtle dark:bg-dark-border dark:group-hover:bg-dark-foreground-subtle")
                          }
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.button
                type="button"
                onClick={() => goTo(activeIndex + 1, 1)}
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.16, ease: EASE }}
                aria-label="Next testimonial"
                className="group flex size-10 shrink-0 items-center justify-center rounded-[8px] border border-foreground bg-foreground text-background transition-[border-color,background-color,color] duration-200 hover:border-brand-green hover:bg-brand-green hover:text-white dark:border-dark-foreground dark:bg-dark-foreground dark:text-dark-background dark:hover:border-brand-lime dark:hover:bg-brand-lime dark:hover:text-dark-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70 sm:size-11"
              >
                <ArrowIcon />
              </motion.button>
            </div>
          )}

          <div className="mt-4 flex items-center justify-center gap-2 text-center font-mono text-[8px] uppercase tracking-[0.15em] text-foreground-subtle dark:text-dark-foreground-subtle sm:mt-5">
            {count > 1 ? (
              <>
                <span className="hidden sm:inline">Use arrow keys</span>
                <span className="hidden opacity-40 sm:inline">·</span>
                <span>Swipe or drag to explore</span>
              </>
            ) : (
              <span>Shared by the ClassFuse community</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
