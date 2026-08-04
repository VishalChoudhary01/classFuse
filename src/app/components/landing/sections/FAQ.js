"use client";

import { useState } from "react";
import {
    AnimatePresence,
    motion,
} from "motion/react";
import { FiMinus, FiPlus } from "react-icons/fi";

/* =============================================================
   FAQ DATA
============================================================= */

const faqs = [
    {
        id: "what-changes",
        question:
            "What exactly does ClassFuse change?",
        answer:
            "ClassFuse normalizes whitespace and removes duplicate utilities, turning multiline Tailwind classes into one clean string while preserving your original class order. Tailwind ordering stays optional and only runs when you choose it.",
    },
    {
        id: "duplicates",
        question:
            "Does ClassFuse remove duplicate utilities?",
        answer:
            "Yes. If the same utility appears more than once, ClassFuse removes the duplicate occurrence so the final className stays clean and copy-ready. Your remaining utilities keep their original order unless you explicitly choose Tailwind ordering.",
    },
    {
        id: "reorder",
        question:
            "Does ClassFuse reorder my Tailwind classes?",
        answer:
            "Not automatically. After whitespace cleanup and duplicate removal, your remaining utility order is preserved by default. If you want a standardized sequence, choose Tailwind order explicitly.",
    },
    {
        id: "complex-syntax",
        question:
            "Does it work with arbitrary values and complex variants?",
        answer:
            "Yes. ClassFuse is built to handle real Tailwind syntax including arbitrary values, responsive variants, states, dark mode, and complex selectors such as -right-[20%], md:grid-cols-2, dark:bg-zinc-950, and [&>span]:text-white.",
    },
    {
        id: "ai-code",
        question:
            "Is ClassFuse useful with AI-generated code?",
        answer:
            "Yes. Coding agents often generate JSX with long className values spread across multiple lines and can repeat utilities while editing. Paste them into ClassFuse to clean the whitespace, remove duplicates, optionally apply Tailwind order, then copy the result back into your component.",
    },
    {
        id: "account",
        question:
            "Do I need an account to use ClassFuse?",
        answer:
            "No. ClassFuse is designed to stay immediate: open the tool, paste your classes, clean and dedupe them, optionally order them, copy the result, and get back to building.",
    },
];

/* =============================================================
   FAQ
============================================================= */

export default function FAQ() {
    const [activeId, setActiveId] =
        useState("what-changes");

    const toggleFAQ = (id) => {
        setActiveId((current) =>
            current === id ? null : id
        );
    };

    return (
        <section
            id="faq"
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
            <FAQBackground />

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
                <div
                    className="
                        grid
                        grid-cols-1
                        gap-14

                        lg:grid-cols-[0.72fr_1.28fr]
                        lg:gap-20

                        xl:gap-28
                    "
                >
                    {/* =================================================
                        LEFT — EDITORIAL INTRO
                    ================================================= */}

                    <div>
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
                                06
                            </span>

                            <span
                                className="
                                    h-px
                                    w-7

                                    bg-border-strong
                                    dark:bg-dark-border-strong
                                "
                            />

                            Questions
                        </motion.div>

                        {/* HEADING */}

                        <motion.h2
                            initial={{
                                opacity: 0,
                                y: 18,
                                filter:
                                    "blur(6px)",
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                filter:
                                    "blur(0px)",
                            }}
                            viewport={{
                                once: true,
                                amount: 0.5,
                            }}
                            transition={{
                                duration: 0.65,
                                delay: 0.04,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1,
                                ],
                            }}
                            className="
                                mt-7

                                max-w-[520px]

                                text-[38px]
                                font-semibold
                                leading-[1.03]
                                tracking-[-0.05em]

                                text-foreground
                                dark:text-dark-foreground

                                sm:text-[48px]
                                lg:text-[54px]
                                xl:text-[58px]
                            "
                        >
                            A few things

                            <span
                                className="
                                    block

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted
                                "
                            >
                                developers usually ask.
                            </span>
                        </motion.h2>

                        {/* DESCRIPTION */}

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
                                amount: 0.6,
                            }}
                            transition={{
                                duration: 0.55,
                                delay: 0.1,
                            }}
                            className="
                                mt-6
                                max-w-[420px]

                                text-[14px]
                                leading-7

                                text-foreground-muted
                                dark:text-dark-foreground-muted

                                sm:text-[15px]
                            "
                        >
                            ClassFuse stays intentionally
                            focused. Clean the whitespace,
                            remove duplicates, order when you
                            want, then get back to building.
                        </motion.p>

                        {/* SMALL TECH NOTE */}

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
                            }}
                            transition={{
                                duration: 0.5,
                                delay: 0.16,
                            }}
                            className="
                                mt-10

                                hidden
                                max-w-[380px]

                                border-l
                                border-[#C9D5C5]

                                pl-4

                                dark:border-dark-border-strong

                                lg:block
                            "
                        >
                            <div
                                className="
                                    font-mono
                                    text-[8px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.12em]

                                    text-[#668000]

                                    dark:text-brand-lime
                                "
                            >
                                The whole idea
                            </div>

                            <div
                                className="
        mt-2

        flex
        flex-wrap
        items-center
        gap-2

        font-mono
        text-[10px]
        leading-5

        text-foreground-subtle
        dark:text-dark-foreground-subtle
    "
                            >
                                <span>multiline</span>

                                <span
                                    className="
            text-[#668000]
            dark:text-brand-lime
        "
                                >
                                    →
                                </span>

                                <span>clean</span>

                                <span
                                    className="
            text-[#668000]
            dark:text-brand-lime
        "
                                >
                                    →
                                </span>

                                <span>dedupe</span>

                                <span
                                    className="
            text-[#668000]
            dark:text-brand-lime
        "
                                >
                                    →
                                </span>

                                <span>order?</span>

                                <span
                                    className="
            text-[#668000]
            dark:text-brand-lime
        "
                                >
                                    →
                                </span>

                                <span>copy</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* =================================================
                        RIGHT — ACCORDION
                    ================================================= */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 20,
                            filter: "blur(5px)",
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                        }}
                        viewport={{
                            once: true,
                            amount: 0.15,
                        }}
                        transition={{
                            duration: 0.65,
                            delay: 0.08,
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1,
                            ],
                        }}
                        className="
                            overflow-hidden

                            rounded-[20px]

                            border
                            border-[#D9E0D5]

                            bg-[#F3F6F0]/80

                            shadow-[0_20px_70px_rgba(24,33,22,0.045),inset_0_1px_0_rgba(255,255,255,0.85)]

                            backdrop-blur-sm

                            dark:border-dark-border
                            dark:bg-dark-surface
                            dark:shadow-none
                        "
                    >
                        {faqs.map(
                            (faq, index) => (
                                <FAQItem
                                    key={faq.id}
                                    faq={faq}
                                    index={index}
                                    active={
                                        activeId ===
                                        faq.id
                                    }
                                    onToggle={() =>
                                        toggleFAQ(
                                            faq.id
                                        )
                                    }
                                    last={
                                        index ===
                                        faqs.length -
                                        1
                                    }
                                />
                            )
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

/* =============================================================
   FAQ ITEM
============================================================= */

function FAQItem({
    faq,
    index,
    active,
    onToggle,
    last,
}) {
    const number = String(
        index + 1
    ).padStart(2, "0");

    return (
        <div
            className={`
                relative

                ${!last
                    ? `
                            border-b
                            border-[#DCE3D8]

                            dark:border-dark-border
                        `
                    : ""
                }
            `}
        >
            {/* ACTIVE BACKGROUND */}

            <AnimatePresence>
                {active && (
                    <motion.div
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                        className="
                            pointer-events-none

                            absolute
                            inset-0

                            bg-[#EDF2E9]

                            dark:bg-white/[0.018]
                        "
                    />
                )}
            </AnimatePresence>

            {/* ACTIVE LEFT LINE */}

            <AnimatePresence>
                {active && (
                    <motion.span
                        initial={{
                            scaleY: 0,
                        }}
                        animate={{
                            scaleY: 1,
                        }}
                        exit={{
                            scaleY: 0,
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
                            absolute
                            bottom-4
                            left-0
                            top-4

                            w-[2px]

                            origin-center

                            rounded-full

                            bg-brand-gradient
                        "
                    />
                )}
            </AnimatePresence>

            {/* BUTTON */}

            <button
                type="button"
                onClick={onToggle}
                aria-expanded={active}
                aria-controls={`faq-answer-${faq.id}`}
                className="
                    group

                    relative z-10

                    flex
                    w-full
                    items-start
                    gap-4

                    px-4
                    py-5

                    text-left

                    outline-none

                    transition-colors

                    focus-visible:bg-[#E9EEE6]

                    dark:focus-visible:bg-white/[0.025]

                    sm:gap-5
                    sm:px-6
                    sm:py-6

                    lg:px-7
                    lg:py-7
                "
            >
                {/* NUMBER */}

                <span
                    className={`
                        mt-[3px]

                        shrink-0

                        font-mono
                        text-[9px]
                        font-semibold

                        transition-colors
                        duration-200

                        ${active
                            ? `
                                    text-[#668000]

                                    dark:text-brand-lime
                                `
                            : `
                                    text-foreground-subtle

                                    dark:text-dark-foreground-subtle
                                `
                        }
                    `}
                >
                    {number}
                </span>

                {/* QUESTION */}

                <span
                    className={`
                        flex-1

                        pr-2

                        text-[14px]
                        font-semibold
                        leading-6
                        tracking-[-0.015em]

                        transition-colors
                        duration-200

                        sm:text-[15px]

                        ${active
                            ? `
                                    text-foreground

                                    dark:text-dark-foreground
                                `
                            : `
                                    text-foreground-muted

                                    group-hover:text-foreground

                                    dark:text-dark-foreground-muted
                                    dark:group-hover:text-dark-foreground
                                `
                        }
                    `}
                >
                    {faq.question}
                </span>

                {/* ICON */}

                <motion.span
                    animate={{
                        rotate:
                            active
                                ? 90
                                : 0,
                    }}
                    transition={{
                        duration: 0.25,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1,
                        ],
                    }}
                    className={`
                        mt-0.5

                        flex h-7
                        w-7
                        shrink-0
                        items-center
                        justify-center

                        rounded-full

                        border

                        transition-colors
                        duration-200

                        ${active
                            ? `
                                    border-[#CBD8C7]

                                    bg-[#E4ECE0]

                                    text-[#557E13]

                                    dark:border-brand-lime/15
                                    dark:bg-brand-lime/[0.06]
                                    dark:text-brand-lime
                                `
                            : `
                                    border-[#D8E0D4]

                                    bg-white/40

                                    text-foreground-subtle

                                    group-hover:border-[#CBD5C7]
                                    group-hover:text-foreground

                                    dark:border-dark-border
                                    dark:bg-white/[0.02]
                                    dark:text-dark-foreground-subtle

                                    dark:group-hover:border-dark-border-strong
                                    dark:group-hover:text-dark-foreground
                                `
                        }
                    `}
                >
                    <AnimatePresence
                        mode="wait"
                        initial={false}
                    >
                        {active ? (
                            <motion.span
                                key="minus"
                                initial={{
                                    opacity: 0,
                                    scale: 0.7,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.7,
                                }}
                                transition={{
                                    duration: 0.14,
                                }}
                            >
                                <FiMinus className="text-[12px]" />
                            </motion.span>
                        ) : (
                            <motion.span
                                key="plus"
                                initial={{
                                    opacity: 0,
                                    scale: 0.7,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.7,
                                }}
                                transition={{
                                    duration: 0.14,
                                }}
                            >
                                <FiPlus className="text-[12px]" />
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.span>
            </button>

            {/* =====================================================
                ANSWER
            ===================================================== */}

            <AnimatePresence initial={false}>
                {active && (
                    <motion.div
                        id={`faq-answer-${faq.id}`}
                        initial={{
                            height: 0,
                            opacity: 0,
                        }}
                        animate={{
                            height: "auto",
                            opacity: 1,
                        }}
                        exit={{
                            height: 0,
                            opacity: 0,
                        }}
                        transition={{
                            height: {
                                duration: 0.35,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1,
                                ],
                            },

                            opacity: {
                                duration: 0.22,
                            },
                        }}
                        className="
                            relative z-10

                            overflow-hidden
                        "
                    >
                        <motion.div
                            initial={{
                                y: -5,
                                filter:
                                    "blur(3px)",
                            }}
                            animate={{
                                y: 0,
                                filter:
                                    "blur(0px)",
                            }}
                            exit={{
                                y: -3,
                                filter:
                                    "blur(2px)",
                            }}
                            transition={{
                                duration: 0.28,
                            }}
                            className="
                                pb-6
                                pl-[52px]
                                pr-6

                                sm:pb-7
                                sm:pl-[68px]
                                sm:pr-16

                                lg:pl-[72px]
                                lg:pr-20
                            "
                        >
                            <p
                                className="
                                    max-w-[650px]

                                    text-[12.5px]
                                    leading-6

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted

                                    sm:text-[13px]
                                    sm:leading-7
                                "
                            >
                                {faq.answer}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* =============================================================
   BACKGROUND
============================================================= */

function FAQBackground() {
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
            {/* SUBTLE GRID */}

            <div
                className="
                    absolute
                    inset-0

                    opacity-[0.01]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:64px_64px]

                    text-foreground

                    dark:text-dark-foreground
                    dark:opacity-[0.02]
                "
            />

            {/* LARGE QUESTION MARK */}

            <div
                className="
                    absolute
                    -left-12
                    bottom-[-90px]

                    select-none

                    font-mono
                    text-[300px]
                    font-semibold
                    leading-none

                    text-foreground/[0.012]

                    dark:text-dark-foreground/[0.018]

                    sm:text-[420px]
                "
            >
                ?
            </div>

            {/* SMALL BRAND ATMOSPHERE */}

            <div
                className="
                    absolute
                    right-[-10%]
                    top-[20%]

                    h-[480px]
                    w-[480px]

                    rounded-full

                    bg-brand-lime/[0.018]

                    blur-[160px]

                    dark:bg-brand-lime/[0.012]
                "
            />
        </div>
    );
}