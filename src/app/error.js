"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    FiAlertTriangle,
    FiRefreshCw,
    FiChevronDown,
    FiCopy,
    FiCheck,
    FiTerminal,
} from "react-icons/fi";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            delayChildren: 0.1,
            staggerChildren: 0.08,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 14,
        filter: "blur(6px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Error({ error, reset }) {
    const [showDetails, setShowDetails] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        console.error("Application error:", error);
    }, [error]);

    const errorDetails = [
        error?.message && `Message: ${error.message}`,
        error?.digest && `Digest: ${error.digest}`,
        error?.stack && `\nStack:\n${error.stack}`,
    ]
        .filter(Boolean)
        .join("\n");

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(errorDetails);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 1500);
        } catch {
            console.error("Failed to copy error details");
        }
    };

    return (
        <main
            className="
                relative flex min-h-[100svh]
                items-center justify-center
                overflow-hidden
                bg-background
                px-4 py-10
                text-foreground
                dark:bg-dark-background
                dark:text-dark-foreground
                sm:px-6
            "
        >
            {/* Animated background glow */}
            <motion.div
                aria-hidden="true"
                initial={{
                    opacity: 0,
                    scale: 0.6,
                }}
                animate={{
                    opacity: [0.1, 0.22, 0.1],
                    scale: [0.9, 1.15, 0.9],
                }}
                transition={{
                    opacity: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    },
                    scale: {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    },
                }}
                className="
                    pointer-events-none
                    absolute left-1/2 top-1/2
                    h-[300px] w-[300px]
                    -translate-x-1/2 -translate-y-1/2
                    rounded-full
                    bg-red-500/20
                    blur-[100px]
                    sm:h-[500px] sm:w-[500px]
                "
            />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative w-full max-w-2xl"
            >
                {/* Runtime status */}
                <motion.div
                    variants={itemVariants}
                    className="mb-4 flex justify-center"
                >
                    <div
                        className="
                            inline-flex items-center gap-2
                            rounded-full
                            border border-red-500/20
                            bg-red-500/[0.06]
                            px-3 py-1.5
                            font-mono text-[10px]
                            font-medium uppercase
                            tracking-[0.16em]
                            text-red-700
                            dark:text-red-400
                        "
                    >
                        <span className="relative flex h-2 w-2">
                            <motion.span
                                animate={{
                                    scale: [1, 2.2, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                }}
                                className="
                                    absolute inset-0
                                    rounded-full bg-red-500
                                "
                            />

                            <span
                                className="
                                    relative h-2 w-2
                                    rounded-full bg-red-500
                                "
                            />
                        </span>

                        Runtime Error
                    </div>
                </motion.div>

                {/* Main card */}
                <motion.div
                    variants={itemVariants}
                    className="
                        overflow-hidden rounded-2xl
                        border border-border
                        bg-surface/90
                        shadow-2xl
                        backdrop-blur-xl
                        dark:border-dark-border
                        dark:bg-dark-surface/90
                    "
                >
                    <div className="px-5 py-7 text-center sm:px-8 sm:py-9">

                        {/* Error icon */}
                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.5,
                                rotate: -15,
                            }}
                            animate={{
                                opacity: 1,
                                scale: [0.5, 1.25, 0.92, 1],
                                rotate: [-15, 5, -2, 0],
                            }}
                            transition={{
                                duration: 0.7,
                                delay: 0.25,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="
                                relative mx-auto mb-5
                                flex h-16 w-16
                                items-center justify-center
                                rounded-2xl
                                border border-red-500/20
                                bg-red-500/10
                                text-red-600
                                dark:text-red-400
                            "
                        >
                            {/* Icon pulse */}
                            <motion.span
                                aria-hidden="true"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.15, 0, 0.15],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                }}
                                className="
                                    absolute inset-0
                                    rounded-2xl
                                    bg-red-500
                                "
                            />

                            <FiAlertTriangle
                                aria-hidden="true"
                                className="relative z-10 text-2xl"
                            />
                        </motion.div>

                        <motion.p
                            variants={itemVariants}
                            className="
                                mb-2 font-mono text-[9px]
                                uppercase tracking-[0.2em]
                                text-foreground-subtle
                                sm:text-[10px]
                                dark:text-dark-foreground-subtle
                            "
                        >
                            ClassFuse encountered an error
                        </motion.p>

                        <motion.h1
                            variants={itemVariants}
                            className="
                                text-2xl font-semibold
                                tracking-tight sm:text-3xl
                            "
                        >
                            Something went wrong
                        </motion.h1>

                        {/* Error message */}
                        <motion.div
                            variants={itemVariants}
                            className="
                                mx-auto mt-5 max-w-xl
                                overflow-hidden rounded-xl
                                border border-red-500/15
                                bg-red-500/[0.06]
                                text-left
                            "
                        >
                            {/* Error indicator line */}
                            <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                    delay: 0.7,
                                    duration: 0.8,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                style={{
                                    transformOrigin: "left",
                                }}
                                className="h-px bg-red-500/40"
                            />

                            <div className="px-4 py-3">
                                <div
                                    className="
                                        mb-1.5 flex items-center gap-2
                                        font-mono text-[9px]
                                        uppercase tracking-wider
                                        text-red-600/70
                                        dark:text-red-400/70
                                    "
                                >
                                    <FiTerminal />
                                    Error message
                                </div>

                                <p
                                    className="
                                        break-words font-mono
                                        text-xs leading-6
                                        text-red-700
                                        dark:text-red-300
                                        sm:text-sm
                                    "
                                >
                                    {error?.message ||
                                        "Unknown application error"}
                                </p>
                            </div>
                        </motion.div>

                        {error?.digest && (
                            <motion.p
                                variants={itemVariants}
                                className="
                                    mt-3 break-all
                                    font-mono text-[9px]
                                    text-foreground-subtle
                                    sm:text-[10px]
                                    dark:text-dark-foreground-subtle
                                "
                            >
                                Error ID: {error.digest}
                            </motion.p>
                        )}

                        {/* Actions */}
                        <motion.div
                            variants={itemVariants}
                            className="
                                mt-6 flex flex-col
                                justify-center gap-2
                                sm:flex-row
                            "
                        >
                            <motion.button
                                type="button"
                                onClick={reset}
                                whileHover={{
                                    y: -2,
                                }}
                                whileTap={{
                                    scale: 0.96,
                                }}
                                className="
                                    inline-flex h-10
                                    items-center justify-center
                                    gap-2 rounded-lg
                                    bg-foreground px-4
                                    text-xs font-semibold
                                    text-background
                                    shadow-sm
                                    dark:bg-dark-foreground
                                    dark:text-dark-background
                                "
                            >
                                <motion.span
                                    whileHover={{
                                        rotate: 180,
                                    }}
                                    transition={{
                                        duration: 0.35,
                                    }}
                                    className="flex"
                                >
                                    <FiRefreshCw />
                                </motion.span>

                                Try again
                            </motion.button>

                            <motion.button
                                type="button"
                                onClick={() =>
                                    setShowDetails((current) => !current)
                                }
                                whileHover={{
                                    y: -2,
                                }}
                                whileTap={{
                                    scale: 0.97,
                                }}
                                className="
                                    inline-flex h-10
                                    items-center justify-center
                                    gap-2 rounded-lg
                                    border border-border
                                    px-4 text-xs font-medium
                                    dark:border-dark-border
                                "
                            >
                                <FiTerminal />

                                {showDetails
                                    ? "Hide technical details"
                                    : "Show technical details"}

                                <motion.span
                                    animate={{
                                        rotate: showDetails ? 180 : 0,
                                    }}
                                    className="flex"
                                >
                                    <FiChevronDown />
                                </motion.span>
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Expandable details */}
                    <AnimatePresence initial={false}>
                        {showDetails && (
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
                                        duration: 0.4,
                                        ease: [0.22, 1, 0.36, 1],
                                    },
                                    opacity: {
                                        duration: 0.2,
                                    },
                                }}
                                className="
                                    overflow-hidden
                                    border-t border-border
                                    bg-black/[0.025]
                                    dark:border-dark-border
                                    dark:bg-black/20
                                "
                            >
                                <div
                                    className="
                                        flex items-center
                                        justify-between
                                        border-b border-border
                                        px-4 py-2.5
                                        dark:border-dark-border
                                        sm:px-5
                                    "
                                >
                                    <div
                                        className="
                                            flex items-center gap-2
                                            font-mono text-[10px]
                                            text-foreground-subtle
                                            dark:text-dark-foreground-subtle
                                        "
                                    >
                                        <motion.span
                                            animate={{
                                                opacity: [1, 0.35, 1],
                                            }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                            }}
                                            className="
                                                h-2 w-2
                                                rounded-full bg-red-500
                                            "
                                        />

                                        Error details
                                    </div>

                                    <motion.button
                                        type="button"
                                        onClick={handleCopy}
                                        whileTap={{
                                            scale: 0.9,
                                        }}
                                        className="
                                            flex items-center gap-1.5
                                            rounded-md px-2 py-1
                                            font-mono text-[10px]
                                            text-foreground-subtle
                                            hover:text-foreground
                                            dark:text-dark-foreground-subtle
                                            dark:hover:text-dark-foreground
                                        "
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
                                                        scale: 0.7,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        scale: 1,
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                    }}
                                                    className="
                                                        flex items-center gap-1.5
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
                                                        flex items-center gap-1.5
                                                    "
                                                >
                                                    <FiCopy />
                                                    Copy
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </motion.button>
                                </div>

                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: -6,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                    }}
                                    className="
                                        max-h-72 overflow-auto
                                        p-4 sm:p-5
                                    "
                                >
                                    <pre
                                        className="
                                            whitespace-pre-wrap
                                            break-words
                                            font-mono text-[10px]
                                            leading-5
                                            text-foreground-muted
                                            dark:text-dark-foreground-muted
                                            sm:text-[11px]
                                        "
                                    >
                                        {errorDetails ||
                                            "No additional error information available."}
                                    </pre>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                <motion.p
                    variants={itemVariants}
                    className="
                        mt-4 px-4 text-center
                        font-mono text-[9px]
                        leading-5
                        text-foreground-subtle
                        dark:text-dark-foreground-subtle
                    "
                >
                    Check the browser console and development terminal
                    for the complete stack trace.
                </motion.p>
            </motion.div>
        </main>
    );
}