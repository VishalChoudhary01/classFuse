"use client";

import { motion, useScroll, useTransform } from "motion/react";
import {
    FiArrowDown,
    FiArrowRight,
    FiCheck,
} from "react-icons/fi";
import { useRef } from "react";

/* =============================================================
   HERO DEMO DATA

   Deliberately unordered.

   This lets the visual communicate both ClassFuse modes:

   1. Clean
      Collapse multiline whitespace while preserving order.

   2. Tailwind Order
      Clean + arrange utilities using Tailwind's class order.
============================================================= */

const codeLines = [
    "px-5",
    "dark:bg-zinc-950",
    "items-center",
    "rounded-xl",
    "flex",
    "bg-white",
    "justify-between",
    "px-5", // deliberate duplicate
    "py-3",
    "border",
];

const cleanResult =
    "px-5 dark:bg-zinc-950 items-center rounded-xl flex bg-white justify-between py-3 border";

const sortedResult =
    "flex items-center justify-between rounded-xl border bg-white px-5 py-3 dark:bg-zinc-950";

/* =============================================================
   CODE ENTRY
============================================================= */

const lineVariants = {
    hidden: {
        opacity: 0,
        y: 12,
        filter: "blur(6px)",
    },

    visible: (index) => ({
        opacity: 1,
        y: 0,
        filter: "blur(0px)",

        transition: {
            duration: 0.55,
            delay: 0.42 + index * 0.055,
            ease: [0.22, 1, 0.36, 1],
        },
    }),
};

/* =============================================================
   HERO
============================================================= */

export default function Hero() {
    const heroRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });

    /* =========================================================
       SCROLL MOTION
    ========================================================= */

    const copyY = useTransform(
        scrollYProgress,
        [0, 0.55],
        [0, -35],
    );

    const copyOpacity = useTransform(
        scrollYProgress,
        [0, 0.5],
        [1, 0.25],
    );

    const visualY = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -55],
    );

    const scrollIndicatorOpacity = useTransform(
        scrollYProgress,
        [0, 0.18],
        [1, 0],
    );

    return (
        <section
            ref={heroRef}
            className="
                relative
                min-h-[calc(100svh-64px)]
                overflow-hidden

                bg-background
                dark:bg-dark-background
            "
        >
            {/* =====================================================
                BACKGROUND
            ===================================================== */}

            <HeroBackground />

            {/* =====================================================
                CONTENT
            ===================================================== */}

            <div
                className="
                    relative
                    z-10

                    mx-auto
                    grid
                    min-h-[calc(100svh-64px)]
                    w-full
                    max-w-[1600px]

                    grid-cols-1
                    items-center
                    gap-12

                    px-5
                    py-16

                    sm:px-8
                    sm:py-20

                    lg:grid-cols-[0.9fr_1.1fr]
                    lg:gap-10
                    lg:px-10
                    lg:py-16

                    xl:gap-16
                    xl:px-14

                    2xl:px-16
                "
            >
                {/* =================================================
                    COPY
                ================================================= */}

                <motion.div
                    style={{
                        y: copyY,
                        opacity: copyOpacity,
                    }}
                    className="
                        relative
                        z-20

                        mx-auto
                        w-full
                        max-w-[650px]

                        lg:mx-0
                    "
                >
                    {/* EYEBROW */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 8,
                            filter: "blur(5px)",
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                        }}
                        transition={{
                            duration: 0.5,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            mb-5

                            flex
                            items-center
                            gap-2.5

                            font-mono
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.16em]

                            text-foreground-muted
                            dark:text-dark-foreground-muted

                            sm:text-[11px]
                        "
                    >
                        <span
                            aria-hidden="true"
                            className="
                                relative

                                flex
                                h-2
                                w-2
                                items-center
                                justify-center
                            "
                        >
                            <span
                                className="
                                    absolute
                                    h-full
                                    w-full

                                    rounded-full

                                    bg-brand-lime/30
                                    blur-[2px]
                                "
                            />

                            <span
                                className="
                                    relative

                                    h-1.5
                                    w-1.5

                                    rounded-full

                                    bg-brand-lime
                                "
                            />
                        </span>

                        Tailwind workflow utility
                    </motion.div>

                    {/* =================================================
                        HEADING
                    ================================================= */}

                    <motion.h1
                        initial={{
                            opacity: 0,
                            y: 20,
                            filter: "blur(7px)",
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                        }}
                        transition={{
                            duration: 0.7,
                            delay: 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            max-w-[650px]

                            text-[42px]
                            font-semibold
                            leading-[0.98]
                            tracking-[-0.055em]

                            text-foreground
                            dark:text-dark-foreground

                            sm:text-[52px]
                            md:text-[60px]
                            lg:text-[58px]
                            xl:text-[68px]
                            2xl:text-[72px]
                        "
                    >
                        Turn scattered classes{" "}

                        <span className="relative inline-block">
                            into clean Tailwind.

                            <motion.span
                                aria-hidden="true"
                                initial={{
                                    scaleX: 0,
                                }}
                                animate={{
                                    scaleX: 1,
                                }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.5,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="
                                    absolute
                                    -bottom-2
                                    left-0

                                    h-[3px]
                                    w-full

                                    origin-left
                                    rounded-full

                                    bg-brand-gradient

                                    opacity-80

                                    sm:-bottom-2.5
                                "
                            />
                        </span>
                    </motion.h1>

                    {/* =================================================
                        DESCRIPTION
                    ================================================= */}

                    <motion.p
                        initial={{
                            opacity: 0,
                            y: 12,
                            filter: "blur(4px)",
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                        }}
                        transition={{
                            duration: 0.55,
                            delay: 0.2,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            mt-8
                            max-w-[560px]

                            text-[15px]
                            leading-7

                            text-foreground-muted
                            dark:text-dark-foreground-muted

                            sm:text-[16px]
                        "
                    >
                        Paste multiline Tailwind classes. ClassFuse cleans
                        whitespace, removes duplicates, and optionally sorts
                        utilities into Tailwind&apos;s recommended order.
                    </motion.p>

                    {/* =================================================
                        FEATURE MICRO ROW
                    ================================================= */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 8,
                            filter: "blur(4px)",
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.27,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            mt-5

                            flex
                            flex-wrap
                            items-center
                            gap-x-4
                            gap-y-2
                        "
                    >
                        <FeatureMicrocopy>
                            Whitespace cleaned
                        </FeatureMicrocopy>

                        <FeatureMicrocopy>
                            Duplicates removed
                        </FeatureMicrocopy>

                        <FeatureMicrocopy>
                            Optional Tailwind order
                        </FeatureMicrocopy>

                        <FeatureMicrocopy>
                            Syntax preserved
                        </FeatureMicrocopy>
                    </motion.div>

                    {/* =================================================
                        ACTIONS
                    ================================================= */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 12,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.34,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            mt-8

                            flex
                            flex-col
                            items-start
                            gap-3

                            sm:flex-row
                            sm:items-center
                        "
                    >
                        {/* PRIMARY CTA */}

                        <motion.a
                            href="/tool"
                            whileHover={{
                                y: -2,
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="
                                group
                                relative

                                flex
                                h-11
                                items-center
                                justify-center
                                gap-2

                                overflow-hidden
                                rounded-lg

                                bg-foreground
                                dark:bg-dark-foreground

                                px-5

                                text-[13px]
                                font-semibold

                                text-background
                                dark:text-dark-background

                                shadow-sm

                                transition-shadow
                                duration-200

                                hover:shadow-md

                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-focus/50

                                dark:focus-visible:ring-dark-focus/50
                            "
                        >
                            <span
                                aria-hidden="true"
                                className="
                                    absolute
                                    inset-0

                                    bg-brand-gradient

                                    opacity-0

                                    transition-opacity
                                    duration-300

                                    group-hover:opacity-100
                                "
                            />

                            <span className="relative z-10">
                                Open ClassFuse
                            </span>

                            <FiArrowRight
                                aria-hidden="true"
                                className="
                                    relative
                                    z-10

                                    text-[15px]

                                    transition-transform
                                    duration-200

                                    group-hover:translate-x-0.5
                                "
                            />
                        </motion.a>

                        {/* SECONDARY CTA */}

                        <motion.a
                            href="#how-it-works"
                            whileHover={{
                                y: -1,
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            className="
                                group

                                flex
                                h-11
                                items-center
                                gap-2

                                rounded-lg

                                px-3

                                text-[13px]
                                font-medium

                                text-foreground-muted
                                dark:text-dark-foreground-muted

                                transition-colors
                                duration-200

                                hover:text-foreground
                                dark:hover:text-dark-foreground

                                focus-visible:outline-none
                                focus-visible:ring-2
                                focus-visible:ring-focus/40

                                dark:focus-visible:ring-dark-focus/40
                            "
                        >
                            See how it works

                            <FiArrowDown
                                aria-hidden="true"
                                className="
                                    text-[14px]

                                    transition-transform
                                    duration-200

                                    group-hover:translate-y-0.5
                                "
                            />
                        </motion.a>
                    </motion.div>

                    {/* =================================================
                        MICROCOPY
                    ================================================= */}

                    <motion.p
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.46,
                        }}
                        className="
                            mt-5

                            font-mono
                            text-[10px]
                            tracking-[-0.01em]

                            text-foreground-subtle
                            dark:text-dark-foreground-subtle

                            sm:text-[11px]
                        "
                    >
                        No signup. No setup. Clean, dedupe, order, copy.
                    </motion.p>
                </motion.div>

                {/* =================================================
                    FUSE VISUAL
                ================================================= */}

                <motion.div
                    style={{
                        y: visualY,
                    }}
                    className="
                        relative

                        mx-auto

                        flex
                        min-h-[420px]
                        w-full
                        max-w-[720px]

                        items-center
                        justify-center

                        lg:min-h-[600px]

                        xl:min-h-[650px]
                    "
                >
                    <FuseField />
                </motion.div>
            </div>

            {/* =====================================================
                SCROLL INDICATOR
            ===================================================== */}

            <motion.div
                style={{
                    opacity: scrollIndicatorOpacity,
                }}
                className="
                    pointer-events-none

                    absolute
                    bottom-5
                    left-1/2
                    z-20

                    hidden
                    -translate-x-1/2

                    flex-col
                    items-center
                    gap-2

                    lg:flex
                "
            >
                <span
                    className="
                        font-mono
                        text-[9px]
                        uppercase
                        tracking-[0.16em]

                        text-foreground-subtle
                        dark:text-dark-foreground-subtle
                    "
                >
                    Scroll to see the workflow
                </span>

                <motion.span
                    animate={{
                        y: [0, 4, 0],
                    }}
                    transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <FiArrowDown
                        className="
                            text-[13px]

                            text-foreground-subtle
                            dark:text-dark-foreground-subtle
                        "
                    />
                </motion.span>
            </motion.div>
        </section>
    );
}

/* =============================================================
   SMALL FEATURE LABEL
============================================================= */

function FeatureMicrocopy({ children }) {
    return (
        <span
            className="
                flex
                items-center
                gap-1.5

                font-mono
                text-[9px]
                font-medium
                tracking-[-0.01em]

                text-foreground-subtle
                dark:text-dark-foreground-subtle

                sm:text-[10px]
            "
        >
            <FiCheck
                aria-hidden="true"
                className="
                    text-[11px]

                    text-[#39852C]
                    dark:text-brand-green
                "
            />

            {children}
        </span>
    );
}

/* =============================================================
   FUSE FIELD
============================================================= */

function FuseField() {
    const offsets = [
        "ml-[3%]",
        "ml-[30%]",
        "ml-[13%]",
        "ml-[38%]",
        "ml-[21%]",
        "ml-[44%]",
        "ml-[9%]",
        "ml-[31%]",
        "ml-[34%]",
        "ml-[18%]",
    ];

    const colors = [
        "text-[#9A6B00] dark:text-brand-yellow",
        "text-[#667D00] dark:text-brand-lime",
        "text-[#557E13] dark:text-brand-lime-green",
        "text-[#317A27] dark:text-brand-green",
        "text-[#A66C00] dark:text-brand-gold",
        "text-[#317A27] dark:text-brand-green",
        "text-[#557E13] dark:text-brand-lime-green",
        "text-[#9A6B00] dark:text-brand-yellow",
        "text-[#317A27] dark:text-brand-green",
        "text-[#2D7025] dark:text-brand-deep-green",
    ];

    return (
        <div
            className="
                relative

                h-[410px]
                w-full

                overflow-hidden

                rounded-[22px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                shadow-[0_20px_70px_rgba(24,33,22,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]

                dark:border-dark-border
                dark:bg-[#111311]
                dark:shadow-[0_24px_80px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.03)]

                sm:h-[460px]

                lg:h-[560px]
            "
        >
            {/* =====================================================
                TOP BAR
            ===================================================== */}

            <div
                aria-hidden="true"
                className="
                    absolute
                    inset-x-0
                    top-0
                    z-10

                    h-11

                    border-b
                    border-[#DDE3D9]/80

                    bg-white/35

                    dark:border-white/[0.05]
                    dark:bg-white/[0.015]
                "
            />

            {/* WINDOW DOTS */}

            <div
                aria-hidden="true"
                className="
                    absolute
                    left-5
                    top-[18px]
                    z-20

                    flex
                    items-center
                    gap-1.5
                "
            >
                <span
                    className="
                        h-1.5
                        w-1.5
                        rounded-full

                        bg-[#B9C1B5]
                        dark:bg-white/20
                    "
                />

                <span
                    className="
                        h-1.5
                        w-1.5
                        rounded-full

                        bg-[#B9C1B5]
                        dark:bg-white/20
                    "
                />

                <span
                    className="
                        h-1.5
                        w-1.5
                        rounded-full

                        bg-brand-lime
                        opacity-80
                    "
                />
            </div>

            {/* FILE LABEL */}

            <div
                className="
                    absolute
                    right-5
                    top-[14px]
                    z-20

                    font-mono
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.12em]

                    text-[#8A9486]
                    dark:text-white/30
                "
            >
                className
            </div>

            {/* =====================================================
                INTERNAL GRID
            ===================================================== */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    inset-0

                    opacity-[0.035]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:44px_44px]

                    text-[#53604E]

                    dark:text-white
                    dark:opacity-[0.025]
                "
            />

            {/* =====================================================
                AMBIENT LIGHT
            ===================================================== */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    left-[58%]
                    top-[47%]

                    h-[330px]
                    w-[330px]

                    -translate-x-1/2
                    -translate-y-1/2

                    rounded-full

                    bg-brand-lime/[0.08]

                    blur-[100px]

                    sm:h-[430px]
                    sm:w-[430px]

                    dark:bg-brand-lime/[0.045]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    left-[18%]
                    top-[30%]

                    h-[180px]
                    w-[180px]

                    rounded-full

                    bg-brand-yellow/[0.055]

                    blur-[90px]

                    dark:bg-brand-yellow/[0.025]
                "
            />

            {/* =====================================================
                GUIDE LINE
            ===================================================== */}

            <motion.div
                aria-hidden="true"
                initial={{
                    opacity: 0,
                    scaleX: 0,
                }}
                animate={{
                    opacity: 1,
                    scaleX: 1,
                }}
                transition={{
                    duration: 1,
                    delay: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="
                    absolute
                    left-[8%]
                    right-[5%]
                    top-[51%]

                    h-px

                    origin-left

                    bg-gradient-to-r
                    from-transparent
                    via-[#AEB8AA]
                    to-transparent

                    opacity-55

                    dark:via-white/20
                    dark:opacity-50
                "
            />

            {/* =====================================================
                SCATTERED CODE
            ===================================================== */}

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-[110px]
                    top-11

                    flex
                    flex-col
                    justify-center

                    gap-2.5

                    pl-[7%]

                    sm:gap-3
                    sm:pl-[8%]

                    lg:gap-4
                "
            >
                {codeLines.map((line, index) => (
                    <motion.div
                        key={`${line}-${index}`}
                        custom={index}
                        variants={lineVariants}
                        initial="hidden"
                        animate="visible"
                        className={`
                            ${offsets[index]}
                            ${colors[index]}

                            relative
                            w-fit

                            font-mono
                            text-[12px]
                            font-semibold
                            tracking-[-0.02em]

                            sm:text-[13px]

                            lg:text-[14px]
                        `}
                    >
                        <span
                            aria-hidden="true"
                            className="
                                absolute
                                -left-3
                                top-1/2

                                h-1
                                w-1

                                -translate-y-1/2

                                rounded-full

                                bg-current

                                opacity-45
                            "
                        />

                        {line}
                    </motion.div>
                ))}
            </div>

            {/* =====================================================
                RESULT SURFACE
            ===================================================== */}

            <motion.div
                initial={{
                    opacity: 0,
                    y: 8,
                    filter: "blur(5px)",
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                }}
                transition={{
                    duration: 0.65,
                    delay: 1.05,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="
                    absolute
                    inset-x-0
                    bottom-0

                    border-t
                    border-[#D8DFD4]

                    bg-[#E8ECE5]/95

                    px-[7%]
                    py-3

                    backdrop-blur-md

                    dark:border-white/[0.06]
                    dark:bg-[#0C0E0C]/95

                    sm:px-[8%]
                "
            >
                {/* RESULT HEADER */}

                <div
                    className="
                        mb-2

                        flex
                        items-center
                        justify-between
                        gap-4
                    "
                >
                    <div
                        className="
                            flex
                            items-center
                            gap-2

                            font-mono
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-[0.14em]

                            text-[#657061]
                            dark:text-white/35
                        "
                    >
                        <span
                            className="
                                h-1
                                w-1

                                rounded-full

                                bg-[#39852C]
                                dark:bg-brand-green
                            "
                        />

                        Clean result
                    </div>

                    <div className="flex items-center gap-2">
                        <motion.div
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2, duration: 0.45 }}
                            className="
                                flex items-center gap-1.5 rounded-full
                                border border-[#39852C]/20 bg-[#39852C]/[0.07]
                                px-2 py-1 font-mono text-[8px] font-semibold
                                uppercase tracking-[0.1em] text-[#317A27]
                                dark:border-brand-green/20 dark:bg-brand-green/[0.06]
                                dark:text-brand-green
                            "
                        >
                            <FiCheck aria-hidden="true" className="text-[9px]" />
                            Duplicates removed
                        </motion.div>

                        {/* NEW USP */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                x: 5,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                            }}
                            transition={{
                                delay: 1.3,
                                duration: 0.45,
                            }}
                            className="
                            flex
                            items-center
                            gap-1.5

                            rounded-full

                            border
                            border-[#91C826]/25

                            bg-[#91C826]/10

                            px-2
                            py-1

                            font-mono
                            text-[8px]
                            font-semibold
                            uppercase
                            tracking-[0.1em]

                            text-[#557E13]

                            dark:border-brand-lime/20
                            dark:bg-brand-lime/[0.07]
                            dark:text-brand-lime
                        "
                        >
                            <span
                                className="
                                h-1
                                w-1
                                rounded-full

                                bg-current
                            "
                            />

                            Tailwind order available
                        </motion.div>
                    </div>
                </div>

                {/* CLEAN OUTPUT */}

                <div
                    className="
                        relative

                        overflow-hidden

                        whitespace-nowrap

                        font-mono
                        text-[10px]
                        font-medium
                        leading-6

                        text-[#4D574A]

                        dark:text-dark-foreground-muted

                        sm:text-[11px]

                        lg:text-[12px]
                    "
                >
                    {cleanResult}

                    <div
                        aria-hidden="true"
                        className="
                            pointer-events-none

                            absolute
                            inset-y-0
                            right-0

                            w-24

                            bg-gradient-to-l
                            from-[#E8ECE5]
                            via-[#E8ECE5]/90
                            to-transparent

                            dark:from-[#0C0E0C]
                            dark:via-[#0C0E0C]/90
                        "
                    />
                </div>

                {/* SORTED PREVIEW */}

                <motion.div
                    initial={{
                        opacity: 0,
                        height: 0,
                        y: 4,
                    }}
                    animate={{
                        opacity: 1,
                        height: "auto",
                        y: 0,
                    }}
                    transition={{
                        duration: 0.55,
                        delay: 1.55,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                        overflow-hidden
                    "
                >
                    <div
                        className="
                            mt-2

                            flex
                            items-center
                            gap-2

                            border-t
                            border-[#CFD7CB]/80

                            pt-2

                            dark:border-white/[0.05]
                        "
                    >
                        <span
                            className="
                                shrink-0

                                font-mono
                                text-[8px]
                                font-semibold
                                uppercase
                                tracking-[0.12em]

                                text-[#557E13]

                                dark:text-brand-lime
                            "
                        >
                            Tailwind order
                        </span>

                        <FiArrowRight
                            aria-hidden="true"
                            className="
                                shrink-0

                                text-[10px]

                                text-[#557E13]

                                dark:text-brand-lime
                            "
                        />

                        <div
                            className="
                                relative

                                min-w-0
                                overflow-hidden

                                whitespace-nowrap

                                font-mono
                                text-[9px]
                                font-medium

                                text-[#394336]

                                dark:text-dark-foreground

                                sm:text-[10px]
                            "
                        >
                            {sortedResult}

                            <div
                                aria-hidden="true"
                                className="
                                    pointer-events-none

                                    absolute
                                    inset-y-0
                                    right-0

                                    w-16

                                    bg-gradient-to-l
                                    from-[#E8ECE5]
                                    to-transparent

                                    dark:from-[#0C0E0C]
                                "
                            />
                        </div>
                    </div>
                </motion.div>

                {/* BRAND LINE */}

                <motion.div
                    initial={{
                        scaleX: 0,
                    }}
                    animate={{
                        scaleX: 1,
                    }}
                    transition={{
                        duration: 0.8,
                        delay: 1.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                        mt-2

                        h-px
                        w-full

                        origin-left

                        bg-brand-gradient

                        opacity-70
                    "
                />
            </motion.div>

            {/* INNER BORDER */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    inset-[1px]

                    rounded-[21px]

                    ring-1
                    ring-white/60

                    dark:ring-white/[0.025]
                "
            />
        </div>
    );
}

/* =============================================================
   BACKGROUND
============================================================= */

function HeroBackground() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none

                absolute
                inset-0

                overflow-hidden
            "
        >
            {/* PAGE GRID */}

            <div
                className="
                    absolute
                    inset-0

                    opacity-[0.022]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:56px_56px]

                    text-foreground

                    dark:text-dark-foreground
                    dark:opacity-[0.045]
                "
            />

            {/* LEFT WARM ATMOSPHERE */}

            <div
                className="
                    absolute
                    -left-[15%]
                    top-[5%]

                    h-[500px]
                    w-[500px]

                    rounded-full

                    bg-brand-yellow/[0.025]

                    blur-[120px]

                    dark:bg-brand-yellow/[0.02]
                "
            />

            {/* RIGHT BRAND ATMOSPHERE */}

            <div
                className="
                    absolute
                    right-[-10%]
                    top-[12%]

                    h-[600px]
                    w-[600px]

                    rounded-full

                    bg-brand-lime/[0.04]

                    blur-[140px]

                    dark:bg-brand-lime/[0.03]

                    lg:h-[800px]
                    lg:w-[800px]
                "
            />

            {/* BOTTOM FADE */}

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0

                    h-40

                    bg-gradient-to-t
                    from-background
                    to-transparent

                    dark:from-dark-background
                "
            />
        </div>
    );
}