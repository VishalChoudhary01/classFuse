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

const CORE_RESPONSE_TIMES = [0,0.14752777777777776,0.16152777777777777,0.17552777777777778,0.18919444444444444,0.20319444444444446,0.21719444444444447,0.22391666666666665,0.23791666666666667,0.2519166666666667,0.25863888888888886,0.2726388888888889,0.2866388888888889,0.30030555555555555,0.31430555555555556,0.3283055555555556,1];

const CORE_WAVE_SCALE = [0.78,0.9,1.18,1.58,0.9,1.18,1.58,0.9,1.18,1.58,0.9,1.18,1.58,0.9,1.18,1.58,0.78];

const CORE_WAVE_OPACITY = [0,0.04,0.38,0,0.04,0.38,0,0.04,0.38,0,0.04,0.38,0,0.04,0.38,0,0];

const CORE_IRIS_SCALE_X = [1,0.96,0.88,1.04,0.96,0.88,1.04,0.96,0.88,1.04,0.96,0.88,1.04,0.96,0.88,1.04,1];

const CORE_LIGHT_OPACITY = [0.58,0.68,1,0.58,0.68,1,0.58,0.68,1,0.58,0.68,1,0.58,0.68,1,0.58,0.58];

const CORE_CORE_SCALE = [1,1.08,1.34,0.96,1.08,1.34,0.96,1.08,1.34,0.96,1.08,1.34,0.96,1.08,1.34,0.96,1];

const CORE_HOUSING_SCALE = [1,1,1.025,1,1,1.025,1,1,1.025,1,1,1.025,1,1,1.025,1,1];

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

function ParserTokenFlow({ active, compact }) {
  const tokenFontSize = compact ? 24 : 14;
  const tokenGroupTransition = {
    duration: 7.2,
    repeat: active ? Infinity : 0,
    ease: "linear",
  };

  return (
    <g
      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      fontSize={tokenFontSize}
      fontWeight="600"
      letterSpacing="-0.25"
      aria-hidden="true"
    >
      {/* Unsorted source: exact repeated utilities are the only red tokens. */}
      <motion.g
        fill="var(--hero-token-source)"
        initial={{ opacity: 0, x: -14 }}
        animate={
          active
            ? {
                opacity: [0, 1, 1, 0.72, 0, 0],
                x: [-14, -14, 0, 42, 70, 70],
              }
            : { opacity: 0.96, x: 0 }
        }
        transition={{
          ...tokenGroupTransition,
          times: [0, 0.04, 0.12, 0.22, 0.3, 1],
        }}
      >
        {compact ? (
          <>
            <text x="68" y="286">gap-4</text>
            <text x="160" y="286">flex</text>
            <text x="235" y="286">px-6</text>
            <text x="315" y="286">items-center</text>
            <text x="68" y="324" fill="var(--hero-token-duplicate)">flex</text>
            <text x="160" y="324">text-sm</text>
            <text x="260" y="324" fill="var(--hero-token-duplicate)">px-6</text>
          </>
        ) : (
          <>
            <text x="250" y="270">gap-4</text>
            <text x="315" y="270">flex</text>
            <text x="365" y="270">px-6</text>
            <text x="250" y="300">items-center</text>
            <text x="380" y="300" fill="var(--hero-token-duplicate)">flex</text>
            <text x="430" y="300">text-sm</text>
            <text x="250" y="330" fill="var(--hero-token-duplicate)">px-6</text>
          </>
        )}
      </motion.g>

      {/* Ordered output appears after the duplicate tokens enter the parser. */}
      <motion.g
        fill="var(--hero-token-output)"
        initial={{ opacity: 0, x: -28 }}
        animate={
          active
            ? {
                opacity: [0, 0, 0, 1, 1, 0, 0],
                x: [-28, -28, -8, 0, 18, 38, 38],
              }
            : { opacity: 0.96, x: 0 }
        }
        transition={{
          ...tokenGroupTransition,
          times: [0, 0.22, 0.3, 0.36, 0.78, 0.92, 1],
        }}
        style={{
          filter: "drop-shadow(0 0 2px var(--hero-token-output-glow))",
        }}
      >
        {compact ? (
          <>
            <text x="670" y="286">flex</text>
            <text x="730" y="286">items-center</text>
            <text x="670" y="324">gap-4</text>
            <text x="760" y="324">px-6</text>
            <text x="850" y="324">text-sm</text>
          </>
        ) : (
          <>
            <text x="724" y="280">flex</text>
            <text x="775" y="280">items-center</text>
            <text x="724" y="310">gap-4</text>
            <text x="787" y="310">px-6</text>
            <text x="846" y="310">text-sm</text>
          </>
        )}
      </motion.g>
    </g>
  );
}

function ParserCore({ active, coreHaloId, coreSurfaceId }) {
  const responseTransition = {
    duration: 7.2,
    times: CORE_RESPONSE_TIMES,
    repeat: active ? Infinity : 0,
    ease: "easeOut",
  };

  return (
    <g>
      {/* Quiet ambient field around the point where the streams are processed. */}
      <circle
        cx="580"
        cy="310"
        r="104"
        fill={"url(#" + coreHaloId + ")"}
        opacity="0.82"
      />

      {/* Outer housing expands subtly each time a stream reaches the parser. */}
      <motion.circle
        cx="580"
        cy="310"
        r="58"
        fill={"url(#" + coreSurfaceId + ")"}
        stroke="var(--hero-thread-base)"
        strokeWidth="1.4"
        initial={{ opacity: 0.58, scale: 1 }}
        animate={
          active
            ? {
                opacity: CORE_LIGHT_OPACITY,
                scale: CORE_HOUSING_SCALE,
              }
            : { opacity: 0.58, scale: 1 }
        }
        transition={responseTransition}
        style={{ transformOrigin: "580px 310px" }}
      />

      {/* A pressure wave travels through the aperture on every pulse arrival. */}
      <motion.circle
        cx="580"
        cy="310"
        r="27"
        fill="none"
        stroke="var(--hero-pulse-halo)"
        strokeWidth="1.25"
        initial={{ opacity: 0, scale: 0.78 }}
        animate={
          active
            ? {
                opacity: CORE_WAVE_OPACITY,
                scale: CORE_WAVE_SCALE,
              }
            : { opacity: 0, scale: 0.78 }
        }
        transition={responseTransition}
        style={{
          transformOrigin: "580px 310px",
          filter: "drop-shadow(0 0 3px var(--hero-pulse-halo))",
        }}
      />

      {/* The inner channel briefly tightens, then opens as the pulse passes. */}
      <motion.circle
        cx="580"
        cy="310"
        r="43"
        fill="none"
        stroke="var(--hero-thread-base)"
        strokeWidth="1.15"
        initial={{ opacity: 0.76, scaleX: 1 }}
        animate={
          active
            ? {
                opacity: CORE_LIGHT_OPACITY,
                scaleX: CORE_IRIS_SCALE_X,
              }
            : { opacity: 0.76, scaleX: 1 }
        }
        transition={responseTransition}
        style={{ transformOrigin: "580px 310px" }}
      />

      {/* The core brightens and expands on impact, then returns to rest. */}
      <motion.circle
        cx="580"
        cy="310"
        r="9"
        fill="var(--hero-pulse-core)"
        stroke="var(--hero-pulse-highlight)"
        strokeWidth="1.4"
        initial={{ opacity: 0.78, scale: 1 }}
        animate={
          active
            ? {
                opacity: CORE_LIGHT_OPACITY,
                scale: CORE_CORE_SCALE,
              }
            : { opacity: 0.82, scale: 1 }
        }
        transition={responseTransition}
        style={{
          transformOrigin: "580px 310px",
          filter: "drop-shadow(0 0 5px var(--hero-pulse-halo))",
        }}
      />

      <circle
        cx="580"
        cy="310"
        r="3"
        fill="var(--hero-pulse-highlight)"
        opacity="0.9"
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
        "pointer-events-none relative h-full w-full overflow-visible text-foreground-subtle dark:text-dark-foreground-subtle [--hero-thread-base:#344238] dark:[--hero-thread-base:#a4ada2] [--hero-pulse-core:#287A38] dark:[--hero-pulse-core:#CFF078] [--hero-pulse-halo:#74B94D] dark:[--hero-pulse-halo:#9FCB43] [--hero-pulse-highlight:#B5D967] dark:[--hero-pulse-highlight:#EDFFA9] [--hero-token-source:#405044] dark:[--hero-token-source:#C1CABC] [--hero-token-duplicate:#B43E48] dark:[--hero-token-duplicate:#FF9292] [--hero-token-output:#2E713B] dark:[--hero-token-output:#D6F59A] [--hero-token-output-glow:#81C66D] dark:[--hero-token-output-glow:#A9D950] [--hero-core-surface:var(--editor-surface)] dark:[--hero-core-surface:var(--dark-editor-surface)] [--hero-core-background:var(--background)] dark:[--hero-core-background:var(--dark-background)] " +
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

        <ParserTokenFlow active={active} compact={compact} />

        <ParserCore
          active={active}
          coreHaloId={coreHaloId}
          coreSurfaceId={coreSurfaceId}
        />
      </svg>
    </div>
  );
}
