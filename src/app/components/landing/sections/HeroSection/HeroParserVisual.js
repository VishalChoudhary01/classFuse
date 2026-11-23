"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef } from "react";

const streams = [
  { id: "north", startY: 92, coreY: 258, outputY: 112, delay: 0.1 },
  { id: "upper", startY: 194, coreY: 284, outputY: 210, delay: 0.65 },
  { id: "center", startY: 310, coreY: 310, outputY: 310, delay: 1.2 },
  { id: "lower", startY: 426, coreY: 336, outputY: 410, delay: 0.4 },
  { id: "south", startY: 536, coreY: 362, outputY: 508, delay: 0.9 },
];

function getStreamPath(stream) {
  return (
    "M -90 " +
    stream.startY +
    " C 130 " +
    stream.startY +
    ", 235 310, 430 " +
    stream.coreY +
    " C 490 " +
    stream.coreY +
    ", 625 " +
    stream.coreY +
    ", 700 " +
    stream.coreY +
    " C 820 " +
    stream.coreY +
    ", 900 " +
    stream.outputY +
    ", 1090 " +
    stream.outputY
  );
}

function FlowStream({ stream, active, index }) {
  const path = getStreamPath(stream);
  const pulseTransition = {
    duration: 7.2,
    delay: stream.delay,
    repeat: active ? Infinity : 0,
    ease: "linear",
  };

  return (
    <g>
      {/* The permanent filament stays visible while the liquid highlight travels. */}
      <path
        d={path}
        fill="none"
        stroke="var(--hero-thread-base)"
        strokeWidth={index === 2 ? "1.9" : "1.55"}
        strokeLinecap="round"
        opacity="0.78"
      />

      {/* Soft outer light: a blurred tube, not a separate particle. */}
      <motion.path
        d={path}
        pathLength="1"
        fill="none"
        stroke="var(--hero-pulse-halo)"
        strokeWidth={index === 2 ? "3.8" : "3.2"}
        strokeLinecap="round"
        strokeDasharray="0.105 0.895"
        initial={{ strokeDashoffset: -0.42, opacity: 0.24 }}
        animate={
          active
            ? {
                strokeDashoffset: [-0.42, -1.42],
                opacity: [0.16, 0.48, 0.16],
              }
            : { strokeDashoffset: -0.42, opacity: 0.28 }
        }
        transition={pulseTransition}
        style={{ filter: "blur(1.35px)" }}
      />

      {/* Fine bright core blended into the base filament. Rounded ends keep it liquid-like. */}
      <motion.path
        d={path}
        pathLength="1"
        fill="none"
        stroke="var(--hero-pulse-core)"
        strokeWidth={index === 2 ? "1.9" : "1.65"}
        strokeLinecap="round"
        strokeDasharray="0.105 0.895"
        initial={{ strokeDashoffset: -0.42, opacity: 0.36 }}
        animate={
          active
            ? {
                strokeDashoffset: [-0.42, -1.42],
                opacity: [0.3, 0.94, 0.3],
              }
            : { strokeDashoffset: -0.42, opacity: 0.44 }
        }
        transition={pulseTransition}
      />
    </g>
  );
}

function ParserCore({ active, coreHaloId, coreSurfaceId }) {
  return (
    <g>
      {/* A single quiet field of light anchors the point of transformation. */}
      <circle
        cx="580"
        cy="310"
        r="104"
        fill={"url(#" + coreHaloId + ")"}
        opacity="0.82"
      />

      {/* Minimal aperture: one outer housing, one inner channel and a calm core. */}
      <circle
        cx="580"
        cy="310"
        r="58"
        fill={"url(#" + coreSurfaceId + ")"}
        stroke="var(--hero-thread-base)"
        strokeWidth="1.4"
        strokeOpacity="0.58"
      />
      <circle
        cx="580"
        cy="310"
        r="43"
        fill="none"
        stroke="var(--hero-thread-base)"
        strokeWidth="1.15"
        strokeOpacity="0.76"
      />

      <path
        d="M 580 244 V 267 M 580 353 V 376 M 514 310 H 537 M 623 310 H 646"
        fill="none"
        stroke="var(--hero-thread-base)"
        strokeWidth="1.65"
        strokeLinecap="round"
        opacity="0.72"
      />

      <motion.circle
        cx="580"
        cy="310"
        r="10"
        fill="var(--hero-pulse-core)"
        initial={{ opacity: 0.86, scale: 1 }}
        animate={
          active
            ? { opacity: [0.82, 1, 0.82], scale: [0.96, 1.04, 0.96] }
            : { opacity: 0.9, scale: 1 }
        }
        transition={{
          duration: 4.8,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "580px 310px",
          filter: "drop-shadow(0 0 5px var(--hero-pulse-halo))",
        }}
      />
      <circle
        cx="580"
        cy="310"
        r="3.2"
        fill="var(--hero-pulse-highlight)"
      />
    </g>
  );
}

export default function HeroParserVisual({
  startAnimation = false,
  className = "",
  compact = false,
}) {
  const visualRef = useRef(null);
  const generatedId = useId().replace(/:/g, "");
  const isInView = useInView(visualRef, {
    once: false,
    margin: "140px",
  });
  const shouldReduceMotion = useReducedMotion();
  const active = startAnimation && isInView && !shouldReduceMotion;
  const coreHaloId = "hero-core-halo-" + generatedId;
  const coreSurfaceId = "hero-core-surface-" + generatedId;

  return (
    <div
      ref={visualRef}
      className={
        "pointer-events-none relative h-full w-full overflow-visible text-foreground-subtle dark:text-dark-foreground-subtle [--hero-thread-base:#344238] dark:[--hero-thread-base:#a4ada2] [--hero-pulse-core:#287A38] dark:[--hero-pulse-core:#CFF078] [--hero-pulse-halo:#74B94D] dark:[--hero-pulse-halo:#9FCB43] [--hero-pulse-highlight:#B5D967] dark:[--hero-pulse-highlight:#EDFFA9] [--hero-core-surface:var(--editor-surface)] dark:[--hero-core-surface:var(--dark-editor-surface)] [--hero-core-background:var(--background)] dark:[--hero-core-background:var(--dark-background)] " +
        className
      }
      aria-hidden="true"
    >
      <svg
        className="h-full w-full overflow-visible"
        viewBox="0 0 1100 620"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id={coreHaloId}>
            <stop offset="0" stopColor="var(--brand-green)" stopOpacity="0.11" />
            <stop offset="0.68" stopColor="var(--brand-green)" stopOpacity="0.035" />
            <stop offset="1" stopColor="var(--brand-green)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={coreSurfaceId} cx="42%" cy="34%" r="72%">
            <stop offset="0" stopColor="var(--hero-core-surface)" stopOpacity="0.94" />
            <stop offset="1" stopColor="var(--hero-core-background)" stopOpacity="0.9" />
          </radialGradient>
        </defs>

        {(compact ? streams.slice(1, 4) : streams).map((stream, index) => (
          <FlowStream
            key={stream.id}
            stream={stream}
            index={index}
            active={active}
          />
        ))}

        <ParserCore
          active={active}
          coreHaloId={coreHaloId}
          coreSurfaceId={coreSurfaceId}
        />
      </svg>
    </div>
  );
}
