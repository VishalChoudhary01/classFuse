"use client";

import { motion,useTransform } from "motion/react";


function SectionBackground({ progress }) {
    const glowX = useTransform(
        progress,
        [0, 1],
        ["15%", "68%"]
    );

    const glowOpacity = useTransform(
        progress,
        [0, 0.5, 1],
        [0.2, 0.42, 0.24]
    );

    return (
        <div aria-hidden="true" className=" pointer-events-none absolute inset-0 overflow-hidden "  >
            {/* TECHNICAL GRID */}

            <div className=" absolute inset-0 opacity-[0.018] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:64px_64px] text-foreground dark:text-dark-foreground dark:opacity-[0.035] " />

            {/* MOVING BRAND ATMOSPHERE */}

            <motion.div
                style={{
                    left: glowX,
                    opacity: glowOpacity,
                }}
                className=" absolute top-[38%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-lime/[0.035] blur-[130px] dark:bg-brand-lime/[0.035] lg:h-[650px] lg:w-[650px] "   />

            {/* WARM GLOW */}

            <div className=" absolute right-[5%] top-[18%] h-[320px] w-[320px] rounded-full bg-brand-yellow/[0.018] blur-[120px] dark:bg-brand-yellow/[0.015] " />

            {/* DECORATIVE CODE MARK */}

            <div className=" absolute -right-[3%] top-[16%] select-none font-mono text-[220px] font-semibold leading-none text-brand-lime/[0.018] dark:text-brand-lime/[0.012] lg:text-[360px] " >
                &lt;/&gt;
            </div>

            {/* TOP TRANSITION */}

            <div className=" absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent dark:from-dark-background " />

            {/* BOTTOM TRANSITION */}

            <div className=" absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent dark:from-dark-background " />
        </div>
    );
}


export default SectionBackground