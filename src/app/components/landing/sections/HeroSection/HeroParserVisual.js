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

function FlowStream({
  stream,
  active,
  index,
  threadGradientId,
  particleGradientId,
}) {
  const points = getParticlePoints(stream);

  return (
    <g>
      <path
        d={getStreamPath(stream)}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity={0.12}
      />

      <motion.path
        d={getStreamPath(stream)}
        fill="none"
        stroke={"url(#" + threadGradientId + ")"}
        strokeWidth={index === 2 ? "1.7" : "1.35"}
        strokeLinecap="round"
        strokeDasharray="2 22"
        initial={{ opacity: 0.15, strokeDashoffset: 0 }}
        animate={
          active
            ? {
                opacity: [0.22, 0.58, 0.22],
                strokeDashoffset: [0, -144],
              }
            : { opacity: 0.2, strokeDashoffset: 0 }
        }
        transition={{
          duration: 7.4,
          delay: stream.delay,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
      />

      <motion.circle
        r={index === 2 ? 3.2 : 2.5}
        fill={"url(#" + particleGradientId + ")"}
        stroke="var(--brand-lime)"
        strokeWidth="0.7"
        initial={{ cx: points[0][0], cy: points[0][1], opacity: 0 }}
        animate={
          active
            ? {
                cx: points.map((point) => point[0]),
                cy: points.map((point) => point[1]),
                opacity: [0.15, 1, 1, 0.9],
              }
            : {
                cx: points[8][0],
                cy: points[8][1],
                opacity: 0.65,
              }
        }
        transition={{
          duration: 6.8,
          delay: stream.delay,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
      />
    </g>
  );
}

function ParserCore({
  active,
  coreHaloId,
  coreSurfaceId,
  coreMarkId,
}) {
  return (
    <g>
      <motion.circle
        cx="580"
        cy="310"
        r="114"
        fill={"url(#" + coreHaloId + ")"}
        initial={{ opacity: 0.2, scale: 0.94 }}
        animate={
          active
            ? { opacity: [0.28, 0.55, 0.28], scale: [0.94, 1.06, 0.94] }
            : { opacity: 0.24, scale: 1 }
        }
        transition={{
          duration: 4.8,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "580px 310px" }}
      />

      <motion.g
        animate={active ? { rotate: 360 } : { rotate: 0 }}
        transition={{
          duration: 48,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
        style={{ transformOrigin: "580px 310px" }}
      >
        <ellipse
          cx="580"
          cy="310"
          rx="104"
          ry="47"
          fill="none"
          stroke="var(--brand-green)"
          strokeWidth="1"
          strokeDasharray="2 9"
          opacity="0.62"
          transform="rotate(-18 580 310)"
        />
        <circle
          cx="580"
          cy="263"
          r="3.2"
          fill="var(--brand-lime)"
          opacity="0.9"
        />
      </motion.g>

      <motion.g
        animate={active ? { rotate: -360 } : { rotate: 0 }}
        transition={{
          duration: 64,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
        style={{ transformOrigin: "580px 310px" }}
      >
        <ellipse
          cx="580"
          cy="310"
          rx="82"
          ry="35"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.28"
          transform="rotate(38 580 310)"
        />
        <circle
          cx="580"
          cy="275"
          r="2"
          fill="var(--brand-green)"
          opacity="0.8"
        />
      </motion.g>

      <circle
        cx="580"
        cy="310"
        r="66"
        fill={"url(#" + coreSurfaceId + ")"}
        stroke="var(--brand-green)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <circle
        cx="580"
        cy="310"
        r="57"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
      />

      <motion.path
        d="M 580 258 L 625 284 L 625 336 L 580 362 L 535 336 L 535 284 Z"
        fill={"url(#" + coreMarkId + ")"}
        stroke="var(--brand-lime)"
        strokeOpacity="0.34"
        strokeWidth="1"
        animate={
          active
            ? { opacity: [0.72, 1, 0.72], scale: [0.98, 1.025, 0.98] }
            : { opacity: 0.8, scale: 1 }
        }
        transition={{
          duration: 3.6,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "580px 310px" }}
      />

      <text
        x="580"
        y="318"
        textAnchor="middle"
        fill="var(--brand-lime)"
        fontSize="23"
        fontWeight="700"
        letterSpacing="-1.5"
      >
        CF
      </text>
      <text
        x="580"
        y="393"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9"
        fontWeight="600"
        letterSpacing="2.4"
        opacity="0.64"
      >
        JSX / TSX CORE
      </text>

      <motion.circle
        cx="580"
        cy="310"
        r="76"
        fill="none"
        stroke="var(--brand-lime)"
        strokeWidth="1"
        initial={{ opacity: 0.12, scale: 0.92 }}
        animate={
          active
            ? { opacity: [0.12, 0.48, 0.12], scale: [0.92, 1.12, 0.92] }
            : { opacity: 0.16, scale: 1 }
        }
        transition={{
          duration: 4.2,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "580px 310px" }}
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
  const coreMarkId = "hero-core-mark-" + generatedId;

  return (
    <div
      ref={visualRef}
      className={
        "pointer-events-none relative h-full w-full overflow-visible text-foreground-subtle dark:text-dark-foreground-subtle [--hero-core-surface:var(--editor-surface)] dark:[--hero-core-surface:var(--dark-editor-surface)] [--hero-core-background:var(--background)] dark:[--hero-core-background:var(--dark-background)] " +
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
            <stop offset="0" stopColor="currentColor" stopOpacity="0.08" />
            <stop offset="0.42" stopColor="var(--brand-green)" stopOpacity="0.58" />
            <stop offset="0.58" stopColor="var(--brand-lime)" stopOpacity="0.95" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.24" />
          </linearGradient>

          <radialGradient id={particleGradientId}>
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.38" stopColor="var(--brand-lime)" stopOpacity="0.9" />
            <stop offset="1" stopColor="var(--brand-green)" stopOpacity="0.08" />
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

          <linearGradient id={coreMarkId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--brand-green)" stopOpacity="0.2" />
            <stop offset="1" stopColor="var(--brand-lime)" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <g opacity="0.2">
          <path
            d="M 115 310 C 290 310 355 310 430 310"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="1 12"
          />
          <path
            d="M 700 310 C 820 310 930 310 1050 310"
            stroke="var(--brand-green)"
            strokeWidth="0.7"
            strokeDasharray="1 12"
          />
        </g>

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
          coreMarkId={coreMarkId}
        />

        <g fill="var(--brand-lime)" opacity="0.45">
          <circle cx="770" cy="152" r="1.3" />
          <circle cx="846" cy="468" r="1.2" />
          <circle cx="940" cy="252" r="1" />
          <circle cx="200" cy="470" r="1.1" />
          <circle cx="318" cy="125" r="1" />
        </g>
      </svg>
    </div>
  );
}
