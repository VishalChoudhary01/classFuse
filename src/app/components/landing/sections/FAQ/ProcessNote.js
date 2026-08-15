"use client";

import { motion } from "motion/react";

import ProcessWord from "./ProcessWord";
import ProcessArrow from "./ProcessArrow";

const processContainerVariants = {
    hidden: {
        opacity: 0,
    },

    visible: {
        opacity: 1,

        transition: {
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],

            staggerChildren: 0.12,
            delayChildren: 0.08,
        },
    },
};

const labelVariants = {
    hidden: {
        opacity: 0,
        y: 5,
        filter: "blur(3px)",
    },

    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",

        transition: {
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

function ProcessNote() {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.7,
            }}
            variants={processContainerVariants}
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
            {/* =================================================
                LABEL
            ================================================= */}

            <motion.div
                variants={labelVariants}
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
            </motion.div>

            {/* =================================================
                PROCESS
            ================================================= */}

            <motion.div
                className="
                    mt-2

                    flex
                    flex-wrap
                    items-center
                    gap-2

                    font-mono
                    text-[10px]
                    font-medium
                    leading-5

                    text-foreground-subtle
                    dark:text-dark-foreground-subtle
                "
            >
                <ProcessWord>
                    multiline
                </ProcessWord>

                <ProcessArrow />

                <ProcessWord>
                    clean
                </ProcessWord>

                <ProcessArrow />

                <ProcessWord>
                    dedupe
                </ProcessWord>

                <ProcessArrow />

                <ProcessWord>
                    order?
                </ProcessWord>

                <ProcessArrow />

                <ProcessWord>
                    copy
                </ProcessWord>
            </motion.div>
        </motion.div>
    );
}

export default ProcessNote;