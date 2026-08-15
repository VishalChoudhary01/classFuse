"use client";

import { motion } from "motion/react";

function SyntaxButton({
    example,
    active,
    onClick,
    layoutId = "syntax-active-pill",
}) {
    return (
        <motion.button
            type="button"
            onClick={onClick}
            whileTap={{ scale: 0.985 }}
            transition={{
                type: "spring",
                stiffness: 420,
                damping: 30,
                mass: 0.55,
            }}
            className="
                group
                relative

                flex
                shrink-0
                items-center
                gap-3

                overflow-hidden
                rounded-lg

                border
                border-transparent

                px-3
                py-2.5

                text-left

                lg:w-full
            "
        >
            {/* =================================================
                FLOATING ACTIVE BACKGROUND
            ================================================= */}

            {active && (
                <motion.span
                    layoutId={layoutId}
                    transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                        mass: 0.65,
                    }}
                    className="
                        absolute
                        inset-0
                        z-0

                        rounded-lg

                        border
                        border-[#C8D0C4]

                        bg-[#D8DED4]

                        shadow-[0_3px_10px_rgba(35,45,32,0.08),inset_0_1px_0_rgba(255,255,255,0.55)]

                        dark:border-brand-lime/10
                        dark:bg-brand-lime/[0.055]
                        dark:shadow-none
                    "
                />
            )}

            {/* =================================================
                FLOATING BRAND INDICATOR
            ================================================= */}

            {active && (
                <motion.span
                    layoutId={`${layoutId}-indicator`}
                    transition={{
                        type: "spring",
                        stiffness: 440,
                        damping: 32,
                        mass: 0.5,
                    }}
                    className="
                        absolute
                        left-0
                        top-2
                        bottom-2

                        z-10

                        w-[2px]

                        rounded-full

                        bg-brand-gradient
                    "
                />
            )}

            {/* =================================================
                CODE TOKEN
            ================================================= */}

            <motion.span
                animate={{
                    y: active ? 0 : 0,
                    scale: active ? 1 : 0.98,
                }}
                transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 28,
                }}
                className={`
                    relative
                    z-10

                    flex
                    h-8
                    min-w-8
                    items-center
                    justify-center

                    rounded-md

                    border

                    px-1.5

                    font-mono
                    text-[9px]
                    font-semibold

                    transition-all
                    duration-300

                    ${active
                        ? `
                                border-[#BCC6B8]
                                bg-[#EEF1EB]

                                text-[#4F6810]

                                shadow-[0_1px_3px_rgba(30,40,27,0.06)]

                                dark:border-brand-lime/10
                                dark:bg-brand-lime/[0.05]
                                dark:text-brand-lime
                                dark:shadow-none
                            `
                        : `
                                border-[#DCE2D8]
                                bg-white/35

                                text-[#727E6E]

                                group-hover:border-[#D2D9CE]
                                group-hover:bg-white/55
                                group-hover:text-[#557E13]

                                dark:border-dark-border
                                dark:bg-white/[0.02]
                                dark:text-dark-foreground-subtle

                                dark:group-hover:bg-white/[0.035]
                                dark:group-hover:text-dark-foreground
                            `
                    }
                `}
            >
                {example.short}
            </motion.span>

            {/* =================================================
                LABEL
            ================================================= */}

            <motion.span
                animate={{
                    x: active ? 1 : 0,
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                }}
                className={`
                    relative
                    z-10

                    whitespace-nowrap

                    text-[11px]
                    font-medium

                    transition-colors
                    duration-300

                    ${active
                        ? `
                                text-[#20251F]

                                dark:text-dark-foreground
                            `
                        : `
                                text-foreground-muted

                                dark:text-dark-foreground-muted
                            `
                    }
                `}
            >
                {example.label}
            </motion.span>
        </motion.button>
    );
}

export default SyntaxButton;