"use client";

import {
    motion,
    useTransform,
} from "motion/react";

function ScatteredClass({
    className,
    index,
    progress,
}) {
    /* =========================================================
       POSITION
    ========================================================= */

    const initialY =
        index * 26;

    const y = useTransform(
        progress,
        [0.05, 0.38],
        [initialY, initialY - 4]
    );

    const xOffsets = [
        8,
        62,
        28,
        78,
        4,
        48,
        18,
        88,
        34,
        68,
        14,
        54,
    ];

    const x = useTransform(
        progress,
        [0.05, 0.38],
        [
            xOffsets[index] ?? 0,
            (xOffsets[index] ?? 0) * 0.7,
        ]
    );

    /* =========================================================
       OPACITY
    ========================================================= */

    const opacity = useTransform(
        progress,
        [0, 0.08],
        [0.78, 1]
    );

    /* =========================================================
       LIGHT MODE SYNTAX TOKEN
    =========================================================

       Keep the component semantic.

       The token decides the actual color for the current
       theme; this component only knows that the utility
       should use the editor syntax-green treatment.
    ========================================================= */

    return (
        <motion.div
            style={{
                x,
                y,
                opacity,
            }}
            className="
                absolute

                left-4
                top-[58px]

                font-mono
                text-[10px]
                font-semibold
                leading-none
                tracking-[-0.015em]

                text-editor-code-green

                sm:left-8
                sm:top-[70px]
                sm:text-[13px]

                dark:text-dark-editor-code-green
            "
        >
            {className}
        </motion.div>
    );
}

export default ScatteredClass;