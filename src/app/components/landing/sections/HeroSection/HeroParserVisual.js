"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const inputRows = [
  {
    top: "top-[19%]",
    delay: 0,
    tokens: [
      { value: "<motion.button ", tone: "syntax" },
      { value: "className=", tone: "attribute" },
      { value: '"px-5 flex items-center gap-3"', tone: "string" },
    ],
  },
  {
    top: "top-[39%]",
    delay: 0.32,
    tokens: [
      { value: "whileHover={{ y: -2 }} ", tone: "syntax" },
      { value: "onClick={onSelect}", tone: "attribute" },
    ],
  },
  {
    top: "top-[60%]",
    delay: 0.64,
    tokens: [
      { value: '"dark:bg-zinc-950 rounded-xl ', tone: "string" },
      { value: 'px-5 items-center"', tone: "duplicate" },
    ],
  },
  {
    top: "top-[80%]",
    delay: 0.96,
    tokens: [
      { value: "initial={{ opacity: 0 }} ", tone: "syntax" },
      { value: "transition={{ duration: 0.2 }}", tone: "attribute" },
    ],
  },
];

const outputRows = [
  {
    top: "top-[18%]",
    tokens: [
      { value: "<motion.button ", tone: "syntax" },
      { value: 'type="button">', tone: "attribute" },
    ],
  },
  {
    top: "top-[39%]",
    tokens: [
      { value: 'className="', tone: "attribute" },
      { value: "flex items-center gap-3 rounded-xl px-5", tone: "clean" },
      { value: '"', tone: "attribute" },
    ],
  },
  {
    top: "top-[60%]",
    tokens: [
      { value: "whileHover={{ y: -2 }} ", tone: "syntax" },
      { value: "onClick={onSelect}", tone: "attribute" },
    ],
  },
  {
    top: "top-[81%]",
    tokens: [{ value: "</motion.button>", tone: "syntax" }],
  },
];

const mobileInputRows = [
  {
    top: "top-[9%]",
    delay: 0,
    tokens: [
      { value: "<motion.button ", tone: "syntax" },
      { value: 'className="px-5  flex  items-center"', tone: "string" },
    ],
  },
  {
    top: "top-[20%]",
    delay: 0.28,
    tokens: [
      { value: "whileHover={{ y: -2 }} ", tone: "syntax" },
      { value: "onClick={onSelect}", tone: "attribute" },
    ],
  },
  {
    top: "top-[31%]",
    delay: 0.56,
    tokens: [
      { value: '"dark:bg-zinc-950 rounded-xl px-5 ', tone: "string" },
      { value: 'flex"', tone: "duplicate" },
    ],
  },
];

const mobileOutputRows = [
  {
    top: "top-[66%]",
    tokens: [
      { value: "<motion.button ", tone: "syntax" },
      { value: 'type="button">', tone: "attribute" },
    ],
  },
  {
    top: "top-[77%]",
    tokens: [
      { value: 'className="', tone: "attribute" },
      { value: "flex items-center gap-3 rounded-xl px-5", tone: "clean" },
      { value: '"', tone: "attribute" },
    ],
  },
  {
    top: "top-[88%]",
    tokens: [{ value: "</motion.button>", tone: "syntax" }],
  },
];

const toneClasses = {
  syntax: "text-editor-code-green dark:text-brand-green",
  attribute: "text-editor-code-gold dark:text-brand-gold",
  string: "text-editor-code-lime dark:text-brand-lime",
  duplicate:
    "text-editor-code-danger line-through decoration-editor-code-danger/60 dark:text-dark-editor-code-danger",
  clean: "text-editor-success dark:text-dark-editor-success",
};

function TokenLine({ tokens }) {
  return tokens.map((token, index) => (
    <span key={`${token.value}-${index}`} className={toneClasses[token.tone]}>
      {token.value}
    </span>
  ));
}

function CodeStream({ row, index, side, active, mobile = false }) {
  const isInput = side === "input";

  return (
    <motion.div
      initial={{
        opacity: isInput ? 0 : 0.16,
        x: isInput ? -14 : 8,
      }}
      animate={
        active
          ? {
              opacity: isInput ? [0.3, 0.92, 0.34] : [0.14, 0.42, 0.2],
              x: isInput
                ? ["-1%", "18%", "-1%"]
                : ["-16%", "0%", "-16%"],
            }
          : {
              opacity: isInput ? 0.42 : 0.22,
              x: 0,
            }
      }
      transition={
        active
          ? {
              duration: 8.4,
              delay: isInput ? (row.delay ?? index * 0.18) : 1.7 + index * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }
          : {
              duration: 0.5,
              ease: "easeOut",
            }
      }
      className={`absolute z-10 flex h-7 max-w-full items-center overflow-hidden whitespace-nowrap border-y border-editor-border/45 bg-editor-surface/55 px-2.5 font-mono text-[8px] font-medium tracking-[-0.035em] backdrop-blur-[2px] dark:border-dark-editor-border/45 dark:bg-dark-editor/30 sm:h-8 sm:px-3 sm:text-[9px] lg:text-[10px] ${row.top} ${mobile ? "left-[3%] w-[94%] justify-start" : isInput ? "left-[-2%] w-[54%] justify-start md:w-[49%]" : "right-[-2%] w-[54%] justify-start md:w-[49%]"}`}
    >
      <span className="relative z-10">
        <TokenLine tokens={row.tokens} />
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l from-editor-surface via-editor-surface/80 to-transparent dark:from-dark-editor dark:via-dark-editor/80 ${mobile ? "hidden" : ""}`}
      />
    </motion.div>
  );
}

function ParserCore({ active }) {
  return (
    <div className="absolute left-1/2 top-1/2 z-30 flex size-[164px] -translate-x-1/2 -translate-y-1/2 items-center justify-center [perspective:900px] sm:size-[190px] lg:size-[218px]">
      <div
        aria-hidden="true"
        className="absolute inset-[2%] rounded-full border border-editor-border/80 bg-editor-surface/15 shadow-[0_0_48px_rgba(104,151,47,0.08)] backdrop-blur-[1px] dark:border-dark-editor-border/75 dark:bg-dark-editor/10 dark:shadow-[0_0_58px_rgba(145,200,38,0.09)]"
      />

      <motion.div
        aria-hidden="true"
        animate={active ? { rotate: 360 } : { rotate: 0 }}
        transition={{
          duration: 34,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
        className="absolute inset-[8%]"
      >
        <div className="size-full rounded-full border border-dashed border-editor-border dark:border-dark-editor-border [transform:rotateX(67deg)_rotateZ(-22deg)]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={active ? { rotate: -360 } : { rotate: 0 }}
        transition={{
          duration: 46,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
        className="absolute inset-[14%]"
      >
        <div className="relative size-full rounded-full border border-brand-green/50 dark:border-brand-lime/35 [transform:rotateX(70deg)_rotateZ(26deg)]">
          <span className="absolute left-1/2 top-[-4px] h-2 w-2 -translate-x-1/2 rounded-full bg-brand-lime shadow-[0_0_12px_rgba(174,210,34,0.42)]" />
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={active ? { rotate: 360 } : { rotate: 0 }}
        transition={{
          duration: 58,
          repeat: active ? Infinity : 0,
          ease: "linear",
        }}
        className="absolute inset-[20%]"
      >
        <div className="size-full rounded-[24px] border border-editor-border/70 dark:border-dark-editor-border/80 [transform:rotateX(58deg)_rotateZ(45deg)]" />
      </motion.div>

      <motion.div
        animate={active ? { y: [0, -3, 0] } : { y: 0 }}
        transition={{
          duration: 4.5,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
        className="relative z-20 flex size-[88px] flex-col items-center justify-center rounded-[22px] border border-editor-border bg-editor-surface/95 shadow-[0_14px_38px_rgba(32,42,30,0.14),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl dark:border-dark-editor-border dark:bg-dark-surface/95 dark:shadow-[0_18px_42px_rgba(0,0,0,0.44),inset_0_1px_0_rgba(255,255,255,0.06)] sm:size-[100px] lg:size-[112px]"
      >
        <span className="mb-1 flex size-8 items-center justify-center rounded-[10px] border border-editor-border-success bg-editor-surface-success font-brandLogo text-[14px] font-bold tracking-[-0.08em] text-editor-success dark:border-brand-green/25 dark:bg-brand-green/10 dark:text-brand-lime">
          CF
        </span>
        <span className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-foreground dark:text-dark-foreground">
          ClassFuse
        </span>
        <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[6px] font-semibold uppercase tracking-[0.13em] text-editor-success dark:text-brand-green">
          <motion.span
            animate={active ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.75 }}
            transition={{
              duration: 1.8,
              repeat: active ? Infinity : 0,
              ease: "easeInOut",
            }}
            className="size-1 rounded-full bg-current"
          />
          JSX / TSX CORE
        </span>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          active
            ? { x: ["-120%", "120%"], opacity: [0, 0.75, 0] }
            : { opacity: 0 }
        }
        transition={{
          duration: 2.8,
          delay: 0.55,
          repeat: active ? Infinity : 0,
          repeatDelay: 1.2,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-[17%] right-[17%] top-1/2 z-30 h-px bg-linear-to-r from-transparent via-brand-lime to-transparent shadow-[0_0_8px_rgba(174,210,34,0.42)]"
      />
    </div>
  );
}

export default function HeroParserVisual({ startAnimation = false }) {
  const visualRef = useRef(null);
  const isInView = useInView(visualRef, {
    once: false,
    margin: "140px",
  });
  const shouldReduceMotion = useReducedMotion();
  const active = startAnimation && isInView && !shouldReduceMotion;

  return (
    <div
      ref={visualRef}
      className="relative mx-auto h-[360px] w-full max-w-[1440px] overflow-hidden rounded-[22px] border border-editor-border/80 bg-editor-surface/35 shadow-[0_22px_64px_rgba(32,42,30,0.045),inset_0_1px_0_rgba(255,255,255,0.72)] dark:border-dark-editor-border/80 dark:bg-dark-editor/40 dark:shadow-[0_28px_78px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.025)] sm:h-[400px] sm:rounded-[26px] md:h-[420px] lg:h-[450px]"
      aria-hidden="true"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:42px_42px] text-editor-text-muted opacity-[0.035] dark:text-dark-editor-text dark:opacity-[0.04]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[30%] top-[15%] h-[290px] w-[290px] rounded-full bg-brand-lime/[0.07] blur-[105px] dark:bg-brand-lime/[0.055] sm:left-[38%] sm:h-[360px] sm:w-[360px]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-20 flex h-10 items-center justify-between border-b border-editor-border/55 bg-editor-surface/55 px-4 backdrop-blur-md dark:border-dark-editor-border/65 dark:bg-dark-editor/55 sm:h-11 sm:px-5"
      >
        <div className="flex items-center gap-2 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-editor-text-muted dark:text-dark-editor-text-muted sm:text-[9px]">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-editor-border dark:bg-white/20" />
            <span className="size-1.5 rounded-full bg-editor-border dark:bg-white/20" />
            <span className="size-1.5 rounded-full bg-brand-lime" />
          </span>
          COMPONENT PIPELINE
        </div>
        <div className="font-mono text-[7px] font-medium uppercase tracking-[0.13em] text-editor-text-muted dark:text-dark-editor-text-muted sm:text-[8px]">
          JSX · TSX
        </div>
      </div>

      <div className="absolute inset-x-0 top-10 bottom-0">
        <div className="absolute inset-0 hidden md:block">
          <div className="absolute left-[2%] top-[12%] font-mono text-[7px] font-semibold uppercase tracking-[0.16em] text-editor-text-muted/70 dark:text-dark-editor-text-muted/70 lg:text-[8px]">
            SOURCE STREAMS
          </div>
          <div className="absolute right-[2%] top-[12%] font-mono text-[7px] font-semibold uppercase tracking-[0.16em] text-editor-success/75 dark:text-dark-editor-success/70 lg:text-[8px]">
            FORMATTED OUTPUT
          </div>

          {inputRows.map((row, index) => (
            <CodeStream
              key={`desktop-input-${row.top}`}
              row={row}
              index={index}
              side="input"
              active={active}
            />
          ))}

          {outputRows.map((row, index) => (
            <CodeStream
              key={`desktop-output-${row.top}`}
              row={row}
              index={index}
              side="output"
              active={active}
            />
          ))}
        </div>

        <div className="absolute inset-0 md:hidden">
          <div className="absolute left-3 top-[3%] font-mono text-[7px] font-semibold uppercase tracking-[0.15em] text-editor-text-muted/75 dark:text-dark-editor-text-muted/75">
            INPUT · COMPONENT SOURCE
          </div>
          <div className="absolute bottom-[3%] right-3 font-mono text-[7px] font-semibold uppercase tracking-[0.15em] text-editor-success/80 dark:text-dark-editor-success/80">
            OUTPUT · FORMATTED
          </div>

          {mobileInputRows.map((row, index) => (
            <CodeStream
              key={`mobile-input-${row.top}`}
              row={row}
              index={index}
              side="input"
              active={active}
              mobile
            />
          ))}

          {mobileOutputRows.map((row, index) => (
            <CodeStream
              key={`mobile-output-${row.top}`}
              row={row}
              index={index}
              side="output"
              active={active}
              mobile
            />
          ))}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-1/2 z-10 hidden h-px bg-linear-to-r from-transparent via-editor-border/80 to-transparent md:block dark:via-dark-editor-border/80"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[42%] z-10 h-[18%] w-px -translate-x-1/2 bg-linear-to-b from-transparent via-editor-border/65 to-transparent md:hidden dark:via-dark-editor-border/70"
        />

        <ParserCore active={active} />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-8 bg-linear-to-t from-editor-surface/80 to-transparent dark:from-dark-editor/70" />
    </div>
  );
}
