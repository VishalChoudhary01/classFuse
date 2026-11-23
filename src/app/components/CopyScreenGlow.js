"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function CopyScreenGlow({ active }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="copy-screen-glow"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.24,
            ease: "easeOut",
          }}
          className="copy-screen-glow"
        />
      )}
    </AnimatePresence>
  );
}
