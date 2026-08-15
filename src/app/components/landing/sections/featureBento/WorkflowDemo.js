"use client";

import { useState } from "react";
import {
    AnimatePresence,
    motion,
} from "motion/react";

import {
    FiArrowRight,
    FiCheck,
    FiSliders,
} from "react-icons/fi";

import {
    multiline,
    uniqueClasses,
} from "@/app/constants/featurebento.js";



/* =============================================================
   DATA
============================================================= */

const cleanClasses =
    uniqueClasses.join(" ");

const duplicateCount =
    multiline.length -
    uniqueClasses.length;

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

const orderedClassString =
    orderedClasses.join(" ");


/* =============================================================
   MOTION PROPS

   Display-only strings.
============================================================= */

const motionProps = [
    "initial={{ opacity: 0 }}",
    "animate={{ opacity: 1 }}",
    "whileHover={{ y: -2 }}",
    "transition={{ duration: 0.3 }}",
    "viewport={{ once: true }}",
];


/* =============================================================
   WORKFLOW DEMO
============================================================= */

function WorkflowDemo() {
    const [ordered, setOrdered] =
        useState(false);

    const result =
        ordered
            ? orderedClassString
            : cleanClasses;

    return (
        <div
            className="
                relative
                z-10

                flex
                h-full
                flex-col

                p-6

                sm:p-7
                lg:p-8
            "
        >
            {/* =====================================================
                HEADER
            ===================================================== */}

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

                            text-editor-code-lime

                            dark:text-brand-lime
                        "
                    >
                        Component workflow
                    </div>

                    <h3
                        className="
                            mt-3

                            max-w-[620px]

                            text-[24px]
                            font-semibold
                            leading-[1.08]
                            tracking-[-0.035em]

                            text-foreground
                            dark:text-dark-foreground

                            sm:text-[28px]
                        "
                    >
                        Clean the className.

                        <span
                            className="
                                text-foreground-muted
                                dark:text-dark-foreground-muted
                            "
                        >
                            {" "}
                            Keep the component.
                        </span>
                    </h3>

                    <p
                        className="
                            mt-2

                            max-w-[560px]

                            text-[13px]
                            leading-6

                            text-foreground-muted
                            dark:text-dark-foreground-muted
                        "
                    >
                        Paste a real React or Motion component.
                        ClassFuse cleans the Tailwind className,
                        removes exact duplicates, and lets you
                        apply Tailwind order when you want it.
                    </p>
                </div>

                <span
                    className="
                        hidden

                        rounded-full

                        border
                        border-editor-border

                        bg-editor-surface

                        px-2.5
                        py-1.5

                        font-mono
                        text-[8px]
                        font-semibold
                        uppercase
                        tracking-[0.1em]

                        text-editor-text-muted

                        dark:border-dark-border
                        dark:bg-white/[0.025]
                        dark:text-dark-foreground-subtle

                        sm:block
                    "
                >
                    Live preview
                </span>
            </div>


            {/* =====================================================
                WORKSPACE
            ===================================================== */}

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
                    LEFT — GENERATED COMPONENT
                ================================================= */}

                <div
                    className="
                        relative

                        min-h-[320px]

                        overflow-hidden

                        rounded-xl

                        border
                        border-editor-border

                        bg-editor-surface-subtle

                        dark:border-white/[0.06]
                        dark:bg-black/15
                    "
                >
                    {/* =================================================
                        PANEL HEADER
                    ================================================= */}

                    <div
                        className="
                            flex
                            h-11
                            items-center
                            justify-between

                            border-b
                            border-editor-border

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

                                    bg-brand-yellow
                                "
                            />

                            <span
                                className="
                                    font-mono
                                    text-[8px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.12em]

                                    text-editor-text-muted

                                    dark:text-dark-foreground-muted
                                "
                            >
                                Generated component
                            </span>
                        </div>

                        <span
                            className="
                                rounded-full

                                border
                                border-editor-border

                                bg-editor-surface

                                px-2
                                py-1

                                font-mono
                                text-[7px]
                                font-semibold
                                uppercase
                                tracking-[0.08em]

                                text-editor-text-muted

                                dark:border-dark-border
                                dark:bg-white/[0.02]
                                dark:text-dark-foreground-subtle
                            "
                        >
                            motion.div
                        </span>
                    </div>


                    {/* =================================================
                        CODE
                    ================================================= */}

                    <div
                        className="
                            classfuse-scrollbar

                            max-h-[340px]

                            overflow-y-auto
                            overflow-x-hidden

                            p-4
                        "
                    >
                        <div
                            className="
                                font-mono
                                text-[9px]
                                leading-6

                                sm:text-[10px]
                            "
                        >
                            {/* OPEN TAG */}

                            <div
                                className="
                                    text-editor-code-lime

                                    dark:text-brand-lime
                                "
                            >
                                &lt;motion.div
                            </div>


                            {/* CLASSNAME LABEL */}

                            <div className="mt-1">
                                <span
                                    className="
                                        text-editor-code-green

                                        dark:text-brand-green
                                    "
                                >
                                    className=
                                </span>

                                <span
                                    className="
                                        text-editor-code-gold

                                        dark:text-brand-gold
                                    "
                                >
                                    &quot;
                                </span>
                            </div>


                            {/* MESSY CLASSES */}

                            <div
                                className="
                                    mt-1

                                    overflow-hidden

                                    rounded-lg

                                    border
                                    border-editor-border

                                    bg-editor-surface

                                    px-3
                                    py-2.5

                                    dark:border-white/[0.04]
                                    dark:bg-white/[0.015]
                                "
                            >
                                <div
                                    className="
                                        flex
                                        flex-col
                                        gap-1.5
                                    "
                                >
                                    {multiline.map(
                                        (
                                            item,
                                            index
                                        ) => {
                                            const isDuplicate =
                                                multiline.indexOf(
                                                    item
                                                ) !==
                                                index;

                                            return (
                                                <motion.div
                                                    key={`${item}-${index}`}
                                                    initial={{
                                                        opacity: 0,
                                                        x: -7,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        x: 0,
                                                    }}
                                                    viewport={{
                                                        once: true,
                                                    }}
                                                    transition={{
                                                        duration: 0.28,
                                                        delay:
                                                            index *
                                                            0.025,
                                                    }}
                                                    className={`
                                                        flex
                                                        w-fit

                                                        items-center
                                                        gap-1.5

                                                        font-mono
                                                        text-[9px]
                                                        font-medium
                                                        leading-5

                                                        sm:text-[10px]

                                                        ${isDuplicate
                                                            ? `
                                                                    text-editor-code-gold

                                                                    line-through
                                                                    decoration-editor-code-gold/45

                                                                    dark:text-brand-gold
                                                                    dark:decoration-brand-gold/40
                                                                `
                                                            : `
                                                                    text-editor-text

                                                                    dark:text-dark-foreground
                                                                `
                                                        }
                                                    `}
                                                >
                                                    <span>
                                                        {item}
                                                    </span>

                                                    {isDuplicate && (
                                                        <span
                                                            className="
        rounded-full

        border
        border-editor-border-success

        bg-editor-surface-success

        px-1.5
        py-0.5

        text-[6px]
        font-semibold
        uppercase
        tracking-[0.08em]

        text-editor-success

        dark:border-brand-gold/20
        dark:bg-brand-gold/10
        dark:text-brand-gold/80
    "
                                                        >
                                                            duplicate
                                                        </span>
                                                    )}
                                                </motion.div>
                                            );
                                        }
                                    )}
                                </div>
                            </div>


                            <div
                                className="
                                    text-editor-code-gold

                                    dark:text-brand-gold
                                "
                            >
                                &quot;
                            </div>


                            {/* =================================================
                                MOTION PROPS
                            ================================================= */}

                            <div
                                className="
                                    mt-3

                                    rounded-lg

                                    border
                                    border-editor-border

                                    bg-editor-surface-subtle

                                    px-3
                                    py-2.5

                                    font-mono
                                    text-[8px]
                                    leading-5

                                    text-editor-text-muted

                                    dark:border-white/[0.04]
                                    dark:bg-white/[0.012]
                                    dark:text-white/30

                                    sm:text-[9px]
                                "
                            >
                                {motionProps.map(
                                    (
                                        prop
                                    ) => (
                                        <div
                                            key={
                                                prop
                                            }
                                        >
                                            {prop}
                                        </div>
                                    )
                                )}
                            </div>


                            {/* CLOSE */}

                            <div
                                className="
                                    mt-2

                                    text-editor-code-lime

                                    dark:text-brand-lime
                                "
                            >
                                &gt;
                            </div>
                        </div>
                    </div>


                    {/* =================================================
                        FOOTER
                    ================================================= */}

                    <div
                        className="
                            absolute
                            inset-x-0
                            bottom-0

                            flex
                            items-center
                            justify-between

                            border-t
                            border-editor-border

                            bg-editor-surface-subtle/[0.9]

                            px-4
                            py-2.5

                            backdrop-blur-sm

                            dark:border-white/[0.05]
                            dark:bg-black/10
                        "
                    >
                        <span
                            className="
                                font-mono
                                text-[8px]

                                text-editor-text-muted

                                dark:text-dark-foreground-subtle
                            "
                        >
                            Tailwind + Motion
                        </span>

                        <span
                            className="
                                font-mono
                                text-[8px]
                                font-medium

                                text-editor-code-gold

                                dark:text-brand-gold
                            "
                        >
                            messy className
                        </span>
                    </div>
                </div>


                {/* =================================================
                    RIGHT — CLEAN OUTPUT
                ================================================= */}

                <div
                    className="
                        relative

                        min-h-[320px]

                        overflow-hidden

                        rounded-xl

                        border
                        border-editor-border-success

                        bg-editor-surface-success

                        dark:border-brand-green/10
                        dark:bg-brand-green/[0.025]
                    "
                >
                    {/* =================================================
                        PANEL HEADER
                    ================================================= */}

                    <div
                        className="
                            flex
                            min-h-11
                            items-center
                            justify-between

                            gap-3

                            border-b
                            border-editor-border-success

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

                                    bg-editor-success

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

                                    text-editor-success

                                    dark:text-brand-green
                                "
                            >
                                ClassFuse output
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


                        {/* =================================================
                            TAILWIND ORDER
                        ================================================= */}

                        <motion.button
                            type="button"
                            onClick={() =>
                                setOrdered(
                                    (
                                        current
                                    ) =>
                                        !current
                                )
                            }
                            whileHover={{
                                y: -1,
                            }}
                            whileTap={{
                                scale: 0.96,
                            }}
                            aria-pressed={
                                ordered
                            }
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
                                            border-editor-border-success
                                            bg-editor-surface-success
                                            text-editor-success

                                            dark:border-brand-green/20
                                            dark:bg-brand-green/10
                                            dark:text-brand-green
                                        `
                                    : `
                                            border-editor-border
                                            bg-editor-surface
                                            text-editor-text-muted

                                            hover:bg-editor-surface-subtle
                                            hover:text-editor-text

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
                                <FiCheck
                                    className="text-[10px]"
                                />
                            ) : (
                                <FiSliders
                                    className="text-[10px]"
                                />
                            )}

                            {ordered
                                ? "Ordered"
                                : "Tailwind order"}
                        </motion.button>
                    </div>


                    {/* =================================================
                        OUTPUT
                    ================================================= */}

                    <div
                        className="
                            flex
                            min-h-[270px]
                            flex-col

                            p-5
                        "
                    >
                        <div
                            className="
                                mb-3

                                flex
                                items-center
                                justify-between

                                gap-3
                            "
                        >
                            <span
                                className="
                                    font-mono
                                    text-[8px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.12em]

                                    text-editor-success

                                    dark:text-brand-green
                                "
                            >
                                Clean className
                            </span>

                            <span
                                className="
                                    font-mono
                                    text-[8px]

                                    text-foreground-subtle

                                    dark:text-dark-foreground-subtle
                                "
                            >
                                component preserved
                            </span>
                        </div>


                        <AnimatePresence
                            mode="wait"
                        >
                            <motion.div
                                key={
                                    ordered
                                        ? "ordered"
                                        : "clean"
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
                                {/* CLEANED COMPONENT */}

                                <div
                                    className="
                                        overflow-hidden

                                        rounded-lg

                                        border
                                        border-editor-border-success

                                        bg-editor-surface-success

                                        px-3
                                        py-3

                                        dark:border-brand-green/10
                                        dark:bg-brand-green/[0.02]
                                    "
                                >
                                    <div
                                        className="
                                            font-mono
                                            text-[9px]
                                            leading-5

                                            text-editor-text-muted

                                            dark:text-white/30
                                        "
                                    >
                                        <div>
                                            <span
                                                className="
                                                    text-editor-code-lime

                                                    dark:text-brand-lime
                                                "
                                            >
                                                &lt;
                                            </span>

                                            <span
                                                className="
                                                    text-editor-code-green

                                                    dark:text-brand-green
                                                "
                                            >
                                                motion.div
                                            </span>
                                        </div>

                                        <div className="mt-1">
                                            <span
                                                className="
                                                    text-editor-code-green

                                                    dark:text-brand-green
                                                "
                                            >
                                                className=
                                            </span>

                                            <span
                                                className="
                                                    text-editor-code-lime

                                                    dark:text-brand-lime
                                                "
                                            >
                                                &quot;
                                            </span>

                                            <span
                                                className="
                                                    text-editor-text

                                                    dark:text-dark-foreground
                                                "
                                            >
                                                {result}
                                            </span>

                                            <span
                                                className="
                                                    text-editor-code-lime

                                                    dark:text-brand-lime
                                                "
                                            >
                                                &quot;
                                            </span>
                                        </div>

                                        <div
                                            className="
                                                mt-1

                                                text-editor-text-muted

                                                dark:text-white/20
                                            "
                                        >
                                            {"initial={{ opacity: 0 }}"} ·{" "}
                                            {"animate={{ opacity: 1 }}"} ·{" "}
                                            {"whileHover={{ y: -2 }}"}
                                        </div>

                                        <div
                                            className="
                                                text-editor-text-muted

                                                dark:text-white/20
                                            "
                                        >
                                            {"transition={{ duration: 0.3 }}"} ·{" "}
                                            {"viewport={{ once: true }}"}
                                        </div>
                                    </div>
                                </div>


                                {/* =================================================
                                    ONE LINE
                                ================================================= */}

                                <div
                                    className="
                                        classfuse-scrollbar

                                        mt-4
                                        overflow-x-auto

                                        pb-2
                                    "
                                >
                                    <p
                                        className="
                                            min-w-max
                                            whitespace-nowrap

                                            font-mono
                                            text-[10px]
                                            font-medium
                                            leading-6

                                            text-editor-text

                                            dark:text-dark-foreground

                                            sm:text-[11px]
                                        "
                                    >
                                        {result}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>


                        {/* =================================================
                            STATUS
                        ================================================= */}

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

                                    text-editor-success

                                    dark:text-brand-green
                                "
                            >
                                <FiCheck
                                    className="text-[9px]"
                                />

                                {duplicateCount}{" "}
                                duplicates removed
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

                            <AnimatePresence
                                mode="wait"
                            >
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

                                            text-editor-success

                                            dark:text-brand-green
                                        "
                                    >
                                        <FiCheck />

                                        Tailwind order
                                        applied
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

                                        Remaining order
                                        preserved
                                    </motion.span>
                                )}
                            </AnimatePresence>

                            <span
                                className="
                                    text-[8px]

                                    text-foreground-subtle

                                    dark:text-dark-foreground-subtle
                                "
                            >
                                •
                            </span>

                            <span
                                className="
                                    flex
                                    items-center
                                    gap-1.5

                                    font-mono
                                    text-[8px]
                                    font-medium

                                    text-editor-success

                                    dark:text-brand-green
                                "
                            >
                                <FiCheck />

                                Motion props untouched
                            </span>
                        </div>
                    </div>


                    {/* =================================================
                        BRAND LINE
                    ================================================= */}

                    <motion.div
                        animate={{
                            scaleX:
                                ordered
                                    ? 1
                                    : 0.45,

                            opacity:
                                ordered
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


            {/* =====================================================
                WORKFLOW FOOTER
            ===================================================== */}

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
                <span>
                    Component
                </span>

                <FiArrowRight
                    className="text-[9px]"
                />

                <span
                    className="
                        text-editor-code-lime

                        dark:text-brand-lime
                    "
                >
                    Clean className
                </span>

                <FiArrowRight
                    className="text-[9px]"
                />

                <span
                    className="
                        text-editor-code-lime

                        dark:text-brand-lime
                    "
                >
                    Dedupe
                </span>

                <FiArrowRight
                    className="text-[9px]"
                />

                <span>
                    One line
                </span>

                <FiArrowRight
                    className="text-[9px]"
                />

                <span
                    className="
                        text-editor-code-lime

                        dark:text-brand-lime
                    "
                >
                    Order optional
                </span>

                <FiArrowRight
                    className="text-[9px]"
                />

                <span>
                    Copy
                </span>
            </div>
        </div>
    );
}

export default WorkflowDemo;