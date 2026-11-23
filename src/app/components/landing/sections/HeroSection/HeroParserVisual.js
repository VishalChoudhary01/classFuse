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

function cubicPoint(start, controlOne, controlTwo, end, progress) {
  const inverse = 1 - progress;
  const inverseSquared = inverse * inverse;
  const progressSquared = progress * progress;

  return [
    inverseSquared * inverse * start[0] +
      3 * inverseSquared * progress * controlOne[0] +
      3 * inverse * progressSquared * controlTwo[0] +
      progressSquared * progress * end[0],
    inverseSquared * inverse * start[1] +
      3 * inverseSquared * progress * controlOne[1] +
      3 * inverse * progressSquared * controlTwo[1] +
      progressSquared * progress * end[1],
  ];
}

function getParticlePoints(stream) {
  const start = [-90, stream.startY];
  const firstEnd = [430, stream.coreY];
  const secondEnd = [700, stream.coreY];
  const finalEnd = [1090, stream.outputY];
  const segments = [
    [start, [130, stream.startY], [235, 310], firstEnd],
    [firstEnd, [490, stream.coreY], [625, stream.coreY], secondEnd],
    [secondEnd, [820, stream.coreY], [900, stream.outputY], finalEnd],
  ];

  return segments.flatMap((segment, segmentIndex) =>
    Array.from({ length: 7 }, (_, index) => {
      if (segmentIndex > 0 && index === 0) return null;
      return cubicPoint(...segment, index / 6);
    }).filter(Boolean),
  );
}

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

function FlowStream({ stream, active, index, threadGradientId, particleGradientId }) {
  const points = getParticlePoints(stream);

  return (
    <g>
      <path
        d={getStreamPath(stream)}
        fill="none"
        stroke="var(--hero-thread-base)"
        strokeWidth={index === 2 ? "2.1" : "1.65"}
        strokeLinecap="round"
        opacity="0.8"
      />

      <motion.path
        d={getStreamPath(stream)}
        pathLength="1"
        fill="none"
        stroke={"url(#" + threadGradientId + ")"}
        strokeWidth={index === 2 ? "5" : "4.2"}
        strokeLinecap="round"
        strokeDasharray="0.055 0.945"
        initial={{ strokeDashoffset: 0, opacity: 0 }}
        animate={
          active
            ? { strokeDashoffset: [0, -1], opacity: [0.15, 1, 0.2] }
            : { strokeDashoffset: 0, opacity: 0 }
        }
        transition={{
          duration: 6.8,
          delay: stream.delay,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
        style={{ filter: "drop-shadow(0 0 5px var(--hero-pulse-halo))" }}
      />

      <motion.circle
        r={index === 2 ? 9 : 7.5}
        fill="var(--hero-pulse-halo)"
        initial={{ cx: points[0][0], cy: points[0][1], opacity: 0 }}
        animate={
          active
            ? {
                cx: points.map((point) => point[0]),
                cy: points.map((point) => point[1]),
                opacity: [0.12, 0.5, 0.12],
              }
            : { cx: points[8][0], cy: points[8][1], opacity: 0.28 }
        }
        transition={{
          duration: 6.8,
          delay: stream.delay,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
      />

      <motion.circle
        r={index === 2 ? 4.8 : 4.2}
        fill="var(--hero-pulse-core)"
        stroke="var(--hero-pulse-halo)"
        strokeWidth="1.4"
        initial={{ cx: points[0][0], cy: points[0][1], opacity: 0 }}
        animate={
          active
            ? {
                cx: points.map((point) => point[0]),
                cy: points.map((point) => point[1]),
                opacity: [0.2, 1, 0.86],
              }
            : { cx: points[8][0], cy: points[8][1], opacity: 0.95 }
        }
        transition={{
          duration: 6.8,
          delay: stream.delay,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
        style={{ filter: "drop-shadow(0 0 5px var(--hero-pulse-halo))" }}
      />
    </g>
  );
}

function ParserCore({ active, coreHaloId, coreSurfaceId }) {
  return (
    <g>
      <motion.circle
        cx="580" cy="310" r="114"
        fill={`url(#${coreHaloId})`}
        initial={{ opacity: 0.2, scale: 0.94 }}
        animate={active ? { opacity: [0.28, 0.55, 0.28], scale: [0.94, 1.06, 0.94] } : { opacity: 0.24, scale: 1 }}
        transition={{ duration: 4.8, repeat: active ? Infinity : 0, ease: "easeInOut" }}
        style={{ transformOrigin: "580px 310px" }}
      />

      <motion.g
        animate={active ? { rotate: 360 } : { rotate: 0 }}
        transition={{ duration: 48, repeat: active ? Infinity : 0, ease: "linear" }}
        style={{ transformOrigin: "580px 310px" }}
      >
        <ellipse cx="580" cy="310" rx="104" ry="47" fill="none"
          stroke="var(--hero-thread-base)" strokeWidth="1.25" opacity="0.72"
          transform="rotate(-18 580 310)" />
        <circle cx="580" cy="263" r="3.2" fill="var(--hero-pulse-core)" />
      </motion.g>

      <motion.g
        animate={active ? { rotate: -360 } : { rotate: 0 }}
        transition={{ duration: 64, repeat: active ? Infinity : 0, ease: "linear" }}
        style={{ transformOrigin: "580px 310px" }}
      >
        <ellipse cx="580" cy="310" rx="82" ry="35" fill="none"
          stroke="var(--hero-thread-base)" strokeWidth="1" opacity="0.55"
          transform="rotate(38 580 310)" />
        <circle cx="580" cy="275" r="2.5" fill="var(--hero-pulse-halo)" />
      </motion.g>

      <circle cx="580" cy="310" r="62" fill={`url(#${coreSurfaceId})`}
        stroke="var(--hero-thread-base)" strokeOpacity="0.48" strokeWidth="1.5" />
      <circle cx="580" cy="310" r="45" fill="none"
        stroke="var(--hero-thread-base)" strokeWidth="1.2" strokeOpacity="0.7" />
      <path d="M 580 248 V 267 M 580 353 V 372 M 518 310 H 537 M 623 310 H 642"
        fill="none" stroke="var(--hero-thread-base)" strokeWidth="2"
        strokeLinecap="round" opacity="0.7" />

      <motion.circle
        cx="580" cy="310" r="22"
        fill="var(--hero-pulse-core)" stroke="var(--hero-pulse-halo)" strokeWidth="2"
        initial={{ opacity: 0.82, scale: 0.96 }}
        animate={active ? { opacity: [0.8, 1, 0.8], scale: [0.94, 1.06, 0.94], r: [19, 23, 19] } : { opacity: 0.9, scale: 1, r: 20 }}
        transition={{ duration: 3.2, repeat: active ? Infinity : 0, ease: "easeInOut" }}
        style={{ transformOrigin: "580px 310px", filter: "drop-shadow(0 0 8px var(--hero-pulse-halo))" }}
      />
      <circle cx="580" cy="310" r="6" fill="var(--hero-pulse-halo)" />

      <motion.circle
        cx="580" cy="310" r="76" fill="none"
        stroke="var(--hero-pulse-halo)" strokeWidth="1.4"
        initial={{ opacity: 0.12, scale: 0.92 }}
        animate={active ? { opacity: [0.12, 0.48, 0.12], scale: [0.92, 1.12, 0.92] } : { opacity: 0.16, scale: 1 }}
        transition={{ duration: 4.2, repeat: active ? Infinity : 0, ease: "easeInOut" }}
        style={{ transformOrigin: "580px 310px", filter: "drop-shadow(0 0 4px var(--hero-pulse-halo))" }}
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
  const threadGradientId = "hero-thread-gradient-" + generatedId;
  const particleGradientId = "hero-particle-gradient-" + generatedId;
  const coreHaloId = "hero-core-halo-" + generatedId;
  const coreSurfaceId = "hero-core-surface-" + generatedId;

  return (
    <div
      ref={visualRef}
      className={
        "pointer-events-none relative h-full w-full overflow-visible text-foreground-subtle dark:text-dark-foreground-subtle [--hero-thread-base:#344238] dark:[--hero-thread-base:#a4ada2] [--hero-node-color:#28392e] dark:[--hero-node-color:#b0baa8] [--hero-pulse-core:#286B25] dark:[--hero-pulse-core:#D8F98A] [--hero-pulse-halo:#86B94E] dark:[--hero-pulse-halo:#B4D82E] [--hero-core-surface:var(--editor-surface)] dark:[--hero-core-surface:var(--dark-editor-surface)] [--hero-core-background:var(--background)] dark:[--hero-core-background:var(--dark-background)] " +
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
          <linearGradient
            id={threadGradientId}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
            gradientUnits="objectBoundingBox"
          >
            <stop offset="0" stopColor="var(--hero-pulse-halo)" stopOpacity="0.12" />
            <stop offset="0.38" stopColor="var(--hero-pulse-core)" stopOpacity="0.9" />
            <stop offset="0.55" stopColor="var(--brand-lime)" stopOpacity="1" />
            <stop offset="0.72" stopColor="var(--hero-pulse-core)" stopOpacity="0.92" />
            <stop offset="1" stopColor="var(--hero-pulse-halo)" stopOpacity="0.1" />
          </linearGradient>

          <radialGradient id={particleGradientId}>
            <stop offset="0" stopColor="var(--hero-pulse-core)" stopOpacity="1" />
            <stop offset="0.55" stopColor="var(--hero-pulse-halo)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--hero-pulse-halo)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={coreHaloId}>
            <stop offset="0" stopColor="var(--brand-green)" stopOpacity="0.13" />
            <stop offset="0.64" stopColor="var(--brand-green)" stopOpacity="0.045" />
            <stop offset="1" stopColor="var(--brand-green)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={coreSurfaceId} cx="42%" cy="34%" r="72%">
            <stop offset="0" stopColor="var(--hero-core-surface)" stopOpacity="0.94" />
            <stop offset="1" stopColor="var(--hero-core-background)" stopOpacity="0.86" />
          </radialGradient>

        </defs>

        {(compact ? streams.slice(1, 4) : streams).map((stream, index) => (
          <FlowStream
            key={stream.id}
            stream={stream}
            index={index}
            active={active}
            threadGradientId={threadGradientId}
            particleGradientId={particleGradientId}
          />
        ))}

        <ParserCore
          active={active}
          coreHaloId={coreHaloId}
          coreSurfaceId={coreSurfaceId}
        />

        <g fill="var(--hero-node-color)" opacity="0.78">
          <circle cx="770" cy="152" r="2.2" />
          <circle cx="846" cy="468" r="2" />
          <circle cx="940" cy="252" r="1.8" />
          <circle cx="200" cy="470" r="2" />
          <circle cx="318" cy="125" r="1.8" />
        </g>
      </svg>
    </div>
  );
}
