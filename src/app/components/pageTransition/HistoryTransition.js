"use client";

import { motion } from "motion/react";

const ease = [0.76, 0, 0.24, 1];

export default function HistoryTransition({
    active,
    onComplete,
}) {
    if (!active) return null;

    return (
        <div
            className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
        >
            {/* LEFT PANEL */}
            <motion.div
                initial={{
                    x: "0%",
                }}
                animate={{
                    x: "-100%",
                }}
                transition={{
                    duration: 0.55,
                    ease,
                }}
                className="absolute left-0 top-0 h-full w-1/2 bg-[#171A16] dark:bg-[#EAF3DF]"
            />

            {/* RIGHT PANEL */}
            <motion.div
                initial={{
                    x: "0%",
                }}
                animate={{
                    x: "100%",
                }}
                transition={{
                    duration: 0.55,
                    ease,
                }}
                onAnimationComplete={onComplete}
                className="absolute right-0 top-0 h-full w-1/2 bg-[#171A16] dark:bg-[#EAF3DF] "
            />

            {/* CENTER ACCENT LINE */}
            <motion.div
                initial={{
                    opacity: 1,
                    scaleY: 1,
                }}
                animate={{
                    opacity: 0,
                    scaleY: 0.65,
                }}
                transition={{
                    duration: 0.4,
                    ease: "easeOut",
                }}
                className="absolute left-1/2 top-0 z-10 h-full w-[2px] -translate-x-1/2 bg-[#8CC63F] " />
        </div>
    );
}