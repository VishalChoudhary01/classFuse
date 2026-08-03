"use client";

import { useState } from "react";
import {
    AnimatePresence,
    motion,
} from "motion/react";
import {
    FiArrowRight,
    FiCheck,
    FiCode,
    FiCopy,
    FiShield,
} from "react-icons/fi";

/* =============================================================
   EXAMPLES
============================================================= */

const examples = [
    {
        id: "responsive",
        label: "Responsive",
        short: "md:",
        description:
            "Responsive variants stay exactly where you wrote them.",
        classes: [
            "grid",
            "grid-cols-1",
            "gap-4",
            "md:grid-cols-2",
            "lg:grid-cols-3",
            "xl:gap-6",
        ],
    },
    {
        id: "arbitrary",
        label: "Arbitrary values",
        short: "[ ]",
        description:
            "Bracket syntax and arbitrary values pass through untouched.",
        classes: [
            "absolute",
            "-right-[20%]",
            "top-[8%]",
            "h-[65vw]",
            "w-[65vw]",
            "blur-[80px]",
        ],
    },
    {
        id: "selectors",
        label: "Selectors",
        short: "[&]",
        description:
            "Complex selector variants remain part of the original string.",
        classes: [
            "[&>span]:text-white",
            "[&_svg]:size-4",
            "[&:hover>span]:opacity-100",
            "group-hover:[&_svg]:translate-x-1",
        ],
    },
    {
        id: "states",
        label: "States",
        short: "hover:",
        description:
            "Hover, focus, disabled, and group states keep their original order.",
        classes: [
            "hover:bg-zinc-100",
            "focus-visible:outline-none",
            "focus-visible:ring-2",
            "disabled:pointer-events-none",
            "disabled:opacity-50",
            "group-hover:translate-x-1",
        ],
    },
    {
        id: "dark",
        label: "Dark mode",
        short: "dark:",
        description:
            "Dark variants remain intact alongside the rest of your utilities.",
        classes: [
            "bg-white",
            "text-zinc-900",
            "dark:bg-zinc-950",
            "dark:text-zinc-100",
            "dark:border-zinc-800",
        ],
    },
];

export default function TailwindSyntax() {
    const [activeId, setActiveId] =
        useState("arbitrary");

    const activeExample =
        examples.find(
            (example) => example.id === activeId
        ) ?? examples[0];

    return (
        <section
            id="tailwind-syntax"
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
                lg:py-36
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
                    {/* EYEBROW */}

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
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1,
                            ],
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
                            04
                        </span>

                        <span
                            className="
                                h-px
                                w-7

                                bg-border-strong
                                dark:bg-dark-border-strong
                            "
                        />

                        Tailwind stays Tailwind
                    </motion.div>

                    {/* COPY */}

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
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1,
                                ],
                            }}
                            className="
                                max-w-[800px]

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
                            Built for the Tailwind

                            <span
                                className="
                                    mt-1
                                    block

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted
                                "
                            >
                                you actually write.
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
                            }}
                            className="
                                mt-6
                                max-w-[650px]

                                text-[14px]
                                leading-7

                                text-foreground-muted
                                dark:text-dark-foreground-muted

                                sm:text-[15px]
                            "
                        >
                            Real class strings aren&apos;t
                            always{" "}
                            <code
                                className="
                                    font-mono
                                    text-[12px]

                                    text-[#557E13]
                                    dark:text-brand-lime
                                "
                            >
                                flex items-center
                            </code>
                            . ClassFuse keeps responsive
                            variants, arbitrary values, states,
                            selectors, and dark-mode utilities
                            exactly where you put them.
                        </motion.p>
                    </div>
                </div>

                {/* =================================================
                    INTERACTIVE SYNTAX LAB
                ================================================= */}

                <div
                    className="
                        mt-16

                        grid
                        grid-cols-1

                        overflow-hidden

                        rounded-[22px]

                        border
                        border-[#D9E0D5]

                        bg-[#F0F3ED]

                        shadow-[0_24px_80px_rgba(24,33,22,0.06),inset_0_1px_0_rgba(255,255,255,0.9)]

                        dark:border-dark-border
                        dark:bg-dark-editor
                        dark:shadow-none

                        lg:mt-24
                        lg:grid-cols-[330px_1fr]
                    "
                >
                    {/* =============================================
                        LEFT NAVIGATION
                    ============================================= */}

                    <div
                        className="
                            relative

                            border-b
                            border-[#D9E0D5]

                            bg-[#F5F7F2]

                            p-3

                            dark:border-dark-border
                            dark:bg-dark-surface-subtle

                            lg:border-b-0
                            lg:border-r
                            lg:p-4
                        "
                    >
                        {/* LABEL */}

                        <div
                            className="
                                px-3
                                pb-3
                                pt-2

                                font-mono
                                text-[8px]
                                font-semibold
                                uppercase
                                tracking-[0.14em]

                                text-foreground-subtle
                                dark:text-dark-foreground-subtle
                            "
                        >
                            Try real syntax
                        </div>

                        {/* MOBILE */}

                        <div
                            className="
                                classfuse-scrollbar

                                flex
                                gap-2

                                overflow-x-auto

                                pb-1

                                lg:hidden
                            "
                        >
                            {examples.map(
                                (example) => (
                                    <SyntaxButton
                                        key={
                                            example.id
                                        }
                                        example={
                                            example
                                        }
                                        active={
                                            activeId ===
                                            example.id
                                        }
                                        onClick={() =>
                                            setActiveId(
                                                example.id
                                            )
                                        }
                                    />
                                )
                            )}
                        </div>

                        {/* DESKTOP */}

                        <div
                            className="
                                hidden
                                space-y-1

                                lg:block
                            "
                        >
                            {examples.map(
                                (example) => (
                                    <SyntaxButton
                                        key={
                                            example.id
                                        }
                                        example={
                                            example
                                        }
                                        active={
                                            activeId ===
                                            example.id
                                        }
                                        onClick={() =>
                                            setActiveId(
                                                example.id
                                            )
                                        }
                                    />
                                )
                            )}
                        </div>

                        {/* TRUST NOTE */}

                        <div
                            className="
                                mt-5
                                hidden

                                rounded-xl

                                border
                                border-[#DCE3D8]

                                bg-white/35

                                p-4

                                dark:border-dark-border
                                dark:bg-white/[0.02]

                                lg:block
                            "
                        >
                            <FiShield
                                className="
                                    text-[14px]

                                    text-[#557E13]
                                    dark:text-brand-lime
                                "
                            />

                            <p
                                className="
                                    mt-3

                                    text-[11px]
                                    font-medium
                                    leading-5

                                    text-foreground
                                    dark:text-dark-foreground
                                "
                            >
                                No sorting.
                                <br />
                                No rewriting.
                            </p>

                            <p
                                className="
                                    mt-1

                                    text-[10px]
                                    leading-5

                                    text-foreground-subtle
                                    dark:text-dark-foreground-subtle
                                "
                            >
                                ClassFuse only normalizes
                                whitespace.
                            </p>
                        </div>
                    </div>

                    {/* =============================================
                        RIGHT WORKSPACE
                    ============================================= */}

                    <SyntaxWorkspace
                        example={activeExample}
                    />
                </div>

                {/* =================================================
                    BOTTOM TRUST STRIP
                ================================================= */}

                <div
                    className="
                        mt-4

                        grid
                        grid-cols-1
                        gap-px

                        overflow-hidden

                        rounded-xl

                        border
                        border-[#DCE2D8]

                        bg-[#DCE2D8]

                        dark:border-dark-border
                        dark:bg-dark-border

                        sm:grid-cols-3
                    "
                >
                    <TrustItem
                        label="Input"
                        value="Your original utilities"
                    />

                    <TrustItem
                        label="Processing"
                        value="Whitespace only"
                    />

                    <TrustItem
                        label="Output"
                        value="Same utilities · one line"
                    />
                </div>
            </div>
        </section>
    );
}

/* =============================================================
   SYNTAX BUTTON
============================================================= */

function SyntaxButton({
    example,
    active,
    onClick,
}) {
    return (
        <motion.button
            type="button"
            onClick={onClick}
            whileTap={{
                scale: 0.98,
            }}
            className={`
                group
                relative

                flex
                shrink-0
                items-center
                gap-3

                overflow-hidden

                rounded-lg

                border

                px-3
                py-2.5

                text-left

                transition-colors
                duration-200

                lg:w-full

                ${active
                    ? `
                            border-[#CCD8C8]
                            bg-[#E8EEE5]

                            dark:border-brand-lime/15
                            dark:bg-brand-lime/[0.055]
                        `
                    : `
                            border-transparent
                            bg-transparent

                            hover:border-[#DCE3D8]
                            hover:bg-white/40

                            dark:hover:border-dark-border
                            dark:hover:bg-white/[0.025]
                        `
                }
            `}
        >
            {/* ACTIVE INDICATOR */}

            {active && (
                <motion.span
                    layoutId="syntax-active"
                    className="
                        absolute
                        bottom-2
                        left-0
                        top-2

                        w-[2px]

                        rounded-full

                        bg-brand-gradient
                    "
                />
            )}

            {/* CODE TOKEN */}

            <span
                className={`
                    flex h-8
                    min-w-8
                    items-center
                    justify-center

                    rounded-md

                    border

                    px-1.5

                    font-mono
                    text-[9px]
                    font-semibold

                    ${active
                        ? `
                                border-[#CCD8C8]
                                bg-white/60

                                text-[#557E13]

                                dark:border-brand-lime/10
                                dark:bg-brand-lime/[0.05]
                                dark:text-brand-lime
                            `
                        : `
                                border-[#DCE2D8]
                                bg-white/35

                                text-[#727E6E]

                                dark:border-dark-border
                                dark:bg-white/[0.02]
                                dark:text-dark-foreground-subtle
                            `
                    }
                `}
            >
                {example.short}
            </span>

            <span
                className={`
                    whitespace-nowrap

                    text-[11px]
                    font-medium

                    ${active
                        ? `
                                text-foreground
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
            </span>
        </motion.button>
    );
}

/* =============================================================
   SYNTAX WORKSPACE
============================================================= */

function SyntaxWorkspace({ example }) {
    const [copied, setCopied] = useState(false);

    const result =
        example.classes.join(" ");

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(
                result
            );

            setCopied(true);

            window.setTimeout(() => {
                setCopied(false);
            }, 1200);
        } catch (error) {
            console.error(
                "Unable to copy example:",
                error
            );
        }
    };

    return (
        <div
            className="
                relative

                min-h-[570px]

                overflow-hidden

                bg-[#EDF1EA]

                dark:bg-[#101210]
            "
        >
            <WorkspaceBackground />

            {/* HEADER */}

            <div
                className="
                    relative z-10

                    flex h-12
                    items-center
                    justify-between

                    border-b
                    border-[#D9E0D5]

                    bg-[#F5F7F2]/90

                    px-4

                    backdrop-blur-md

                    dark:border-dark-border
                    dark:bg-dark-surface-subtle/90

                    sm:px-5
                "
            >
                <div
                    className="
                        flex
                        items-center
                        gap-2.5
                    "
                >
                    <div
                        aria-hidden="true"
                        className="
                            flex
                            gap-1.5
                        "
                    >
                        <span
                            className="
                                h-1.5
                                w-1.5

                                rounded-full

                                bg-[#BBC5B7]

                                dark:bg-white/15
                            "
                        />

                        <span
                            className="
                                h-1.5
                                w-1.5

                                rounded-full

                                bg-[#BBC5B7]

                                dark:bg-white/15
                            "
                        />

                        <span
                            className="
                                h-1.5
                                w-1.5

                                rounded-full

                                bg-brand-lime
                            "
                        />
                    </div>

                    <span
                        className="
                            font-mono
                            text-[9px]
                            font-medium

                            text-[#687564]

                            dark:text-dark-foreground-subtle
                        "
                    >
                        className
                    </span>
                </div>

                <div
                    className="
                        flex
                        items-center
                        gap-2

                        font-mono
                        text-[8px]
                        font-semibold
                        uppercase
                        tracking-[0.1em]

                        text-[#347629]

                        dark:text-brand-green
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

                    Preserved
                </div>
            </div>

            {/* CONTENT */}

            <AnimatePresence
                mode="wait"
                initial={false}
            >
                <motion.div
                    key={example.id}
                    initial={{
                        opacity: 0,
                        y: 10,
                        filter: "blur(6px)",
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                    }}
                    exit={{
                        opacity: 0,
                        y: -6,
                        filter: "blur(4px)",
                    }}
                    transition={{
                        duration: 0.28,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1,
                        ],
                    }}
                    className="
                        relative z-10

                        p-5

                        sm:p-7
                        lg:p-8
                    "
                >
                    {/* DESCRIPTION */}

                    <div
                        className="
                            flex
                            flex-col
                            gap-3

                            border-b
                            border-[#D9E0D5]

                            pb-6

                            dark:border-dark-border

                            sm:flex-row
                            sm:items-end
                            sm:justify-between
                        "
                    >
                        <div>
                            <span
                                className="
                                    font-mono
                                    text-[8px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.13em]

                                    text-[#668000]

                                    dark:text-brand-lime
                                "
                            >
                                {example.label}
                            </span>

                            <p
                                className="
                                    mt-2
                                    max-w-[500px]

                                    text-[12px]
                                    leading-6

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted
                                "
                            >
                                {
                                    example.description
                                }
                            </p>
                        </div>

                        <span
                            className="
                                font-mono
                                text-[9px]

                                text-foreground-subtle
                                dark:text-dark-foreground-subtle
                            "
                        >
                            {
                                example.classes
                                    .length
                            }{" "}
                            utilities
                        </span>
                    </div>

                    {/* =============================================
                        BEFORE
                    ============================================= */}

                    <div className="mt-7">
                        <div
                            className="
                                mb-3

                                flex
                                items-center
                                justify-between
                            "
                        >
                            <span
                                className="
                                    font-mono
                                    text-[8px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.13em]

                                    text-foreground-subtle
                                    dark:text-dark-foreground-subtle
                                "
                            >
                                Multiline input
                            </span>

                            <span
                                className="
                                    font-mono
                                    text-[8px]

                                    text-[#8B9587]
                                    dark:text-dark-foreground-subtle
                                "
                            >
                                whitespace visible
                            </span>
                        </div>

                        <div
                            className="
                                relative

                                min-h-[175px]

                                overflow-hidden

                                rounded-xl

                                border
                                border-[#D6DED2]

                                bg-[#E5EAE2]/80

                                p-5

                                dark:border-white/[0.055]
                                dark:bg-black/20
                            "
                        >
                            {example.classes.map(
                                (
                                    className,
                                    index
                                ) => (
                                    <motion.div
                                        key={
                                            className
                                        }
                                        initial={{
                                            opacity:
                                                0,
                                            x: -8,
                                            filter:
                                                "blur(4px)",
                                        }}
                                        animate={{
                                            opacity:
                                                1,
                                            x: 0,
                                            filter:
                                                "blur(0px)",
                                        }}
                                        transition={{
                                            duration:
                                                0.35,
                                            delay:
                                                index *
                                                0.035,
                                        }}
                                        className={`
                                            font-mono
                                            text-[11px]
                                            font-semibold
                                            leading-6

                                            sm:text-[12px]

                                            ${index %
                                                3 ===
                                                0
                                                ? "text-[#9A6B00] dark:text-brand-gold"
                                                : index %
                                                    3 ===
                                                    1
                                                    ? "ml-5 text-[#667D00] dark:text-brand-lime"
                                                    : "ml-9 text-[#347629] dark:text-brand-green"
                                            }
                                        `}
                                    >
                                        {
                                            className
                                        }
                                    </motion.div>
                                )
                            )}
                        </div>
                    </div>

                    {/* TRANSFORM DIVIDER */}

                    <div
                        className="
                            my-5

                            flex
                            items-center
                            gap-3
                        "
                    >
                        <span
                            className="
                                h-px
                                flex-1

                                bg-[#D8DFD4]
                                dark:bg-dark-border
                            "
                        />

                        <span
                            className="
                                flex h-7
                                w-7
                                items-center
                                justify-center

                                rounded-full

                                border
                                border-[#CED9CA]

                                bg-[#F7F9F5]

                                text-[#557E13]

                                dark:border-dark-border
                                dark:bg-[#171A17]
                                dark:text-brand-lime
                            "
                        >
                            <FiArrowRight className="text-[11px]" />
                        </span>

                        <span
                            className="
                                h-px
                                flex-1

                                bg-[#D8DFD4]
                                dark:bg-dark-border
                            "
                        />
                    </div>

                    {/* =============================================
                        AFTER
                    ============================================= */}

                    <div>
                        <div
                            className="
                                mb-3

                                flex
                                items-center
                                justify-between
                            "
                        >
                            <span
                                className="
                                    font-mono
                                    text-[8px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.13em]

                                    text-[#347629]

                                    dark:text-brand-green
                                "
                            >
                                ClassFuse output
                            </span>

                            <span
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
                                <FiCheck className="text-[9px]" />

                                unchanged
                            </span>
                        </div>

                        <div
                            className="
                                relative

                                overflow-hidden

                                rounded-xl

                                border
                                border-[#CBDAC7]

                                bg-[#E1E9DE]/90

                                p-4

                                dark:border-brand-green/10
                                dark:bg-brand-green/[0.025]
                            "
                        >
                            <div
                                className="
                                    classfuse-scrollbar

                                    overflow-x-auto

                                    pb-1
                                "
                            >
                                <p
                                    className="
                                        w-max
                                        whitespace-nowrap

                                        font-mono
                                        text-[11px]
                                        font-medium

                                        text-[#40503B]

                                        dark:text-dark-foreground

                                        sm:text-[12px]
                                    "
                                >
                                    {result}
                                </p>
                            </div>

                            <motion.div
                                initial={{
                                    scaleX: 0,
                                }}
                                animate={{
                                    scaleX: 1,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.15,
                                }}
                                className="
                                    mt-3

                                    h-px
                                    w-full

                                    origin-left

                                    bg-brand-gradient
                                "
                            />
                        </div>

                        <div
                            className="
                                mt-4

                                flex
                                items-center
                                justify-between
                            "
                        >
                            <div
                                className="
                                    flex
                                    items-center
                                    gap-2

                                    font-mono
                                    text-[8px]

                                    text-foreground-subtle
                                    dark:text-dark-foreground-subtle
                                "
                            >
                                <FiCode className="text-[10px]" />

                                Syntax preserved
                            </div>

                            <motion.button
                                type="button"
                                onClick={
                                    handleCopy
                                }
                                whileHover={{
                                    y: -1,
                                }}
                                whileTap={{
                                    scale: 0.95,
                                }}
                                className="
                                    flex h-8
                                    items-center
                                    gap-1.5

                                    rounded-md

                                    border
                                    border-[#CBD8C7]

                                    bg-white/50

                                    px-2.5

                                    text-[9px]
                                    font-semibold

                                    text-[#40523A]

                                    transition-colors

                                    hover:bg-white/80

                                    dark:border-dark-border
                                    dark:bg-white/[0.035]
                                    dark:text-dark-foreground

                                    dark:hover:bg-white/[0.06]
                                "
                            >
                                <AnimatePresence
                                    mode="wait"
                                >
                                    {copied ? (
                                        <motion.span
                                            key="copied"
                                            initial={{
                                                opacity:
                                                    0,
                                                scale:
                                                    0.8,
                                            }}
                                            animate={{
                                                opacity:
                                                    1,
                                                scale:
                                                    1,
                                            }}
                                            exit={{
                                                opacity:
                                                    0,
                                            }}
                                            className="
                                                flex
                                                items-center
                                                gap-1.5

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
                                                opacity:
                                                    0,
                                            }}
                                            animate={{
                                                opacity:
                                                    1,
                                            }}
                                            exit={{
                                                opacity:
                                                    0,
                                            }}
                                            className="
                                                flex
                                                items-center
                                                gap-1.5
                                            "
                                        >
                                            <FiCopy />

                                            Copy
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

/* =============================================================
   TRUST ITEM
============================================================= */

function TrustItem({
    label,
    value,
}) {
    return (
        <div
            className="
                bg-[#F3F6F0]

                px-5
                py-4

                dark:bg-dark-surface-subtle
            "
        >
            <div
                className="
                    font-mono
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.12em]

                    text-foreground-subtle
                    dark:text-dark-foreground-subtle
                "
            >
                {label}
            </div>

            <div
                className="
                    mt-1.5

                    text-[11px]
                    font-medium

                    text-foreground
                    dark:text-dark-foreground
                "
            >
                {value}
            </div>
        </div>
    );
}

/* =============================================================
   WORKSPACE BACKGROUND
============================================================= */

function WorkspaceBackground() {
    return (
        <>
            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    inset-0

                    opacity-[0.028]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:42px_42px]

                    text-[#53604E]

                    dark:text-white
                    dark:opacity-[0.018]
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    right-[8%]
                    top-[30%]

                    h-[340px]
                    w-[340px]

                    rounded-full

                    bg-brand-lime/[0.04]

                    blur-[110px]

                    dark:bg-brand-lime/[0.025]
                "
            />
        </>
    );
}

/* =============================================================
   SECTION BACKGROUND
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
            {/* GIANT BRACKETS */}

            <div
                className="
                    absolute
                    -right-8
                    top-8

                    select-none

                    font-mono
                    text-[180px]
                    font-semibold
                    tracking-[-0.08em]

                    text-foreground/[0.015]

                    dark:text-dark-foreground/[0.022]

                    sm:text-[260px]
                    lg:text-[360px]
                "
            >
                [&]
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
                    dark:opacity-[0.024]
                "
            />

            {/* BRAND GLOW */}

            <div
                className="
                    absolute
                    -left-[10%]
                    top-[30%]

                    h-[520px]
                    w-[520px]

                    rounded-full

                    bg-brand-yellow/[0.014]

                    blur-[150px]

                    dark:bg-brand-yellow/[0.01]
                "
            />

            <div
                className="
                    absolute
                    right-[5%]
                    bottom-[5%]

                    h-[500px]
                    w-[500px]

                    rounded-full

                    bg-brand-lime/[0.022]

                    blur-[150px]

                    dark:bg-brand-lime/[0.016]
                "
            />
        </div>
    );
}