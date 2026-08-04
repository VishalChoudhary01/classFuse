"use client";

import {
    AnimatePresence,
    motion,
} from "motion/react";

import {
    FiCheck,
    FiClipboard,
    FiSliders,
    FiLayers,
} from "react-icons/fi";

export default function OutputEditor({
    output,
    copied,
    handleCopy,

    sortEnabled,
    setSortEnabled,

    removeDuplicates,
    setRemoveDuplicates,

    isSorting,
}) {
    const outputWords = output
        ? output.split(" ")
        : [];

    const hasOutput = Boolean(
        output?.trim()
    );

    /* =========================================================
       TAILWIND ORDER TOGGLE
    ========================================================= */

    const handleSortToggle = (
        event
    ) => {
        event.stopPropagation();

        const nextValue =
            !sortEnabled;

        setSortEnabled(
            nextValue
        );

        /*
         * Duplicate removal is intentionally
         * dependent on Tailwind processing.
         *
         * When Tailwind order is disabled,
         * disable duplicate removal as well.
         */

        if (
            !nextValue &&
            removeDuplicates
        ) {
            setRemoveDuplicates(
                false
            );
        }
    };

    /* =========================================================
       DUPLICATE TOGGLE
    ========================================================= */

    const handleDuplicateToggle = (
        event
    ) => {
        event.stopPropagation();

        /*
         * This option is intentionally available
         * only while Tailwind processing is active.
         */

        if (!sortEnabled) {
            return;
        }

        setRemoveDuplicates(
            (current) =>
                !current
        );
    };

    return (
        <motion.section
            layout
            aria-labelledby="one-line-editor-title"
            animate={{
                scale: copied
                    ? 0.998
                    : 1,
            }}
            transition={{
                duration: 0.18,
                ease: "easeOut",
            }}
            className={`
                relative

                flex
                min-h-[400px]
                flex-col
                overflow-hidden

                rounded-xl

                border

                bg-surface
                dark:bg-dark-surface

                transition-colors
                duration-300

                lg:min-h-0

                ${copied
                    ? `
                            border-success-border
                            dark:border-dark-success-border
                        `
                    : `
                            border-border
                            dark:border-dark-border
                        `
                }
            `}
        >
            {/* =====================================================
                HEADER
            ===================================================== */}

            <div
                className={`
                    flex
                    min-h-12
                    shrink-0

                    items-center
                    justify-between
                    gap-3

                    border-b

                    bg-surface-subtle
                    dark:bg-dark-surface-subtle

                    py-2
                    pl-4
                    pr-2

                    transition-colors
                    duration-300

                    ${copied
                        ? `
                                border-success-border
                                dark:border-dark-success-border
                            `
                        : `
                                border-border
                                dark:border-dark-border
                            `
                    }
                `}
            >
                {/* =================================================
                    TITLE + STATUS
                ================================================= */}

                <div
                    className="
                        flex
                        min-w-0
                        items-center
                        gap-3
                    "
                >
                    <div
                        className="
                            flex
                            shrink-0
                            items-center
                            gap-2.5
                        "
                    >
                        {/* BRAND DOT */}

                        <motion.span
                            aria-hidden="true"
                            animate={{
                                scale: copied
                                    ? 1.18
                                    : 1,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 22,
                            }}
                            className="
                                relative

                                flex
                                h-2
                                w-2
                                shrink-0

                                items-center
                                justify-center
                            "
                        >
                            {/* GLOW */}

                            <motion.span
                                animate={{
                                    opacity: copied
                                        ? 0.5
                                        : 0.22,

                                    scale: copied
                                        ? 1.4
                                        : 1,
                                }}
                                transition={{
                                    duration: 0.2,
                                    ease: "easeOut",
                                }}
                                className="
                                    absolute

                                    h-3
                                    w-3

                                    rounded-full

                                    bg-brand-green

                                    blur-[3px]
                                "
                            />

                            {/* DOT */}

                            <span
                                className="
                                    relative

                                    h-1.5
                                    w-1.5

                                    rounded-full

                                    bg-brand-green

                                    shadow-[0_0_7px_rgba(97,197,59,0.32)]

                                    dark:shadow-[0_0_8px_rgba(97,197,59,0.30)]
                                "
                            />
                        </motion.span>

                        {/* TITLE */}

                        <h2
                            id="one-line-editor-title"
                            className="
                                text-[13px]
                                font-semibold
                                tracking-[-0.01em]

                                text-foreground
                                dark:text-dark-foreground
                            "
                        >
                            One-line
                        </h2>
                    </div>

                    {/* =============================================
                        HEADER MESSAGE
                    ============================================= */}

                    <AnimatePresence
                        mode="wait"
                        initial={false}
                    >
                        {copied ? (
                            <motion.span
                                key="copied"
                                initial={{
                                    opacity: 0,
                                    x: -4,
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    x: -4,
                                }}
                                transition={{
                                    duration: 0.16,
                                }}
                                className="
                                    hidden
                                    truncate

                                    text-[11px]
                                    font-medium

                                    text-success
                                    dark:text-dark-success

                                    sm:block
                                "
                            >
                                Copied to clipboard
                            </motion.span>
                        ) : isSorting ? (
                            <motion.span
                                key="sorting"
                                initial={{
                                    opacity: 0,
                                    x: -4,
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    x: -4,
                                }}
                                transition={{
                                    duration: 0.16,
                                }}
                                className="
                                    hidden
                                    truncate

                                    text-[11px]
                                    font-medium

                                    text-brand-deep-green
                                    dark:text-brand-green

                                    sm:block
                                "
                            >
                                {removeDuplicates
                                    ? "Ordering & removing duplicates..."
                                    : "Applying Tailwind order..."}
                            </motion.span>
                        ) : sortEnabled ? (
                            <motion.span
                                key={
                                    removeDuplicates
                                        ? "sorted-clean"
                                        : "sorted"
                                }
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
                                    duration: 0.16,
                                }}
                                className="
                                    hidden
                                    truncate

                                    text-[11px]
                                    font-medium

                                    text-brand-deep-green
                                    dark:text-brand-green

                                    sm:block
                                "
                            >
                                {removeDuplicates
                                    ? "Ordered · duplicates removed"
                                    : "Tailwind order enabled"}
                            </motion.span>
                        ) : (
                            <motion.span
                                key="hint"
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
                                    duration: 0.16,
                                }}
                                className="
                                    hidden
                                    truncate

                                    text-[11px]

                                    text-foreground-subtle
                                    dark:text-dark-foreground-subtle

                                    sm:block
                                "
                            >
                                Click result or use Copy
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>

                {/* =================================================
                    ACTIONS
                ================================================= */}

                <div
                    className="
                        flex
                        shrink-0
                        items-center
                        gap-1.5

                        sm:gap-2
                    "
                >
                    {/* =============================================
                        TAILWIND ORDER
                    ============================================= */}

                    <motion.button
                        type="button"
                        disabled={!hasOutput}
                        onClick={
                            handleSortToggle
                        }
                        whileHover={
                            hasOutput
                                ? {
                                    y: -1,
                                }
                                : undefined
                        }
                        whileTap={
                            hasOutput
                                ? {
                                    scale: 0.96,
                                }
                                : undefined
                        }
                        transition={{
                            duration: 0.15,
                        }}
                        aria-pressed={
                            sortEnabled
                        }
                        aria-label={
                            sortEnabled
                                ? "Disable Tailwind class ordering"
                                : "Sort using Tailwind recommended order"
                        }
                        title={
                            sortEnabled
                                ? "Disable Tailwind order"
                                : "Sort using Tailwind recommended order"
                        }
                        className={`
                            flex
                            h-8
                            shrink-0

                            items-center
                            justify-center
                            gap-1.5

                            rounded-md

                            border

                            px-2

                            text-[11px]
                            font-medium

                            transition-colors
                            duration-200

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-brand-green/20

                            dark:focus-visible:ring-brand-green/20

                            sm:px-2.5

                            ${sortEnabled
                                ? `
                                        border-brand-green/30

                                        bg-brand-green/[0.08]

                                        text-brand-deep-green

                                        hover:border-brand-green/40
                                        hover:bg-brand-green/[0.12]

                                        dark:border-brand-green/25
                                        dark:bg-brand-green/[0.08]
                                        dark:text-brand-green

                                        dark:hover:border-brand-green/35
                                        dark:hover:bg-brand-green/[0.12]
                                    `
                                : `
                                        border-border
                                        dark:border-dark-border

                                        bg-surface
                                        dark:bg-dark-surface

                                        text-foreground-muted
                                        dark:text-dark-foreground-muted

                                        hover:border-border-strong
                                        hover:bg-surface-hover
                                        hover:text-foreground

                                        dark:hover:border-dark-border-strong
                                        dark:hover:bg-dark-surface-hover
                                        dark:hover:text-dark-foreground
                                    `
                            }

                            disabled:pointer-events-none
                            disabled:opacity-40
                        `}
                    >
                        {/* ICON */}

                        <motion.span
                            animate={{
                                rotate: isSorting
                                    ? 180
                                    : 0,
                            }}
                            transition={{
                                duration: 0.35,
                                ease: "easeOut",
                            }}
                            className="
                                flex
                                items-center
                                justify-center
                            "
                        >
                            <FiSliders
                                aria-hidden="true"
                                className="text-[12px]"
                            />
                        </motion.span>

                        {/* LABEL */}

                        <AnimatePresence
                            mode="wait"
                            initial={false}
                        >
                            <motion.span
                                key={
                                    isSorting
                                        ? "sorting"
                                        : "order"
                                }
                                initial={{
                                    opacity: 0,
                                    y: 2,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    y: -2,
                                }}
                                transition={{
                                    duration: 0.12,
                                }}
                                className="
                                    hidden
                                    sm:inline
                                "
                            >
                                {isSorting
                                    ? "Sorting..."
                                    : "Tailwind order"}
                            </motion.span>
                        </AnimatePresence>

                        {/* ACTIVE DOT */}

                        <AnimatePresence>
                            {sortEnabled &&
                                !isSorting && (
                                    <motion.span
                                        initial={{
                                            opacity: 0,
                                            scale: 0,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            scale: 1,
                                        }}
                                        exit={{
                                            opacity: 0,
                                            scale: 0,
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 500,
                                            damping: 26,
                                        }}
                                        className="
                                            ml-0.5

                                            h-1.5
                                            w-1.5

                                            rounded-full

                                            bg-brand-green

                                            shadow-[0_0_6px_rgba(97,197,59,0.35)]
                                        "
                                    />
                                )}
                        </AnimatePresence>
                    </motion.button>

                    {/* =============================================
                        REMOVE DUPLICATES

                        User explicitly decides whether Tailwind
                        conflicts should be resolved.

                        This action exists only when Tailwind order
                        is enabled.
                    ============================================= */}

                    <AnimatePresence
                        initial={false}
                    >
                        {sortEnabled && (
                            <motion.button
                                key="remove-duplicates"
                                type="button"
                                disabled={
                                    !hasOutput ||
                                    isSorting
                                }
                                onClick={
                                    handleDuplicateToggle
                                }
                                initial={{
                                    opacity: 0,
                                    scale: 0.92,
                                    x: -5,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    x: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.92,
                                    x: -5,
                                }}
                                whileHover={
                                    hasOutput &&
                                        !isSorting
                                        ? {
                                            y: -1,
                                        }
                                        : undefined
                                }
                                whileTap={
                                    hasOutput &&
                                        !isSorting
                                        ? {
                                            scale: 0.96,
                                        }
                                        : undefined
                                }
                                transition={{
                                    duration: 0.16,
                                }}
                                aria-pressed={
                                    removeDuplicates
                                }
                                aria-label={
                                    removeDuplicates
                                        ? "Keep conflicting Tailwind utilities"
                                        : "Remove conflicting Tailwind utilities"
                                }
                                title={
                                    removeDuplicates
                                        ? "Duplicate removal enabled"
                                        : "Remove duplicate and conflicting Tailwind utilities"
                                }
                                className={`
                                    flex
                                    h-8
                                    shrink-0

                                    items-center
                                    justify-center
                                    gap-1.5

                                    rounded-md

                                    border

                                    px-2

                                    text-[11px]
                                    font-medium

                                    transition-colors
                                    duration-200

                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-brand-green/20

                                    dark:focus-visible:ring-brand-green/20

                                    sm:px-2.5

                                    ${removeDuplicates
                                        ? `
                                                border-brand-green/30

                                                bg-brand-green/[0.08]

                                                text-brand-deep-green

                                                hover:border-brand-green/40
                                                hover:bg-brand-green/[0.12]

                                                dark:border-brand-green/25
                                                dark:bg-brand-green/[0.08]
                                                dark:text-brand-green

                                                dark:hover:border-brand-green/35
                                                dark:hover:bg-brand-green/[0.12]
                                            `
                                        : `
                                                border-border
                                                dark:border-dark-border

                                                bg-surface
                                                dark:bg-dark-surface

                                                text-foreground-muted
                                                dark:text-dark-foreground-muted

                                                hover:border-brand-green/25
                                                hover:bg-brand-green/[0.05]
                                                hover:text-brand-deep-green

                                                dark:hover:border-brand-green/20
                                                dark:hover:bg-brand-green/[0.06]
                                                dark:hover:text-brand-green
                                            `
                                    }

                                    disabled:pointer-events-none
                                    disabled:opacity-40
                                `}
                            >
                                {/* ICON */}

                                <FiLayers
                                    aria-hidden="true"
                                    className="
                                        shrink-0
                                        text-[12px]
                                    "
                                />

                                {/* TEXT */}

                                <span
                                    className="
                                        hidden
                                        md:inline
                                    "
                                >
                                    Remove duplicates
                                </span>

                                {/* ACTIVE INDICATOR */}

                                <AnimatePresence>
                                    {removeDuplicates && (
                                        <motion.span
                                            initial={{
                                                opacity: 0,
                                                scale: 0,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                scale: 1,
                                            }}
                                            exit={{
                                                opacity: 0,
                                                scale: 0,
                                            }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 500,
                                                damping: 26,
                                            }}
                                            className="
                                                ml-0.5

                                                flex
                                                h-3.5
                                                w-3.5

                                                items-center
                                                justify-center

                                                rounded-full

                                                bg-brand-green

                                                text-white
                                            "
                                        >
                                            <FiCheck
                                                aria-hidden="true"
                                                className="text-[9px]"
                                            />
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        )}
                    </AnimatePresence>

                    {/* =============================================
                        COPY
                    ============================================= */}

                    <motion.button
                        type="button"
                        disabled={!hasOutput}
                        onClick={(event) => {
                            event.stopPropagation();

                            handleCopy();
                        }}
                        whileHover={
                            hasOutput
                                ? {
                                    y: -1,
                                }
                                : undefined
                        }
                        whileTap={
                            hasOutput
                                ? {
                                    scale: 0.96,
                                }
                                : undefined
                        }
                        transition={{
                            duration: 0.15,
                        }}
                        aria-label={
                            copied
                                ? "Copied to clipboard"
                                : "Copy one-line Tailwind classes"
                        }
                        className={`
                            flex
                            h-8
                            shrink-0

                            items-center
                            justify-center
                            gap-1.5

                            rounded-md

                            border

                            px-2

                            text-[11px]
                            font-medium

                            transition-colors
                            duration-200

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-focus/40

                            dark:focus-visible:ring-dark-focus/40

                            sm:min-w-[80px]
                            sm:px-3

                            ${!hasOutput
                                ? `
                                        cursor-not-allowed

                                        border-border
                                        dark:border-dark-border

                                        bg-surface
                                        dark:bg-dark-surface

                                        text-foreground-subtle
                                        dark:text-dark-foreground-subtle

                                        opacity-60
                                    `
                                : copied
                                    ? `
                                        border-success-border
                                        dark:border-dark-success-border

                                        bg-success-soft
                                        dark:bg-dark-success-soft

                                        text-success
                                        dark:text-dark-success
                                    `
                                    : `
                                        border-border
                                        dark:border-dark-border

                                        bg-surface
                                        dark:bg-dark-surface

                                        text-foreground-muted
                                        dark:text-dark-foreground-muted

                                        hover:border-border-strong
                                        hover:bg-surface-hover
                                        hover:text-foreground

                                        dark:hover:border-dark-border-strong
                                        dark:hover:bg-dark-surface-hover
                                        dark:hover:text-dark-foreground
                                    `
                            }
                        `}
                    >
                        <AnimatePresence
                            mode="wait"
                            initial={false}
                        >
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
                                        scale: 0.8,
                                    }}
                                    transition={{
                                        duration: 0.15,
                                    }}
                                    className="
                                        flex
                                        items-center
                                        gap-1.5
                                    "
                                >
                                    <FiCheck
                                        aria-hidden="true"
                                    />

                                    <span
                                        className="
                                            hidden
                                            sm:inline
                                        "
                                    >
                                        Copied
                                    </span>
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="copy"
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
                                        scale: 0.8,
                                    }}
                                    transition={{
                                        duration: 0.15,
                                    }}
                                    className="
                                        flex
                                        items-center
                                        gap-1.5
                                    "
                                >
                                    <FiClipboard
                                        aria-hidden="true"
                                    />

                                    <span
                                        className="
                                            hidden
                                            sm:inline
                                        "
                                    >
                                        Copy
                                    </span>
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </div>
            </div>

            {/* =====================================================
                DUPLICATE OPTION EXPLANATION

                Keep this subtle.
                It gives the user enough context to understand
                that this is an optional destructive cleanup.
            ===================================================== */}

            <AnimatePresence
                initial={false}
            >
                {sortEnabled && (
                    <motion.div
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
                                duration: 0.22,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1,
                                ],
                            },

                            opacity: {
                                duration: 0.16,
                            },
                        }}
                        className="
                            shrink-0
                            overflow-hidden

                            border-b
                            border-border

                            bg-surface
                            dark:border-dark-border
                            dark:bg-dark-surface
                        "
                    >
                        <div
                            className="
                                flex
                                items-center
                                justify-between
                                gap-4

                                px-4
                                py-2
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
                                <span
                                    aria-hidden="true"
                                    className={`
                                        h-1.5
                                        w-1.5
                                        shrink-0

                                        rounded-full

                                        transition-colors
                                        duration-200

                                        ${removeDuplicates
                                            ? `
                                                    bg-brand-green

                                                    shadow-[0_0_6px_rgba(97,197,59,0.28)]
                                                `
                                            : `
                                                    bg-foreground-subtle/50
                                                    dark:bg-dark-foreground-subtle/50
                                                `
                                        }
                                    `}
                                />

                                <p
                                    className="
                                        truncate

                                        text-[10px]
                                        leading-4

                                        text-foreground-subtle
                                        dark:text-dark-foreground-subtle

                                        sm:text-[11px]
                                    "
                                >
                                    <span
                                        className="
                                            font-medium

                                            text-foreground-muted
                                            dark:text-dark-foreground-muted
                                        "
                                    >
                                        Optional:
                                    </span>{" "}

                                    remove conflicting
                                    Tailwind utilities and
                                    keep the effective value.
                                </p>
                            </div>

                            {/* STATE */}

                            <AnimatePresence
                                mode="wait"
                                initial={false}
                            >
                                <motion.span
                                    key={
                                        removeDuplicates
                                            ? "enabled"
                                            : "disabled"
                                    }
                                    initial={{
                                        opacity: 0,
                                        y: 2,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: -2,
                                    }}
                                    transition={{
                                        duration: 0.12,
                                    }}
                                    className={`
                                        shrink-0

                                        text-[10px]
                                        font-medium

                                        ${removeDuplicates
                                            ? `
                                                    text-brand-deep-green
                                                    dark:text-brand-green
                                                `
                                            : `
                                                    text-foreground-subtle
                                                    dark:text-dark-foreground-subtle
                                                `
                                        }
                                    `}
                                >
                                    {removeDuplicates
                                        ? "Enabled"
                                        : "Off"}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* =====================================================
                OUTPUT AREA
            ===================================================== */}

            <motion.div
                data-lenis-prevent
                onClick={() => {
                    if (output) {
                        handleCopy();
                    }
                }}
                role={
                    output
                        ? "button"
                        : undefined
                }
                tabIndex={
                    output
                        ? 0
                        : -1
                }
                aria-label={
                    output
                        ? "Copy generated one-line Tailwind classes"
                        : undefined
                }
                whileTap={
                    output
                        ? {
                            scale: 0.999,
                        }
                        : undefined
                }
                onKeyDown={(event) => {
                    if (
                        output &&
                        (event.key ===
                            "Enter" ||
                            event.key === " ")
                    ) {
                        event.preventDefault();

                        handleCopy();
                    }
                }}
                className={`
                    classfuse-scrollbar

                    relative

                    min-h-[350px]
                    w-full
                    flex-1

                    overflow-auto

                    bg-editor
                    dark:bg-dark-editor

                    p-5

                    font-mono
                    text-[13.5px]
                    font-normal
                    leading-7
                    tracking-[-0.01em]

                    outline-none

                    transition-colors
                    duration-300

                    focus-visible:ring-2
                    focus-visible:ring-inset
                    focus-visible:ring-brand-green/20

                    dark:focus-visible:ring-brand-green/20

                    lg:min-h-0

                    ${output
                        ? "cursor-pointer"
                        : "cursor-default"
                    }

                    ${output &&
                        !copied
                        ? `
                                hover:bg-surface-subtle
                                dark:hover:bg-dark-surface-subtle
                            `
                        : ""
                    }
                `}
            >
                {/* =================================================
                    PROCESSING OVERLAY
                ================================================= */}

                <AnimatePresence>
                    {isSorting && (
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
                                duration: 0.15,
                            }}
                            className="
                                pointer-events-none

                                absolute
                                inset-x-0
                                top-0
                                z-10

                                h-px

                                overflow-hidden
                            "
                        >
                            <motion.div
                                initial={{
                                    x: "-100%",
                                }}
                                animate={{
                                    x: "300%",
                                }}
                                transition={{
                                    duration: 1,
                                    ease: "easeInOut",
                                    repeat: Infinity,
                                }}
                                className="
                                    h-full
                                    w-1/3

                                    bg-brand-green
                                "
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* =================================================
                    OUTPUT
                ================================================= */}

                {output ? (
                    <motion.div
                        key={output}
                        initial="hidden"
                        animate="visible"
                        className={`
                            break-words

                            transition-colors
                            duration-200

                            ${copied
                                ? `
                                        text-success
                                        dark:text-dark-success

                                        selection:bg-success-soft
                                        dark:selection:bg-dark-success-soft
                                    `
                                : `
                                        text-foreground
                                        dark:text-dark-foreground

                                        selection:bg-editor-selection
                                        dark:selection:bg-dark-editor-selection
                                    `
                            }
                        `}
                    >
                        {outputWords.map(
                            (
                                word,
                                index
                            ) => (
                                <motion.span
                                    key={`${word}-${index}`}
                                    variants={{
                                        hidden: {
                                            opacity: 0,

                                            filter:
                                                "blur(5px)",

                                            y: 4,
                                        },

                                        visible: {
                                            opacity: 1,

                                            filter:
                                                "blur(0px)",

                                            y: 0,
                                        },
                                    }}
                                    transition={{
                                        duration: 0.28,

                                        delay:
                                            Math.min(
                                                index *
                                                0.018,
                                                0.3
                                            ),

                                        ease: [
                                            0.22,
                                            1,
                                            0.36,
                                            1,
                                        ],
                                    }}
                                    className="inline"
                                >
                                    {word}

                                    {index <
                                        outputWords.length -
                                        1
                                        ? " "
                                        : ""}
                                </motion.span>
                            )
                        )}
                    </motion.div>
                ) : (
                    /* =============================================
                        EMPTY STATE
                    ============================================= */

                    <div
                        className="
                            select-none

                            text-foreground-subtle
                            dark:text-dark-foreground-subtle
                        "
                    >
                        Your one-line Tailwind
                        classes will appear
                        here...
                    </div>
                )}
            </motion.div>

            {/* =====================================================
                ACTIVE PROCESSING STATUS
            ===================================================== */}

            <AnimatePresence
                initial={false}
            >
                {hasOutput &&
                    sortEnabled &&
                    removeDuplicates &&
                    !isSorting && (
                        <motion.div
                            initial={{
                                height: 0,
                                opacity: 0,
                            }}
                            animate={{
                                height: 30,
                                opacity: 1,
                            }}
                            exit={{
                                height: 0,
                                opacity: 0,
                            }}
                            transition={{
                                duration: 0.18,
                                ease: "easeOut",
                            }}
                            className="
                                flex
                                shrink-0
                                items-center

                                overflow-hidden

                                border-t
                                border-brand-green/15

                                bg-brand-green/[0.035]

                                px-4

                                dark:border-brand-green/10
                                dark:bg-brand-green/[0.025]
                            "
                        >
                            <div
                                className="
                                    flex
                                    items-center
                                    gap-2

                                    text-[10px]
                                    font-medium

                                    text-brand-deep-green
                                    dark:text-brand-green
                                "
                            >
                                <FiCheck
                                    aria-hidden="true"
                                    className="
                                        text-[11px]
                                    "
                                />

                                <span>
                                    Tailwind ordered
                                </span>

                                <span
                                    aria-hidden="true"
                                    className="
                                        text-brand-green/40
                                    "
                                >
                                    •
                                </span>

                                <span>
                                    duplicates removed
                                </span>
                            </div>
                        </motion.div>
                    )}
            </AnimatePresence>

            {/* =====================================================
                COPIED RING
            ===================================================== */}

            <AnimatePresence>
                {copied && (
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
                            duration: 0.18,
                        }}
                        className="
                            pointer-events-none

                            absolute
                            inset-0

                            rounded-xl

                            ring-1
                            ring-inset
                            ring-success/20

                            dark:ring-dark-success/20
                        "
                    />
                )}
            </AnimatePresence>
        </motion.section>
    );
}