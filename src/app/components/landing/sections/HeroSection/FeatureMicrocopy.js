"use client";

import { motion } from "motion/react";
import { FiCheck } from "react-icons/fi";

const featureItemVariants = {
    hidden: {
        opacity: 0,
        y: 8,
        scale: 0.96,
        filter: "blur(4px)",
    },

    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",

        transition: {
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
            delayChildren: 0.18,
        },
    },
};

const checkVariants = {
    hidden: {
        scale: 1,
    },

    visible: {
        scale: [1, 2.4, 1],

        transition: {
            duration: 0.45,
            times: [0, 0.45, 1],
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function FeatureMicrocopy({
    children,
}) {
    return (
        <motion.span
            variants={featureItemVariants}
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
            <motion.span
                variants={checkVariants}
                className="
                    flex
                    shrink-0
                    items-center
                    justify-center
                "
            >
                <FiCheck
                    aria-hidden="true"
                    className="
                        text-[11px]

                        text-success
                        dark:text-dark-success
                    "
                />
            </motion.span>

            <span>
                {children}
            </span>
        </motion.span>
    );
}