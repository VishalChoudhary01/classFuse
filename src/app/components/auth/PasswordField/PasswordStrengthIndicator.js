"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SEGMENT_TRANSITION = {
  duration: 0.18,
  ease: [0.22, 1, 0.36, 1],
};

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
          transition={{
            duration: shouldReduceMotion ? 0.08 : 0.16,
            ease: "easeOut",
          }}
          role="img"
          aria-label={`Password strength: ${strength.score} of 5 requirements met`}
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
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : SEGMENT_TRANSITION
                }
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
  const guidance = strength.nextRequirement;
  const hasMessage = visible && Boolean(guidance?.message);

  return (
    <div
      className="min-h-[16px]"
      aria-live="polite"
      aria-atomic="true"
    >
      <motion.p
        key={hasMessage ? guidance.id : "password-guidance-hidden"}
        initial={{
          opacity: 0,
          y: shouldReduceMotion ? 0 : 4,
        }}
        animate={{
          opacity: hasMessage ? 1 : 0,
          y: hasMessage || shouldReduceMotion ? 0 : -4,
        }}
        transition={{
          duration: shouldReduceMotion ? 0.08 : 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        aria-hidden={!hasMessage}
        className={[
          "min-h-[16px] text-[10.5px] font-medium leading-4",
          strength.isStrong
            ? "text-[#587A38] dark:text-[#B5D18D]"
            : "text-[#68795D] dark:text-[#B6C2A9]",
        ].join(" ")}
      >
        {hasMessage ? guidance.message : "\u00a0"}
      </motion.p>
    </div>
  );
}

export default function PasswordStrengthIndicator({ strength, visible }) {
  return <PasswordStrengthMeter strength={strength} visible={visible} />;
}
