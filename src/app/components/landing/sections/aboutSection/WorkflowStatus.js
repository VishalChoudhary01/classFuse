"use client";

import {
    motion,
    useTransform,
} from "motion/react";

import StatusDot from "@/app/components/UI/StatusDot";

function WorkflowStatus({
    progress,
}) {
    const inputOpacity =
        useTransform(
            progress,
            [0, 0.20, 0.29],
            [1, 1, 0]
        );

    const cleanOpacity =
        useTransform(
            progress,
            [0.25, 0.34, 0.47, 0.55],
            [0, 1, 1, 0]
        );

    const dedupeOpacity =
        useTransform(
            progress,
            [0.51, 0.59, 0.69, 0.76],
            [0, 1, 1, 0]
        );

    const orderingOpacity =
        useTransform(
            progress,
            [0.72, 0.81, 0.90, 0.95],
            [0, 1, 1, 0]
        );

    const readyOpacity =
        useTransform(
            progress,
            [0.92, 0.98],
            [0, 1]
        );

    const base = `
        absolute
        right-3

        flex
        items-center
        gap-1.5

        font-mono
        text-[8px]
        font-semibold
        uppercase
        tracking-[0.08em]

        sm:right-4
        sm:text-[9px]
    `;

    return (
        <>
            {/* =====================================================
                MULTILINE
            ===================================================== */}

            <motion.span
                style={{
                    opacity:
                        inputOpacity,
                }}
                className={`
                    ${base}

                    text-editor-text-muted
                    dark:text-dark-editor-text-muted
                `}
            >
                multiline
            </motion.span>


            {/* =====================================================
                CLEAN
            ===================================================== */}

            <motion.span
                style={{
                    opacity:
                        cleanOpacity,
                }}
                className={`
                    ${base}

                    text-editor-code-green
                    dark:text-dark-editor-code-green
                `}
            >
                <StatusDot />

                clean
            </motion.span>


            {/* =====================================================
                DEDUPE
            ===================================================== */}

            <motion.span
                style={{
                    opacity:
                        dedupeOpacity,
                }}
                className={`
                    ${base}

                    text-editor-code-green
                    dark:text-dark-editor-code-green
                `}
            >
                <StatusDot />

                dedupe
            </motion.span>


            {/* =====================================================
                ORDERING
            ===================================================== */}

            <motion.span
                style={{
                    opacity:
                        orderingOpacity,
                }}
                className={`
                    ${base}

                    text-editor-code-green
                    dark:text-dark-editor-code-green
                `}
            >
                <StatusDot />

                ordering
            </motion.span>


            {/* =====================================================
                READY
            ===================================================== */}

            <motion.span
                style={{
                    opacity:
                        readyOpacity,
                }}
                className={`
                    ${base}

                    text-editor-success
                    dark:text-dark-editor-success
                `}
            >
                <StatusDot />

                ready
            </motion.span>
        </>
    );
}

export default WorkflowStatus;