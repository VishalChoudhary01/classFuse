"use client";

import Matter from "matter-js";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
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
  isFinePointer,
  isActive,
  fallOnActive,
  onActivate,
}) {
  const name = item.name || "ClassFuse user";
  const message = String(item.content || "");
  const messageParts = message.match(/^(\s*)(\S)([\s\S]*)$/);
  const attribution = [item.role, item.company].filter(Boolean).join(" · ");

  const cardRef = useRef(null);
  const physicsRotate = useMotionValue(0);
  const weightedRotate = useSpring(physicsRotate, {
    stiffness: 118,
    damping: 18,
    mass: 0.9,
  });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], isActive ? [5.2, -5.2] : [0, 0]),
    { stiffness: 190, damping: 24, mass: 0.62 },
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], isActive ? [-7.5, 7.5] : [0, 0]),
    { stiffness: 190, damping: 24, mass: 0.62 },
  );

  useEffect(() => {
    // The first card stays level on page load. Whenever navigation activates
    // a different card, let its layout transition finish before it tips right.
    if (!isActive || !fallOnActive || reduceMotion) {
      physicsRotate.set(0);
      return undefined;
    }

    const element = cardRef.current;
    if (!element) return undefined;

    let animationFrame = 0;
    let startTimer = 0;
    let engine;

    const startPhysics = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;

      const { Bodies, Body, Composite, Constraint, Engine } = Matter;
      engine = Engine.create({ enableSleeping: true });
      engine.gravity.x = 0;
      engine.gravity.y = 1;
      engine.gravity.scale = 0.012;
      engine.positionIterations = 8;
      engine.velocityIterations = 6;

      const body = Bodies.rectangle(
        width / 2,
        -height / 2,
        width,
        height,
        {
          density: 0.0012,
          friction: 0.85,
          frictionAir: 0.09,
          restitution: 0,
          slop: 0.01,
        },
      );

      // Keep the lower-left corner anchored and let the card rotate clockwise
      // after it has reached its new active position in the carousel.
      const pivot = Constraint.create({
        pointA: { x: 0, y: 0 },
        bodyB: body,
        pointB: { x: -width / 2, y: height / 2 },
        length: 0,
        stiffness: 1,
        damping: 0.16,
      });

      Composite.add(engine.world, [body, pivot]);
      Body.setAngularVelocity(body, 0.027);

      let frameCount = 0;
      const landingAngle = 0.17;
      const maxFrames = 48;

      const stepPhysics = () => {
        Engine.update(engine, 1000 / 60);
        frameCount += 1;

        const angle = Math.max(0, body.angle);

        if (angle >= landingAngle || frameCount >= maxFrames) {
          Body.setAngle(body, landingAngle);
          Body.setAngularVelocity(body, 0);
          Body.setVelocity(body, { x: 0, y: 0 });
          Body.setStatic(body, true);
          physicsRotate.set((landingAngle * 180) / Math.PI);
          return;
        }

        physicsRotate.set((angle * 180) / Math.PI);
        animationFrame = window.requestAnimationFrame(stepPhysics);
      };

      animationFrame = window.requestAnimationFrame(stepPhysics);
    };

    // Match the carousel's 420ms layout spring before starting the physical tilt.
    startTimer = window.setTimeout(startPhysics, 430);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(animationFrame);
      if (engine) {
        Matter.Composite.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }
      physicsRotate.set(0);
    };
  }, [isActive, fallOnActive, reduceMotion, physicsRotate]);

  // The spotlight follows the pointer through springs instead of snapping
  // between mouse events, while its opacity eases in and out independently.
  const spotlightX = useSpring(0, {
    stiffness: 260,
    damping: 34,
    mass: 0.45,
  });
  const spotlightY = useSpring(0, {
    stiffness: 260,
    damping: 34,
    mass: 0.45,
  });
  const spotlightOpacity = useSpring(0, {
    stiffness: 190,
    damping: 28,
    mass: 0.65,
  });
  const spotlightBackground = useTransform(
    [spotlightX, spotlightY],
    ([x, y]) =>
      `radial-gradient(circle 245px at ${x}px ${y}px, var(--testimonial-spot) 0%, var(--testimonial-spot-soft) 46%, transparent 88%)`,
  );
  const [spotlightVisible, setSpotlightVisible] = useState(false);

  const handlePointerMove = (event) => {
    if (!isFinePointer || reduceMotion || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = Math.min(Math.max(event.clientX - rect.left, 0), rect.width);
    const y = Math.min(Math.max(event.clientY - rect.top, 0), rect.height);

    if (isActive) {
      pointerX.set(x / rect.width - 0.5);
      pointerY.set(y / rect.height - 0.5);
    } else {
      pointerX.set(0);
      pointerY.set(0);
    }
    spotlightX.set(x);
    spotlightY.set(y);
  };

  const handlePointerEnter = (event) => {
    if (!isFinePointer || reduceMotion || event.pointerType === "touch") return;
    setSpotlightVisible(true);
    handlePointerMove(event);
    spotlightOpacity.set(1);
  };

  const resetPointer = () => {
    setSpotlightVisible(false);
    spotlightOpacity.set(0);
    pointerX.set(0);
    pointerY.set(0);
  };



  const activateWithKeyboard = (event) => {
    if (isActive || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    onActivate?.();
  };

  return (
    <motion.article
      ref={cardRef}
      role={isActive ? "group" : "button"}
      aria-roledescription={isActive ? "slide" : undefined}
      aria-label={
        isActive
          ? "Testimonial " + (index + 1) + " of " + total
          : "Show testimonial " + (index + 1) + " of " + total
      }
      aria-pressed={isActive ? undefined : false}
      tabIndex={isActive ? undefined : 0}
      onClick={isActive ? undefined : onActivate}
      onKeyDown={isActive ? undefined : activateWithKeyboard}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
      whileHover={isFinePointer && !reduceMotion ? { y: -2 } : undefined}
      style={{
        rotate: isActive && !reduceMotion ? weightedRotate : 0,
        rotateX: isActive && !reduceMotion ? rotateX : 0,
        rotateY: isActive && !reduceMotion ? rotateY : 0,
        transformOrigin: "0% 100%",
        transformPerspective: 1200,
      }}
      className={
        "relative isolate flex h-full min-h-[258px] flex-col overflow-hidden touch-pan-y select-none rounded-[10px] border bg-surface-subtle/65 p-4 transition-[border-color,background-color] duration-300 sm:min-h-[272px] sm:p-4 xl:min-h-[280px] xl:p-5 " +
        "[--testimonial-spot:rgba(48,108,39,0.20)] [--testimonial-spot-soft:rgba(48,108,39,0.07)] " +
        "dark:bg-[#101310]/90 dark:backdrop-blur-2xl dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.035),0_18px_55px_rgba(0,0,0,0.3)] " +
        "dark:[--testimonial-spot:rgba(174,210,34,0.22)] dark:[--testimonial-spot-soft:rgba(174,210,34,0.075)] " +
        (isActive ? "cursor-default " : "cursor-pointer ") +
        (spotlightVisible
          ? "border-brand-green/40 dark:border-white/15"
          : "border-border dark:border-white/10")
      }
    >
      <motion.div
        aria-hidden="true"
        style={{
          background: spotlightBackground,
          opacity: spotlightOpacity,
          mixBlendMode: "normal",
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-linear-to-r from-transparent via-brand-green/55 to-transparent dark:via-white/10"
      />
      <div className="relative z-10 flex h-full min-h-[230px] flex-col sm:min-h-[244px]">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-foreground-subtle dark:text-dark-foreground-subtle">
            APPROVED COMMUNITY NOTE
          </span>
        </div>

        <div className="mt-6 flex flex-1 items-start gap-3 sm:mt-7 sm:gap-4">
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
            className={
              "max-w-[900px] text-pretty font-medium leading-[1.42] tracking-[-0.035em] text-foreground dark:text-dark-foreground sm:leading-[1.38] " +
              (isActive
                ? "text-[clamp(0.98rem,1.05vw,1.18rem)]"
                : "text-[clamp(0.9rem,0.92vw,1.04rem)]")
            }
          >
            {messageParts ? (
              <>
                {messageParts[1]}
                <motion.span
                  initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.94, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.48,
                    delay: reduceMotion ? 0 : 0.08,
                    ease: EASE,
                  }}
                  className="float-left mr-[0.1em] mt-[0.04em] inline-block origin-bottom font-serif text-[2em] font-medium leading-[0.84] tracking-[-0.06em] text-brand-text-green dark:text-brand-lime/85"
                >
                  {messageParts[2]}
                </motion.span>
                {messageParts[3]}
              </>
            ) : (
              message
            )}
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
          className="mt-6 flex items-center justify-between gap-4 border-t border-border/90 pt-4 dark:border-dark-border/90 sm:mt-7"
        >
          <div className="flex min-w-0 items-center gap-3">
            {item.avatarUrl ? (
              <img
                src={item.avatarUrl}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
                className="size-9 shrink-0 rounded-full border border-border object-cover dark:border-dark-border"
              />
            ) : (
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-brand-green/25 bg-brand-green/[0.08] font-mono text-[10px] font-semibold text-brand-text-green dark:border-brand-lime/25 dark:bg-brand-lime/[0.07] dark:text-brand-lime">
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
  const [fallItemId, setFallItemId] = useState(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const sectionRef = useRef(null);
  const swipeStartRef = useRef(null);
  const suppressClickRef = useRef(false);
  const reduceMotion = Boolean(useReducedMotion());
  const headingPointerX = useMotionValue(0);
  const headingPointerY = useMotionValue(0);
  const headingOffsetX = useSpring(
    useTransform(headingPointerX, [-0.5, 0.5], [-2.5, 2.5]),
    SPRING,
  );
  const headingOffsetY = useSpring(
    useTransform(headingPointerY, [-0.5, 0.5], [-1.8, 1.8]),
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
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSectionVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updatePageVisibility = () => setIsPageVisible(!document.hidden);
    updatePageVisibility();
    document.addEventListener("visibilitychange", updatePageVisibility);

    return () => document.removeEventListener("visibilitychange", updatePageVisibility);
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
    (nextIndex, directionHint, triggerFall = true) => {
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
      setFallItemId(triggerFall ? items[normalized]?.id || null : null);
      setActiveIndex(normalized);
    },
    [activeIndex, count, items],
  );

  const handleCardNavigation = useCallback(
    (step) => goTo(activeIndex + step, step),
    [activeIndex, goTo],
  );

  // Begin a relaxed rotation only while the section is on screen. The timer
  // resets after each slide and pauses for hover, keyboard focus, or hidden tabs.
  useEffect(() => {
    if (
      !canNavigate ||
      !isSectionVisible ||
      isCarouselPaused ||
      !isPageVisible ||
      reduceMotion
    ) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      goTo(activeIndex + 1, 1);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    canNavigate,
    goTo,
    isCarouselPaused,
    isPageVisible,
    isSectionVisible,
    reduceMotion,
  ]);

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse") return;
    setIsCarouselPaused(true);

    swipeStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };

  };

  const handlePointerUp = (event) => {
    setIsCarouselPaused(false);
    const start = swipeStartRef.current;
    swipeStartRef.current = null;

    if (!start || start.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;

    if (Math.abs(deltaX) < 52 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) {
      return;
    }

    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);
    const swipeStep = deltaX < 0 ? 1 : -1;
    goTo(activeIndex + swipeStep, swipeStep, true);
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
    setIsCarouselPaused(false);
  };

  const handleClickCapture = (event) => {
    if (!suppressClickRef.current) return;

    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const handleCarouselKeyDown = (event) => {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.target?.isContentEditable ||
      event.target?.matches?.("input, textarea, select")
    ) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handleCardNavigation(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleCardNavigation(1);
    }
  };

  const visibleItems = [];

  if (count >= 3) {
    const previousIndex = (activeIndex - 1 + count) % count;
    visibleItems.push({
      item: items[previousIndex],
      index: previousIndex,
      placement: "previous",
    });
  }

  if (activeItem) {
    visibleItems.push({
      item: activeItem,
      index: activeIndex,
      placement: "active",
    });
  }

  if (count >= 2) {
    const nextIndex = (activeIndex + 1) % count;
    visibleItems.push({
      item: items[nextIndex],
      index: nextIndex,
      placement: "next",
    });
  }

  const gridColumnsClass =
    count >= 3
      ? "xl:grid-cols-3"
      : "xl:grid-cols-2";

  const handleHeadingPointerMove = (event) => {
    if (!isFinePointer || reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    headingPointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    headingPointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetHeadingPointer = () => {
    headingPointerX.set(0);
    headingPointerY.set(0);
  };

  if (!isLoaded || count === 0) return null;

  return (
    <section
      ref={sectionRef}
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
              className="mt-6 max-w-[660px]"
              onPointerMove={handleHeadingPointerMove}
              onPointerLeave={resetHeadingPointer}
              onPointerCancel={resetHeadingPointer}
            >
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
          </motion.div>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Community testimonials"
          tabIndex={0}
          onKeyDown={handleCarouselKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setIsCarouselPaused(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setIsCarouselPaused(false);
          }}
          onFocusCapture={() => setIsCarouselPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsCarouselPaused(false);
            }
          }}
          onClickCapture={handleClickCapture}
          className="mx-auto mt-8 max-w-[1200px] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green/50 dark:focus-visible:ring-brand-lime/50 lg:mt-9"
        >
          <div
            className={
              "grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 xl:gap-7 " +
              gridColumnsClass
            }
          >
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              {visibleItems.map(({ item, index, placement }) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 22, y: 7, scale: 0.985 }
                  }
                  animate={{
                    opacity: placement === "active" ? 1 : 0.76,
                    x: 0,
                    y: placement === "active" ? 0 : 8,
                    scale: placement === "active" ? 1 : 0.965,
                    filter: "blur(0px)",
                  }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -20, y: -4, scale: 0.98 }
                  }
                  transition={{
                    duration: reduceMotion ? 0.14 : 0.38,
                    ease: EASE,
                    layout: {
                      duration: reduceMotion ? 0.14 : 0.42,
                      ease: EASE,
                    },
                  }}
                  className={
                    "relative min-w-0 h-full " +
                    (placement === "previous"
                      ? "z-0 hidden xl:block"
                      : placement === "next"
                        ? "z-0 hidden sm:block"
                        : "z-10 block")
                  }
                >
                  <TestimonialCard
                    item={item}
                    index={index}
                    total={count}
                    reduceMotion={reduceMotion}
                    isFinePointer={isFinePointer}
                    isActive={placement === "active"}
                    fallOnActive={fallItemId === item.id}
                    onActivate={() => goTo(index)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {canNavigate && (
            <div className="relative z-30 mt-20 flex items-center justify-between gap-4 px-0.5">
              <motion.button
                type="button"
                onClick={() => goTo(activeIndex - 1, -1)}
                whileHover={reduceMotion ? undefined : { x: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                transition={{ duration: 0.16, ease: EASE }}
                aria-label="Previous testimonial"
                className="flex size-9 shrink-0 items-center justify-center rounded-full text-foreground-muted transition-colors duration-200 hover:bg-brand-green/[0.07] hover:text-foreground dark:text-dark-foreground-muted dark:hover:bg-brand-lime/[0.08] dark:hover:text-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70"
              >
                <ArrowIcon direction="previous" />
              </motion.button>

              <div className="flex min-w-0 flex-1 items-center justify-center gap-3 sm:gap-4">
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
                  role="progressbar"
                  aria-label="Testimonial position"
                  aria-valuemin={1}
                  aria-valuemax={count}
                  aria-valuenow={activeIndex + 1}
                  className="h-px w-20 overflow-hidden bg-border dark:bg-white/10 sm:w-28 lg:w-36"
                >
                  <motion.span
                    initial={false}
                    animate={{ width: (((activeIndex + 1) / count) * 100) + "%" }}
                    transition={{
                      type: reduceMotion ? "tween" : "spring",
                      stiffness: 260,
                      damping: 30,
                      duration: reduceMotion ? 0.12 : 0.38,
                    }}
                    className="block h-full bg-brand-green dark:bg-brand-lime"
                  />
                </div>
              </div>

              <motion.button
                type="button"
                onClick={() => goTo(activeIndex + 1, 1)}
                whileHover={reduceMotion ? undefined : { x: 2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                transition={{ duration: 0.16, ease: EASE }}
                aria-label="Next testimonial"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-colors duration-200 hover:bg-brand-green dark:bg-dark-foreground dark:text-dark-background dark:hover:bg-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/70 dark:focus-visible:ring-brand-lime/70"
              >
                <ArrowIcon />
              </motion.button>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
