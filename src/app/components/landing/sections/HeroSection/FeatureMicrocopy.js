"use client";
import { motion } from "motion/react";
import { FiCheck } from "react-icons/fi";


function FeatureMicrocopy({ children }) {
    return (
        <motion.span
            variants={{
                hidden: {
                    opacity: 0,
                    y: 8,
                    scale: 2,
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
                        // Start children after text begins appearing
                        delayChildren: 0.2,
                    },
                },
            }}
            className="flex items-center gap-1.5 font-mono text-[9px] font-medium tracking-[-0.01em] text-foreground-subtle sm:text-[10px] dark:text-dark-foreground-subtle "
        >
            <motion.span
                variants={{
                    hidden: {
                        scale: 1,
                        color:"#3be41e",
                    },

                    visible: {
                        scale: [1, 2.4, 1],

                        transition: {
                            duration: 0.45,
                            times: [0, 0.45, 1],
                            ease: [0.22, 1, 0.36, 1],
                        },
                    },
                }}
                className="flex shrink-0 items-center justify-center"
            >
                <FiCheck
                    aria-hidden="true"
                    className="text-[11px] text-[#39852C] dark:text-brand-green"
                />
            </motion.span>

            <span>{children}</span>
        </motion.span>
    );
}
export default FeatureMicrocopy