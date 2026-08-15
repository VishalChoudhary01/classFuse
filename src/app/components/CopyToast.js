"use client";

import {
    AnimatePresence,
    motion,
} from "motion/react";

import { TbClipboardCheck } from "react-icons/tb";


export default function CopyToast({
    copied,
    classCount,
}) {
    return (
        <AnimatePresence>
            {copied && (
                <motion.div
                    className="
                        pointer-events-none

                        fixed
                        inset-0

                        z-50

                        flex
                        items-center
                        justify-center

                        px-4
                    "
                >
                    {/* =================================================
                        TOAST
                    ================================================= */}

                    <motion.div
                        role="status"
                        aria-live="polite"

                        initial={{
                            opacity: 0,
                            y: 10,
                            scale: 0.975,
                            filter: "blur(4px)",
                        }}

                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            filter: "blur(0px)",
                        }}

                        exit={{
                            opacity: 0,
                            y: -5,
                            scale: 0.985,
                            filter: "blur(3px)",
                        }}

                        transition={{
                            type: "spring",
                            stiffness: 430,
                            damping: 30,
                            mass: 0.7,
                        }}

                        className="
                            group

                            relative
                            isolate

                            flex
                            min-w-[270px]
                            max-w-[360px]

                            items-center
                            gap-3

                            overflow-hidden

                            rounded-[10px]

                            border

                            border-[#BFD3B9]

                            bg-[#EEF4EC]/86

                            px-4
                            py-3

                            shadow-[0_12px_34px_rgba(36,58,32,0.09),inset_0_1px_0_rgba(255,255,255,0.8)]

                            backdrop-blur-[14px]

                            dark:border-dark-editor-border-success/45

                            dark:bg-[#111511]/88

                            dark:shadow-[0_14px_38px_rgba(0,0,0,0.28),0_0_20px_rgba(97,197,59,0.035),inset_0_1px_0_rgba(255,255,255,0.018)]

                            sm:min-w-[290px]
                        "
                    >

                        {/* =================================================
                            GREEN GLAZE
                        ================================================= */}

                        <motion.span
                            aria-hidden="true"

                            initial={{
                                x: "-130%",
                                opacity: 0,
                            }}

                            animate={{
                                x: "130%",
                                opacity: [0, 0.7, 0],
                            }}

                            transition={{
                                duration: 1.05,
                                delay: 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }}

                            className="
                                pointer-events-none

                                absolute
                                inset-y-0
                                left-0

                                z-0

                                w-[38%]

                                -skew-x-[16deg]

                                bg-gradient-to-r
                                from-transparent
                                via-brand-lime/20
                                to-transparent

                                blur-[5px]

                                dark:via-brand-lime/10
                            "
                        />

                        {/* =================================================
                            SOFT GREEN INTERIOR GLOW
                        ================================================= */}

                        <span
                            aria-hidden="true"

                            className="
                                pointer-events-none

                                absolute

                                -right-10
                                top-1/2

                                z-0

                                h-20
                                w-28

                                -translate-y-1/2

                                rounded-full

                                bg-brand-green/[0.025]

                                blur-2xl

                                dark:bg-brand-green/[0.035]
                            "
                        />

                        {/* =================================================
                            ICON
                        ================================================= */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.8,
                            }}

                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}

                            transition={{
                                type: "spring",
                                stiffness: 520,
                                damping: 25,
                                delay: 0.02,
                            }}

                            className="
                                relative
                                z-10

                                flex
                                h-8
                                w-8
                                shrink-0

                                items-center
                                justify-center

                                rounded-[8px]

                                border

                                border-[#C5D8C0]

                                bg-[#E5EEE2]/75

                                text-editor-success

                                shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]

                                dark:border-dark-editor-border-success/35
                                dark:bg-dark-editor-surface-success
                                dark:text-dark-editor-success
                                dark:shadow-none
                            "
                        >
                            <TbClipboardCheck
                                aria-hidden="true"
                                className="
                                    text-[18px]
                                    stroke-[1.8]
                                "
                            />

                            {/* MICRO PULSE */}

                            <motion.span
                                aria-hidden="true"

                                initial={{
                                    opacity: 0,
                                    scale: 0.8,
                                }}

                                animate={{
                                    opacity: [
                                        0,
                                        0.22,
                                        0,
                                    ],

                                    scale: [
                                        0.8,
                                        1.18,
                                        1.3,
                                    ],
                                }}

                                transition={{
                                    duration: 0.5,
                                    delay: 0.05,
                                    ease: "easeOut",
                                }}

                                className="
                                    pointer-events-none

                                    absolute
                                    inset-0

                                    rounded-[8px]

                                    ring-1
                                    ring-inset

                                    ring-editor-success/25

                                    dark:ring-dark-editor-success/20
                                "
                            />
                        </motion.div>


                        {/* =================================================
                            CONTENT
                        ================================================= */}

                        <div
                            className="
                                relative
                                z-10

                                min-w-0
                            "
                        >
                            {/* TITLE */}

                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 2,
                                }}

                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}

                                transition={{
                                    duration: 0.22,
                                    delay: 0.07,
                                    ease: [0.22, 1, 0.36, 1],
                                }}

                                className="
                                    text-[13px]
                                    font-semibold
                                    leading-5
                                    tracking-[-0.015em]

                                    text-editor-success

                                    dark:text-dark-editor-success
                                "
                            >
                                Copied!
                            </motion.div>


                            {/* DESCRIPTION */}

                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 2,
                                }}

                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}

                                transition={{
                                    duration: 0.22,
                                    delay: 0.11,
                                    ease: [0.22, 1, 0.36, 1],
                                }}

                                className="
                                    mt-0.5

                                    text-[10px]
                                    leading-4

                                    text-editor-text-muted

                                    dark:text-dark-editor-text-muted
                                "
                            >
                                {classCount}{" "}
                                {classCount === 1
                                    ? "class"
                                    : "classes"}{" "}
                                copied to clipboard
                            </motion.div>
                        </div>


                        {/* =================================================
                            RIGHT GREEN ACCENT
                        ================================================= */}

                        <motion.span
                            aria-hidden="true"

                            initial={{
                                scaleY: 0,
                            }}

                            animate={{
                                scaleY: 1,
                            }}

                            transition={{
                                duration: 0.3,
                                delay: 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }}

                            className="
                                absolute

                                right-0
                                top-2.5
                                bottom-2.5

                                w-px

                                origin-center

                                bg-brand-green

                                opacity-55

                                dark:opacity-50
                            "
                        />


                        {/* =================================================
                            TOP GREEN REFLECTION
                        ================================================= */}

                        <span
                            aria-hidden="true"

                            className="
                                pointer-events-none

                                absolute

                                inset-x-3
                                top-0

                                h-px

                                bg-gradient-to-r
                                from-transparent
                                via-brand-lime/25
                                to-transparent

                                dark:via-brand-lime/12
                            "
                        />

                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}