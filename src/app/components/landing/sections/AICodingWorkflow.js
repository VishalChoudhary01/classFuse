"use client";

import { useRef } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

import { FiCheck } from "react-icons/fi";

import SectionHeading from "../../presentation/SectionIntro";
import SectionTitle from "../../presentation/SectionTitle";
import WorkflowVisual from "./problemSection/WorkflowVisual";
import SectionBackground from "./problemSection/SectionBackground";


/* =============================================================
   MAIN SECTION
============================================================= */

export default function AICodingWorkflow() {
    const sectionRef = useRef(null);

    const {
        scrollYProgress,
    } = useScroll({
        target: sectionRef,
        offset: [
            "start end",
            "end start",
        ],
    });

    const progress = useSpring(
        scrollYProgress,
        {
            stiffness: 90,
            damping: 26,
            mass: 0.45,
        }
    );

    const visualY = useTransform(
        progress,
        [0, 1],
        [45, -35]
    );

    const glowX = useTransform(
        progress,
        [0, 1],
        ["25%", "70%"]
    );

    return (
        <section
            ref={sectionRef}
            className="
                relative
                overflow-hidden

                border-t
                border-border

                bg-background

                py-24

                dark:border-dark-border
                dark:bg-dark-background

                sm:py-28
                lg:py-36
            "
        >
            <SectionBackground
                glowX={glowX}
            />

            <div
                className="
                    relative
                    z-10

                    mx-auto

                    w-full
                    max-w-[1600px]

                    px-5

                    sm:px-8
                    lg:px-10
                    xl:px-14
                    2xl:px-16
                "
            >
                {/* =================================================
                    SECTION INTRO
                ================================================= */}

                <div
                    className="
                        grid
                        grid-cols-1

                        gap-8

                        lg:grid-cols-[0.75fr_1.25fr]
                        lg:items-end
                        lg:gap-16
                    "
                >
                    {/* EYEBROW */}

                    <SectionTitle
                        title="The handoff"
                        titleNum="02"
                    />

                    {/* HEADING */}

                    <SectionHeading
                        heading={
                            <>
                                Your coding agent did the hard part.

                                <span
                                    className="
                                        mt-1
                                        block

                                        text-foreground-muted
                                        dark:text-dark-foreground-muted
                                    "
                                >
                                    ClassFuse cleans the handoff.
                                </span>
                            </>
                        }
                        description="AI coding tools can return entire components with messy Tailwind className values. ClassFuse cleans the className inside that component — while the rest of your JSX or Motion props stay untouched."
                    />
                </div>


                {/* =================================================
                    WORKFLOW
                ================================================= */}

                <motion.div
                    style={{
                        y: visualY,
                    }}
                    className="
                        relative
                        mt-16

                        lg:mt-24
                    "
                >
                    <WorkflowVisual />
                </motion.div>


                {/* =================================================
                    BOTTOM PROMISE
                ================================================= */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 12,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        amount: 0.7,
                    }}
                    transition={{
                        duration: 0.55,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1,
                        ],
                    }}
                    className="
                        mt-10

                        flex
                        flex-col
                        gap-3

                        border-t
                        border-border

                        pt-6

                        dark:border-dark-border

                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                    "
                >
                    <div
                        className="
                            flex
                            items-center
                            gap-2.5

                            text-[13px]
                            font-medium

                            text-foreground
                            dark:text-dark-foreground
                        "
                    >
                        <span
                            className="
                                flex
                                h-5
                                w-5
                                shrink-0

                                items-center
                                justify-center

                                rounded-full

                                bg-success/10

                                text-success

                                dark:bg-dark-success/10
                                dark:text-dark-success
                            "
                        >
                            <FiCheck
                                aria-hidden="true"
                                className="text-[11px]"
                            />
                        </span>

                        Same component. Cleaner className.
                    </div>

                    <p
                        className="
                            font-mono
                            text-[10px]
                            tracking-[0.02em]

                            text-foreground-subtle
                            dark:text-dark-foreground-subtle
                        "
                    >
                        className cleaned · Duplicates removed ·
                        Tailwind order optional
                    </p>
                </motion.div>
            </div>
        </section>
    );
}