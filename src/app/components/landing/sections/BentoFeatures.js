"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    FiArrowRight,
    FiCheck,
    FiCopy,
    FiMoon,
    FiSun,
    FiZap,
    FiSliders,
    FiLayers,
} from "react-icons/fi";

/* =============================================================
   DEMO DATA

   Intentionally contains duplicate utilities so the UI can
   demonstrate ClassFuse's duplicate cleanup.
============================================================= */

const multiline = [
    "-right-[20%]",
    "absolute",
    "top-[8%]",
    "h-[65vw]",
    "w-[65vw]",
    "rounded-full",
    "bg-red-500",
    "absolute",
    "blur-[80px]",
    "max-md:-right-[55%]",
    "[&>span]:text-white",
    "rounded-full",
];

/* =============================================================
   DEDUPLICATION

   Keeps the FIRST occurrence of every utility.

   Input:
   flex px-4 flex gap-4 px-4

   Output:
   flex px-4 gap-4
============================================================= */

function removeDuplicates(classes) {
    return [...new Set(classes)];
}

const uniqueClasses = removeDuplicates(multiline);

/*
    Default ClassFuse result:

    1. whitespace normalized
    2. duplicate utilities removed
    3. remaining utility order preserved
*/

const cleanClasses = uniqueClasses.join(" ");

/*
    Demo result representing the optional Tailwind Order action.

    In the real editor, replace this with your actual
    Tailwind sorting function.
*/

const orderedClasses = [
    "absolute",
    "-right-[20%]",
    "top-[8%]",
    "h-[65vw]",
    "w-[65vw]",
    "rounded-full",
    "bg-red-500",
    "blur-[80px]",
    "max-md:-right-[55%]",
    "[&>span]:text-white",
];

const orderedClassString = orderedClasses.join(" ");

const duplicateCount =
    multiline.length - uniqueClasses.length;

/* =============================================================
   MAIN SECTION
============================================================= */

export default function BentoFeatures() {
    return (
        <section
            className="
                relative
                overflow-hidden

                border-t
                border-border
                dark:border-dark-border

                bg-background
                dark:bg-dark-background

                py-24
                sm:py-28
                lg:py-32
            "
        >
            <SectionBackground />

            <div
                className="
                    relative z-10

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
                    INTRO
                ================================================= */}

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-8

                        lg:grid-cols-[0.72fr_1.28fr]
                        lg:items-end
                        lg:gap-16
                    "
                >
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 10,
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
                            duration: 0.5,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            flex
                            items-center
                            gap-3

                            font-mono
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.16em]

                            text-foreground-muted
                            dark:text-dark-foreground-muted
                        "
                    >
                        <span
                            className="
                                text-[#668000]
                                dark:text-brand-lime
                            "
                        >
                            03
                        </span>

                        <span
                            className="
                                h-px
                                w-7

                                bg-border-strong
                                dark:bg-dark-border-strong
                            "
                        />

                        Built to stay out of your way
                    </motion.div>

                    <div>
                        <motion.h2
                            initial={{
                                opacity: 0,
                                y: 18,
                                filter: "blur(6px)",
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                filter: "blur(0px)",
                            }}
                            viewport={{
                                once: true,
                                amount: 0.5,
                            }}
                            transition={{
                                duration: 0.65,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="
                                max-w-[760px]

                                text-[38px]
                                font-semibold
                                leading-[1.02]
                                tracking-[-0.05em]

                                text-foreground
                                dark:text-dark-foreground

                                sm:text-[48px]
                                lg:text-[56px]
                                xl:text-[62px]
                            "
                        >
                            Clean when you need it.

                            <span
                                className="
                                    mt-1
                                    block

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted
                                "
                            >
                                Ordered when you want it.
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{
                                opacity: 0,
                                y: 10,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.5,
                            }}
                            transition={{
                                duration: 0.55,
                                delay: 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="
                                mt-6
                                max-w-[680px]

                                text-[14px]
                                leading-7

                                text-foreground-muted
                                dark:text-dark-foreground-muted

                                sm:text-[15px]
                            "
                        >
                            Paste messy Tailwind classes and get one
                            clean line instantly. Extra whitespace and
                            duplicate utilities disappear while your
                            remaining class order stays untouched —
                            unless you choose Tailwind order.
                        </motion.p>
                    </div>
                </div>

                {/* =================================================
                    BENTO GRID
                ================================================= */}

                <div
                    className="
                        mt-14

                        grid
                        grid-cols-1
                        gap-3

                        md:grid-cols-2

                        lg:mt-20
                        lg:grid-cols-12
                        lg:grid-rows-[260px_260px]
                    "
                >
                    {/* LARGE WORKFLOW */}

                    <FeatureCard
                        className="
                            min-h-[470px]

                            md:col-span-2

                            lg:col-span-7
                            lg:row-span-2
                            lg:min-h-0
                        "
                    >
                        <WorkflowDemo />
                    </FeatureCard>

                    {/* INSTANT */}

                    <FeatureCard
                        className="
                            min-h-[250px]

                            lg:col-span-5
                            lg:min-h-0
                        "
                    >
                        <InstantFeature />
                    </FeatureCard>

                    {/* ORDER */}

                    <FeatureCard
                        className="
                            min-h-[250px]

                            lg:col-span-3
                            lg:min-h-0
                        "
                    >
                        <OrderFeature />
                    </FeatureCard>

                    {/* COPY */}

                    <FeatureCard
                        className="
                            min-h-[250px]

                            lg:col-span-2
                            lg:min-h-0
                        "
                    >
                        <CopyFeature />
                    </FeatureCard>
                </div>

                {/* =================================================
                    SMALL FEATURE STRIP
                ================================================= */}

                <div
                    className="
                        mt-3

                        grid
                        grid-cols-1
                        gap-3

                        sm:grid-cols-2
                        lg:grid-cols-3
                    "
                >
                    {/* NEW — DUPLICATE REMOVAL */}

                    <DuplicateFeature />

                    <SmallFeature
                        index="02"
                        title="Tailwind-friendly"
                        description="Variants, arbitrary values, and the remaining utility order stay intact."
                    />

                    <ThemeFeature />
                </div>
            </div>
        </section>
    );
}

/* =============================================================
   FEATURE CARD
============================================================= */

function FeatureCard({
    children,
    className = "",
}) {
    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 18,
                filter: "blur(5px)",
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}
            viewport={{
                once: true,
                amount: 0.2,
            }}
            whileHover={{
                y: -3,
            }}
            transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={`
                group
                relative
                overflow-hidden
                rounded-[20px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                shadow-[0_16px_55px_rgba(24,33,22,0.055),inset_0_1px_0_rgba(255,255,255,0.9)]

                transition-[border-color,box-shadow]
                duration-300

                hover:border-[#CCD5C8]
                hover:shadow-[0_22px_70px_rgba(24,33,22,0.075),inset_0_1px_0_rgba(255,255,255,0.95)]

                dark:border-dark-border
                dark:bg-dark-editor
                dark:shadow-none

                dark:hover:border-dark-border-strong

                ${className}
            `}
        >
            <CardGrid />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    inset-[1px]
                    rounded-[19px]

                    ring-1
                    ring-white/50

                    dark:ring-white/[0.02]
                "
            />

            {children}
        </motion.article>
    );
}

/* =============================================================
   LARGE WORKFLOW

   multiline
       ↓
   remove duplicates
       ↓
   one clean line
       ↓
   optional Tailwind order
============================================================= */

function WorkflowDemo() {
    const [ordered, setOrdered] = useState(false);

    const result = ordered
        ? orderedClassString
        : cleanClasses;

    return (
        <div
            className="
                relative z-10

                flex h-full
                flex-col

                p-6
                sm:p-7
                lg:p-8
            "
        >
            {/* HEADER */}

            <div
                className="
                    flex
                    items-start
                    justify-between
                    gap-6
                "
            >
                <div>
                    <div
                        className="
                            font-mono
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-[0.14em]

                            text-[#668000]
                            dark:text-brand-lime
                        "
                    >
                        Core workflow
                    </div>

                    <h3
                        className="
                            mt-3

                            text-[24px]
                            font-semibold
                            tracking-[-0.035em]

                            text-foreground
                            dark:text-dark-foreground

                            sm:text-[28px]
                        "
                    >
                        Paste. Clean. Copy.
                    </h3>

                    <p
                        className="
                            mt-2
                            max-w-[480px]

                            text-[13px]
                            leading-6

                            text-foreground-muted
                            dark:text-dark-foreground-muted
                        "
                    >
                        Whitespace and duplicate utilities
                        disappear automatically. Tailwind
                        ordering stays optional.
                    </p>
                </div>

                <span
                    className="
                        hidden

                        rounded-full

                        border
                        border-[#D5DDD1]

                        bg-white/45

                        px-2.5
                        py-1.5

                        font-mono
                        text-[8px]
                        font-semibold
                        uppercase
                        tracking-[0.1em]

                        text-[#778273]

                        dark:border-dark-border
                        dark:bg-white/[0.025]
                        dark:text-dark-foreground-subtle

                        sm:block
                    "
                >
                    Live preview
                </span>
            </div>

            {/* WORKSPACE */}

            <div
                className="
                    mt-7

                    grid
                    flex-1
                    grid-cols-1
                    gap-3

                    md:grid-cols-2
                "
            >
                {/* =================================================
                    MULTILINE INPUT
                ================================================= */}

                <div
                    className="
                        relative

                        min-h-[220px]

                        overflow-hidden

                        rounded-xl

                        border
                        border-[#D6DDD2]

                        bg-[#E8ECE5]/80

                        dark:border-white/[0.06]
                        dark:bg-black/15
                    "
                >
                    {/* PANEL HEADER */}

                    <div
                        className="
                            flex
                            h-11
                            items-center
                            justify-between

                            border-b
                            border-[#D6DDD2]

                            px-4

                            dark:border-white/[0.06]
                        "
                    >
                        <div
                            className="
                                flex
                                items-center
                                gap-2
                            "
                        >
                            <span
                                className="
                                    h-1.5
                                    w-1.5
                                    rounded-full
                                    bg-brand-lime
                                "
                            />

                            <span
                                className="
                                    font-mono
                                    text-[8px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.12em]

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted
                                "
                            >
                                Multi-line
                            </span>
                        </div>

                        <span
                            className="
                                font-mono
                                text-[8px]

                                text-foreground-subtle
                                dark:text-dark-foreground-subtle
                            "
                        >
                            {multiline.length} utilities
                        </span>
                    </div>

                    {/* INPUT CONTENT */}

                    <div
                        className="
                            classfuse-scrollbar

                            max-h-[260px]

                            overflow-y-auto
                            overflow-x-hidden

                            p-5
                        "
                    >
                        <div
                            className="
                                flex
                                flex-col
                                gap-2.5
                            "
                        >
                            {multiline.map(
                                (item, index) => {
                                    const isDuplicate =
                                        multiline.indexOf(
                                            item
                                        ) !== index;

                                    return (
                                        <motion.span
                                            key={`${item}-${index}`}
                                            initial={{
                                                opacity: 0,
                                                x: -8,
                                            }}
                                            whileInView={{
                                                opacity: 1,
                                                x: 0,
                                            }}
                                            viewport={{
                                                once: true,
                                            }}
                                            transition={{
                                                duration: 0.3,
                                                delay:
                                                    index *
                                                    0.025,
                                            }}
                                            className={`
                                                flex
                                                w-fit
                                                items-center
                                                gap-2

                                                font-mono
                                                text-[10px]
                                                font-medium

                                                ${isDuplicate
                                                    ? `
                                                            text-[#A06B00]
                                                            line-through
                                                            decoration-[#A06B00]/45

                                                            dark:text-brand-gold
                                                            dark:decoration-brand-gold/40
                                                        `
                                                    : index ===
                                                        0
                                                        ? "ml-8 text-[#9A6B00] dark:text-brand-gold"
                                                        : index ===
                                                            1
                                                            ? "text-[#667D00] dark:text-brand-lime"
                                                            : index ===
                                                                2
                                                                ? "ml-4 text-[#557E13] dark:text-brand-lime-green"
                                                                : index %
                                                                    3 ===
                                                                    0
                                                                    ? "ml-7 text-[#317A27] dark:text-brand-green"
                                                                    : index %
                                                                        2 ===
                                                                        0
                                                                        ? "ml-3 text-[#667D00] dark:text-brand-lime"
                                                                        : "text-[#53604E] dark:text-dark-foreground-muted"
                                                }
                                            `}
                                        >
                                            {item}

                                            {isDuplicate && (
                                                <span
                                                    className="
                                                        rounded-full

                                                        border
                                                        border-[#D9CDA8]

                                                        px-1.5
                                                        py-0.5

                                                        text-[6px]
                                                        uppercase
                                                        tracking-[0.08em]

                                                        text-[#8A6A14]

                                                        dark:border-brand-gold/15
                                                        dark:text-brand-gold/70
                                                    "
                                                >
                                                    duplicate
                                                </span>
                                            )}
                                        </motion.span>
                                    );
                                }
                            )}
                        </div>
                    </div>
                </div>

                {/* =================================================
                    CLEAN OUTPUT
                ================================================= */}

                <div
                    className="
                        relative

                        min-h-[220px]

                        overflow-hidden

                        rounded-xl

                        border
                        border-[#D2DFCE]

                        bg-[#E6EEE3]/85

                        dark:border-brand-green/10
                        dark:bg-brand-green/[0.025]
                    "
                >
                    {/* PANEL HEADER */}

                    <div
                        className="
                            flex
                            min-h-11
                            items-center
                            justify-between
                            gap-3

                            border-b
                            border-[#D2DFCE]

                            px-4
                            py-2

                            dark:border-brand-green/10
                        "
                    >
                        <div
                            className="
                                flex
                                min-w-0
                                items-center
                                gap-2
                            "
                        >
                            <motion.span
                                animate={{
                                    scale: [
                                        1,
                                        1.25,
                                        1,
                                    ],
                                    opacity: [
                                        0.65,
                                        1,
                                        0.65,
                                    ],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                                className="
                                    h-1.5
                                    w-1.5
                                    shrink-0

                                    rounded-full

                                    bg-[#39852C]
                                    dark:bg-brand-green
                                "
                            />

                            <span
                                className="
                                    font-mono
                                    text-[8px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.12em]

                                    text-[#347629]
                                    dark:text-brand-green
                                "
                            >
                                Clean output
                            </span>

                            <span
                                className="
                                    hidden

                                    font-mono
                                    text-[8px]

                                    text-foreground-subtle
                                    dark:text-dark-foreground-subtle

                                    sm:inline
                                "
                            >
                                Ready
                            </span>
                        </div>

                        {/* TAILWIND ORDER BUTTON */}

                        <motion.button
                            type="button"
                            onClick={() =>
                                setOrdered(
                                    (current) =>
                                        !current
                                )
                            }
                            whileHover={{
                                y: -1,
                            }}
                            whileTap={{
                                scale: 0.96,
                            }}
                            className={`
                                flex
                                shrink-0
                                items-center
                                gap-1.5

                                rounded-md
                                border

                                px-2.5
                                py-1.5

                                font-mono
                                text-[8px]
                                font-semibold

                                transition-colors

                                ${ordered
                                    ? `
                                            border-[#BFD4B8]
                                            bg-[#DCE8D8]
                                            text-[#347629]

                                            dark:border-brand-green/20
                                            dark:bg-brand-green/10
                                            dark:text-brand-green
                                        `
                                    : `
                                            border-[#D3DBCF]
                                            bg-white/40
                                            text-[#687564]

                                            hover:bg-white/70
                                            hover:text-[#43513F]

                                            dark:border-dark-border
                                            dark:bg-white/[0.025]
                                            dark:text-dark-foreground-muted

                                            dark:hover:bg-white/[0.05]
                                            dark:hover:text-dark-foreground
                                        `
                                }
                            `}
                        >
                            {ordered ? (
                                <FiCheck className="text-[10px]" />
                            ) : (
                                <FiSliders className="text-[10px]" />
                            )}

                            {ordered
                                ? "Ordered"
                                : "Tailwind order"}
                        </motion.button>
                    </div>

                    {/* OUTPUT */}

                    <div
                        className="
                            flex
                            min-h-[175px]
                            flex-col

                            p-5
                        "
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={
                                    ordered
                                        ? "ordered"
                                        : "original"
                                }
                                initial={{
                                    opacity: 0,
                                    y: 5,
                                    filter:
                                        "blur(3px)",
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    filter:
                                        "blur(0px)",
                                }}
                                exit={{
                                    opacity: 0,
                                    y: -4,
                                }}
                                transition={{
                                    duration: 0.3,
                                    ease: [
                                        0.22,
                                        1,
                                        0.36,
                                        1,
                                    ],
                                }}
                                className="
                                    min-w-0
                                    flex-1
                                "
                            >
                                <div
                                    className="
                                        classfuse-scrollbar

                                        max-h-[130px]
                                        overflow-auto

                                        pb-2
                                    "
                                >
                                    <p
                                        className="
                                            min-w-[420px]

                                            font-mono
                                            text-[10px]
                                            font-medium
                                            leading-6

                                            text-[#43513F]
                                            dark:text-dark-foreground
                                        "
                                    >
                                        {result}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* STATUS */}

                        <div
                            className="
                                mt-auto

                                flex
                                flex-wrap
                                items-center
                                gap-x-3
                                gap-y-1

                                pt-4
                            "
                        >
                            <span
                                className="
                                    flex
                                    items-center
                                    gap-1.5

                                    font-mono
                                    text-[8px]
                                    font-medium

                                    text-[#347629]
                                    dark:text-brand-green
                                "
                            >
                                <FiCheck className="text-[9px]" />

                                {duplicateCount} duplicates removed
                            </span>

                            <span
                                className="
                                    text-[8px]
                                    text-foreground-subtle
                                    dark:text-dark-foreground-subtle
                                "
                            >
                                •
                            </span>

                            <AnimatePresence mode="wait">
                                {ordered ? (
                                    <motion.span
                                        key="ordered-status"
                                        initial={{
                                            opacity: 0,
                                        }}
                                        animate={{
                                            opacity: 1,
                                        }}
                                        exit={{
                                            opacity: 0,
                                        }}
                                        className="
                                            flex
                                            items-center
                                            gap-1.5

                                            font-mono
                                            text-[8px]

                                            text-[#347629]
                                            dark:text-brand-green
                                        "
                                    >
                                        <FiCheck />

                                        Tailwind order applied
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="preserved-status"
                                        initial={{
                                            opacity: 0,
                                        }}
                                        animate={{
                                            opacity: 1,
                                        }}
                                        exit={{
                                            opacity: 0,
                                        }}
                                        className="
                                            flex
                                            items-center
                                            gap-1.5

                                            font-mono
                                            text-[8px]

                                            text-foreground-subtle
                                            dark:text-dark-foreground-subtle
                                        "
                                    >
                                        <FiCheck />

                                        Remaining order preserved
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <motion.div
                        animate={{
                            scaleX: ordered
                                ? 1
                                : 0.45,
                            opacity: ordered
                                ? 1
                                : 0.55,
                        }}
                        transition={{
                            duration: 0.5,
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1,
                            ],
                        }}
                        className="
                            absolute
                            bottom-0
                            left-0
                            right-0

                            h-px

                            origin-left

                            bg-brand-gradient
                        "
                    />
                </div>
            </div>

            {/* WORKFLOW FOOTER */}

            <div
                className="
                    mt-4

                    flex
                    flex-wrap
                    items-center
                    gap-x-3
                    gap-y-2

                    font-mono
                    text-[8px]
                    font-medium
                    uppercase
                    tracking-[0.08em]

                    text-foreground-subtle
                    dark:text-dark-foreground-subtle
                "
            >
                <span>Paste</span>

                <FiArrowRight className="text-[9px]" />

                <span
                    className="
                        text-[#668000]
                        dark:text-brand-lime
                    "
                >
                    Deduplicate
                </span>

                <FiArrowRight className="text-[9px]" />

                <span>One line</span>

                <FiArrowRight className="text-[9px]" />

                <span
                    className="
                        text-[#668000]
                        dark:text-brand-lime
                    "
                >
                    Order optional
                </span>

                <FiArrowRight className="text-[9px]" />

                <span>Copy</span>
            </div>
        </div>
    );
}

/* =============================================================
   INSTANT FEATURE
   Smooth infinite background scan
============================================================= */

function InstantFeature() {
    return (
        <div
            className="
                relative z-10

                flex h-full
                flex-col
                justify-between

                p-6
            "
        >
            {/* =================================================
                HEADER
            ================================================= */}

            <div
                className="
                    flex
                    items-start
                    justify-between
                    gap-4
                "
            >
                <div>
                    <div
                        className="
                            font-mono
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-[0.13em]

                            text-[#668000]
                            dark:text-brand-lime
                        "
                    >
                        Instant conversion
                    </div>

                    <h3
                        className="
                            mt-2

                            text-[22px]
                            font-semibold
                            tracking-[-0.035em]

                            text-foreground
                            dark:text-dark-foreground
                        "
                    >
                        Paste it. It&apos;s ready.
                    </h3>
                </div>

                <FiZap
                    className="
                        shrink-0
                        text-[17px]

                        text-[#667D00]
                        dark:text-brand-lime
                    "
                />
            </div>

            {/* =================================================
                LIVE CONVERSION PREVIEW
            ================================================= */}

            <div
                className="
                    relative

                    mt-8
                    overflow-hidden

                    rounded-lg

                    border
                    border-[#D7DED3]

                    bg-[#E8ECE5]/75

                    px-4
                    py-3

                    dark:border-white/[0.05]
                    dark:bg-black/15
                "
            >
                {/* =============================================
                    SMOOTH INFINITE SCANNER

                    Important:
                    - Two glows instead of one
                    - Both travel together
                    - Linear movement
                    - No repeatDelay
                    - Second glow fills the reset gap
                ============================================= */}

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none

                        absolute
                        inset-0

                        overflow-hidden
                    "
                >
                    <motion.div
                        animate={{
                            x: ["0%", "-50%"],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="
                            absolute
                            inset-y-0
                            left-0

                            flex
                            w-[200%]
                        "
                    >
                        {/* FIRST LOOP */}

                        <div
                            className="
                                relative
                                h-full
                                w-1/2
                                shrink-0
                            "
                        >
                            <div
                                className="
                                    absolute
                                    inset-y-0
                                    left-[-15%]

                                    w-[30%]

                                    bg-gradient-to-r
                                    from-transparent
                                    via-brand-lime/[0.08]
                                    to-transparent

                                    blur-[2px]
                                "
                            />
                        </div>

                        {/* SECOND IDENTICAL LOOP */}

                        <div
                            className="
                                relative
                                h-full
                                w-1/2
                                shrink-0
                            "
                        >
                            <div
                                className="
                                    absolute
                                    inset-y-0
                                    left-[-15%]

                                    w-[30%]

                                    bg-gradient-to-r
                                    from-transparent
                                    via-brand-lime/[0.08]
                                    to-transparent

                                    blur-[2px]
                                "
                            />
                        </div>
                    </motion.div>
                </div>

                {/* =============================================
                    SUBTLE STATIC CENTER GLOW

                    Keeps the field from feeling completely
                    empty between moving highlights.
                ============================================= */}

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none

                        absolute
                        inset-y-0
                        left-[14%]

                        w-[20%]

                        bg-brand-lime/[0.015]

                        blur-xl

                        dark:bg-brand-lime/[0.012]
                    "
                />

                {/* =============================================
                    CLASS STRING
                ============================================= */}

                <div
                    className="
                        classfuse-scrollbar

                        relative z-10

                        overflow-x-auto
                        overflow-y-hidden

                        pb-1

                        font-mono
                        text-[10px]
                        leading-5

                        text-[#4D5949]
                        dark:text-dark-foreground-muted
                    "
                >
                    <span className="whitespace-nowrap">
                        flex items-center justify-between gap-4
                    </span>
                </div>
            </div>
        </div>
    );
}

/* =============================================================
   ORDER FEATURE
============================================================= */

function OrderFeature() {
    const [ordered, setOrdered] =
        useState(false);

    return (
        <div
            className="
                relative z-10

                flex h-full
                flex-col
                justify-between

                p-6
            "
        >
            <div>
                <div
                    className="
                        font-mono
                        text-[9px]
                        font-semibold
                        uppercase
                        tracking-[0.13em]

                        text-[#668000]
                        dark:text-brand-lime
                    "
                >
                    Optional ordering
                </div>

                <h3
                    className="
                        mt-2

                        text-[21px]
                        font-semibold
                        tracking-[-0.035em]

                        text-foreground
                        dark:text-dark-foreground
                    "
                >
                    Keep it or order it.
                </h3>
            </div>

            <div className="mt-8">
                <motion.button
                    type="button"
                    onClick={() =>
                        setOrdered(
                            (current) =>
                                !current
                        )
                    }
                    whileTap={{
                        scale: 0.97,
                    }}
                    className={`
                        flex
                        w-full
                        items-center
                        justify-between
                        gap-3

                        rounded-lg
                        border

                        px-3
                        py-2.5

                        font-mono
                        text-[9px]
                        font-semibold

                        transition-colors

                        ${ordered
                            ? `
                                    border-[#BFD4B8]
                                    bg-[#DCE8D8]
                                    text-[#347629]

                                    dark:border-brand-green/20
                                    dark:bg-brand-green/10
                                    dark:text-brand-green
                                `
                            : `
                                    border-[#D3DBCF]
                                    bg-[#E8ECE5]
                                    text-[#596555]

                                    dark:border-dark-border
                                    dark:bg-black/15
                                    dark:text-dark-foreground-muted
                                `
                        }
                    `}
                >
                    <span
                        className="
                            flex
                            items-center
                            gap-2
                        "
                    >
                        <FiSliders />

                        Tailwind order
                    </span>

                    {ordered && <FiCheck />}
                </motion.button>

                <p
                    className="
                        mt-3

                        font-mono
                        text-[8px]
                        leading-4

                        text-foreground-subtle
                        dark:text-dark-foreground-subtle
                    "
                >
                    {ordered
                        ? "Utilities reordered."
                        : "Cleaned order preserved by default."}
                </p>
            </div>
        </div>
    );
}

/* =============================================================
   COPY FEATURE
============================================================= */

function CopyFeature() {
    const [copied, setCopied] =
        useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(
                cleanClasses
            );
        } catch {
            // Clipboard may be unavailable
            // inside some preview environments.
        }

        setCopied(true);

        window.setTimeout(() => {
            setCopied(false);
        }, 1200);
    };

    return (
        <div
            className="
                relative z-10

                flex h-full
                flex-col
                justify-between

                p-6
            "
        >
            <div>
                <div
                    className="
                        font-mono
                        text-[9px]
                        font-semibold
                        uppercase
                        tracking-[0.13em]

                        text-[#668000]
                        dark:text-brand-lime
                    "
                >
                    One click
                </div>

                <h3
                    className="
                        mt-2

                        text-[21px]
                        font-semibold
                        tracking-[-0.035em]

                        text-foreground
                        dark:text-dark-foreground
                    "
                >
                    Copy and move on.
                </h3>
            </div>

            <motion.button
                type="button"
                onClick={handleCopy}
                whileHover={{
                    y: -2,
                }}
                whileTap={{
                    scale: 0.96,
                }}
                className="
                    mt-8

                    flex h-10
                    w-full
                    items-center
                    justify-center
                    gap-2

                    rounded-lg

                    border
                    border-[#CDD8C9]

                    bg-[#E7EDE4]

                    text-[11px]
                    font-semibold

                    text-[#3D5137]

                    transition-colors

                    hover:bg-[#DEE8DA]

                    dark:border-dark-border
                    dark:bg-white/[0.035]
                    dark:text-dark-foreground

                    dark:hover:bg-white/[0.06]
                "
            >
                <AnimatePresence mode="wait">
                    {copied ? (
                        <motion.span
                            key="copied"
                            initial={{
                                opacity: 0,
                                scale: 0.8,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                            }}
                            className="
                                flex
                                items-center
                                gap-2

                                text-[#347629]
                                dark:text-brand-green
                            "
                        >
                            <FiCheck />
                            Copied
                        </motion.span>
                    ) : (
                        <motion.span
                            key="copy"
                            initial={{
                                opacity: 0,
                            }}
                            animate={{
                                opacity: 1,
                            }}
                            exit={{
                                opacity: 0,
                            }}
                            className="
                                flex
                                items-center
                                gap-2
                            "
                        >
                            <FiCopy />
                            Copy
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}

/* =============================================================
   DUPLICATE FEATURE

   Replaces the old "No signup" card.
============================================================= */

function DuplicateFeature() {
    const before = [
        "px-5",
        "flex",
        "px-5",
        "gap-4",
        "flex",
    ];

    const after = [
        "px-5",
        "flex",
        "gap-4",
    ];

    return (
        <motion.article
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
                amount: 0.4,
            }}
            whileHover={{
                y: -2,
            }}
            transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="
                relative

                min-h-[150px]

                overflow-hidden

                rounded-[18px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                p-6

                dark:border-dark-border
                dark:bg-dark-editor
            "
        >
            <CardGrid />

            <div
                className="
                    relative z-10

                    flex
                    h-full
                    flex-col
                "
            >
                <div
                    className="
                        flex
                        items-start
                        justify-between
                        gap-4
                    "
                >
                    <div>
                        <span
                            className="
                                font-mono
                                text-[8px]
                                font-semibold

                                text-[#668000]
                                dark:text-brand-lime
                            "
                        >
                            01
                        </span>

                        <h3
                            className="
                                mt-4

                                text-[17px]
                                font-semibold
                                tracking-[-0.025em]

                                text-foreground
                                dark:text-dark-foreground
                            "
                        >
                            One utility. One time.
                        </h3>
                    </div>

                    <FiLayers
                        className="
                            mt-1
                            text-[15px]

                            text-[#667D00]
                            dark:text-brand-lime
                        "
                    />
                </div>

                {/* MINI BEFORE / AFTER */}

                <div
                    className="
                        mt-5

                        flex
                        flex-wrap
                        items-center
                        gap-2

                        font-mono
                        text-[8px]
                    "
                >
                    <div
                        className="
                            flex
                            flex-wrap
                            gap-1
                        "
                    >
                        {before.map(
                            (item, index) => {
                                const duplicate =
                                    before.indexOf(
                                        item
                                    ) !== index;

                                return (
                                    <span
                                        key={`${item}-${index}`}
                                        className={`
                                            rounded
                                            border
                                            px-1.5
                                            py-1

                                            ${duplicate
                                                ? `
                                                        border-[#DDCDA3]
                                                        text-[#96700B]
                                                        line-through

                                                        dark:border-brand-gold/15
                                                        dark:text-brand-gold/70
                                                    `
                                                : `
                                                        border-[#D4DCD0]
                                                        text-foreground-muted

                                                        dark:border-dark-border
                                                        dark:text-dark-foreground-muted
                                                    `
                                            }
                                        `}
                                    >
                                        {item}
                                    </span>
                                );
                            }
                        )}
                    </div>

                    <FiArrowRight
                        className="
                            shrink-0

                            text-[#668000]
                            dark:text-brand-lime
                        "
                    />

                    <div
                        className="
                            flex
                            flex-wrap
                            gap-1
                        "
                    >
                        {after.map((item) => (
                            <span
                                key={item}
                                className="
                                    rounded

                                    border
                                    border-[#C9D9C3]

                                    bg-[#E3ECE0]

                                    px-1.5
                                    py-1

                                    text-[#347629]

                                    dark:border-brand-green/15
                                    dark:bg-brand-green/[0.06]
                                    dark:text-brand-green
                                "
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                <div
                    className="
                        mt-4

                        flex
                        items-center
                        gap-1.5

                        font-mono
                        text-[8px]

                        text-[#347629]
                        dark:text-brand-green
                    "
                >
                    <FiCheck />

                    Duplicates removed automatically
                </div>
            </div>
        </motion.article>
    );
}

/* =============================================================
   SMALL FEATURE
============================================================= */

function SmallFeature({
    index,
    title,
    description,
}) {
    return (
        <motion.article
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
                amount: 0.4,
            }}
            whileHover={{
                y: -2,
            }}
            transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="
                relative

                min-h-[150px]

                overflow-hidden

                rounded-[18px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                p-6

                dark:border-dark-border
                dark:bg-dark-editor
            "
        >
            <CardGrid />

            <div className="relative z-10">
                <span
                    className="
                        font-mono
                        text-[8px]
                        font-semibold

                        text-[#668000]
                        dark:text-brand-lime
                    "
                >
                    {index}
                </span>

                <h3
                    className="
                        mt-4

                        text-[17px]
                        font-semibold
                        tracking-[-0.025em]

                        text-foreground
                        dark:text-dark-foreground
                    "
                >
                    {title}
                </h3>

                <p
                    className="
                        mt-2

                        max-w-[330px]

                        text-[12px]
                        leading-5

                        text-foreground-muted
                        dark:text-dark-foreground-muted
                    "
                >
                    {description}
                </p>
            </div>
        </motion.article>
    );
}

/* =============================================================
   THEME FEATURE
============================================================= */

function ThemeFeature() {
    return (
        <motion.article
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
                amount: 0.4,
            }}
            whileHover={{
                y: -2,
            }}
            transition={{
                duration: 0.45,
            }}
            className="
                relative
                min-h-[150px]
                overflow-hidden
                rounded-[18px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                p-6

                dark:border-dark-border
                dark:bg-dark-editor
            "
        >
            <CardGrid />

            <div
                className="
                    relative z-10

                    flex
                    h-full
                    items-center
                    justify-between
                    gap-6
                "
            >
                <div>
                    <span
                        className="
                            font-mono
                            text-[8px]
                            font-semibold

                            text-[#668000]
                            dark:text-brand-lime
                        "
                    >
                        03
                    </span>

                    <h3
                        className="
                            mt-4

                            text-[17px]
                            font-semibold
                            tracking-[-0.025em]

                            text-foreground
                            dark:text-dark-foreground
                        "
                    >
                        Light or dark.
                    </h3>

                    <p
                        className="
                            mt-2

                            text-[12px]
                            leading-5

                            text-foreground-muted
                            dark:text-dark-foreground-muted
                        "
                    >
                        Use the workspace your way.
                    </p>
                </div>

                <div
                    className="
                        relative

                        flex
                        h-12
                        w-[84px]
                        shrink-0
                        items-center
                        justify-between

                        overflow-hidden
                        rounded-full

                        border
                        border-[#C9D1C5]

                        bg-[#DDE4D9]

                        px-[10px]

                        shadow-[inset_0_1px_2px_rgba(28,40,24,0.08)]

                        dark:border-[#303630]
                        dark:bg-[#0B0E0B]
                    "
                >
                    <FiSun
                        className="
                            relative z-10

                            text-[14px]

                            text-[#7A8376]
                            dark:text-[#626862]
                        "
                    />

                    <FiMoon
                        className="
                            relative z-10

                            text-[14px]

                            text-[#667D00]
                            dark:text-brand-lime
                        "
                    />

                    <motion.span
                        animate={{
                            x: [0, 36, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="
                            absolute
                            left-[5px]
                            z-20

                            h-[38px]
                            w-[38px]

                            rounded-full

                            border
                            border-[#C3CCC0]

                            bg-[#F4F7F2]

                            shadow-[0_2px_8px_rgba(28,40,24,0.18)]

                            dark:border-[#3B423B]
                            dark:bg-[#242924]

                            dark:shadow-[0_2px_10px_rgba(0,0,0,0.5)]
                        "
                    />
                </div>
            </div>
        </motion.article>
    );
}

/* =============================================================
   CARD GRID
============================================================= */

function CardGrid() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none

                absolute
                inset-0

                opacity-[0.025]

                [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                [background-size:40px_40px]

                text-[#53604E]

                dark:text-white
                dark:opacity-[0.018]
            "
        />
    );
}

/* =============================================================
   BACKGROUND
============================================================= */

function SectionBackground() {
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
            {/* LARGE DECORATIVE CODE */}

            <div
                className="
                    absolute
                    -right-10
                    top-12

                    select-none

                    font-mono
                    text-[120px]
                    font-semibold
                    tracking-[-0.08em]

                    text-foreground/[0.018]

                    dark:text-dark-foreground/[0.025]

                    sm:text-[180px]
                    lg:text-[240px]
                "
            >
                className
            </div>

            {/* GRID */}

            <div
                className="
                    absolute
                    inset-0

                    opacity-[0.012]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:64px_64px]

                    text-foreground

                    dark:text-dark-foreground
                    dark:opacity-[0.025]
                "
            />

            {/* BRAND ATMOSPHERE */}

            <div
                className="
                    absolute
                    -left-[10%]
                    bottom-[5%]

                    h-[500px]
                    w-[500px]

                    rounded-full

                    bg-brand-lime/[0.025]

                    blur-[150px]

                    dark:bg-brand-lime/[0.018]
                "
            />

            <div
                className="
                    absolute
                    right-[-5%]
                    top-[35%]

                    h-[380px]
                    w-[380px]

                    rounded-full

                    bg-brand-yellow/[0.015]

                    blur-[130px]

                    dark:bg-brand-yellow/[0.012]
                "
            />
        </div>
    );
}