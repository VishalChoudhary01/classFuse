"use client";

import {
    motion,
    useTransform,
} from "motion/react";

function ScrollProgress({
    progress,
}) {
    /*
     * Keep the progress slightly eased visually.
     * The actual section timing remains controlled
     * by the parent scroll progress.
     */
    const scaleX = useTransform(
        progress,
        [0, 1],
        [0, 1]
    );

    return (
        <div
            className="
                flex
                items-center
                gap-3
            "
        >
            {/* =====================================================
                LABEL
            ===================================================== */}

            <span
                className="
                    hidden

                    font-mono
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.12em]

                    text-editor-text-muted
                    dark:text-dark-editor-text-muted

                    sm:block
                "
            >
                Scroll
            </span>

            {/* =====================================================
                TRACK
            ===================================================== */}

            <div
                className="
                    h-px
                    w-14

                    overflow-hidden

                    rounded-full

                    bg-editor-border
                    dark:bg-dark-editor-border

                    sm:w-20
                "
            >
                {/* =================================================
                    PROGRESS
                ================================================= */}

                <motion.div
                    style={{
                        scaleX,
                        transformOrigin:
                            "left center",
                    }}
                    className="
                        h-full
                        w-full

                        bg-editor-success

                        dark:bg-dark-editor-success
                    "
                />
            </div>
        </div>
    );
}

export default ScrollProgress;