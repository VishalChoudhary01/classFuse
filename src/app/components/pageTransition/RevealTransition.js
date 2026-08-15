"use client";

import { motion } from "motion/react";

const ease = [0.76, 0, 0.24, 1];

export default function RevealTransition({ onComplete }) {
    return (
        <motion.div
            initial={{
                x: "0%",
            }}
            animate={{
                x: "120%",
            }}
            transition={{
                duration: 0.72,
                ease,
            }}
            onAnimationComplete={onComplete}
            className="absolute -inset-y-[10%] -left-[15%] w-[130%] -skew-x-6 bg-[#171A16] dark:bg-[#EAF3DF] "
        />
    );
}