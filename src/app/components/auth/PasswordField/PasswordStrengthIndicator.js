"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function PasswordStrengthMeter({ strength, visible }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="password-strength-meter"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -2 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -2 }}
          transition={{ duration: shouldReduceMotion ? 0.08 : 0.16, ease: "easeOut" }}
          role="img"
          aria-label={`Password strength: ${strength.score} of 5 checks passed`}
          className="flex shrink-0 items-center gap-[3px]"
        >
          {strength.checks.map((check) => (
            <span
              key={check.id}
              className="relative h-[3px] w-3 overflow-hidden rounded-full bg-[#DDE3D8] dark:bg-[#303A30]"
              aria-hidden="true"
            >
              <motion.span
                initial={false}
                animate={{ scaleX: check.passed ? 1 : 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.18,
                  ease: "easeOut",
                }}
                className="absolute inset-0 origin-left rounded-full bg-[#84B547] dark:bg-[#91C826]"
              />
            </span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PasswordStrengthGuidance({ strength, visible }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex min-h-[15px] items-start" aria-live="polite" aria-atomic="true">
      <AnimatePresence initial={false} mode="wait">
        {visible && strength.message && (
          <motion.p
            key={strength.message}
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : 4,
            }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : -4,
            }}
            transition={{
              duration: shouldReduceMotion ? 0.08 : 0.18,
              ease: "easeOut",
            }}
            className={[
              "text-[10px] leading-[15px] sm:text-[10.5px]",
              strength.isStrong
                ? "text-[#648443] dark:text-[#B5D18D]"
                : "text-[#929B8B] dark:text-[#A0AA9B]",
            ].join(" ")}
          >
            {strength.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PasswordStrengthIndicator({ strength, visible }) {
  return (
    <>
      <PasswordStrengthMeter strength={strength} visible={visible} />
      <PasswordStrengthGuidance strength={strength} visible={visible} />
    </>
  );
}
