"use client";

import { motion } from "motion/react";

export default function SectionHeading({ heading, description }) {
    return (
        <div>
            <motion.h2
                initial={{
                    opacity: 0,
                    y: 12,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                    amount: 0.5,
                }}
                transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="
                    text-[38px]
                    font-semibold
                    leading-[1.02]
                    tracking-[-0.05em]

                    text-foreground
                    dark:text-dark-foreground

                    sm:text-[48px]
                    lg:text-[56px]
                    xl:text-[62px]
                "
            >
                {heading}
            </motion.h2>

            <motion.p
                initial={{
                    opacity: 0,
                    y: 12,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                    amount: 0.5,
                }}
                transition={{
                    duration: 0.55,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="
                    mt-6
                    max-w-[650px]

                    text-[14px]
                    leading-7

                    text-foreground-muted
                    dark:text-dark-foreground-muted

                    sm:text-[15px]
                "
            >
                {description}
            </motion.p>
        </div>
    );
}