"use client";

import { motion } from "motion/react";
import useIsMobile from "@/app/hooks/useIsMobile";

const ease = [0.76, 0, 0.24, 1];

export default function CoverTransition({ onComplete }) {

    const isMobile = useIsMobile();

    const secondDelay = isMobile ? 0.04 : 0.09;
    const finalDelay = isMobile ? 0.08 : 0.18;

    return (
        <>
            {/* LAYER 1 */}
            <motion.div
                initial={{ x: "-120%" }}
                animate={{ x: "0%" }}
                transition={{
                    duration: 0.65,
                    ease,
                }}
                className="absolute -inset-y-[10%] -left-[15%] w-[130%] -skew-x-3 sm:-skew-x-6 bg-[#E9F4D7] dark:bg-[#182011] " />

            {/* LAYER 2 */}
            <motion.div
                initial={{ x: "-120%" }}
                animate={{ x: "0%" }}
                transition={{
                    duration: 0.65,
                    delay: secondDelay,
                    ease,
                }}
                className="absolute -inset-y-[10%] -left-[15%] w-[130%] -skew-x-3 sm:-skew-x-6 bg-[#B8DC70] dark:bg-[#6F9428] " />

            {/* FINAL LAYER */}
            <motion.div
                initial={{ x: "-120%" }}
                animate={{ x: "0%" }}
                transition={{
                    duration: 0.68,
                    delay: finalDelay,
                    ease,
                }}
                onAnimationComplete={onComplete}
                className="absolute -inset-y-[10%] -left-[15%] w-[130%] -skew-x-3 sm:-skew-x-6 bg-[#171A16] dark:bg-[#EAF3DF] "/>
        </>
    );
}