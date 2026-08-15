"use client";

import { motion } from "motion/react";

export default function FlipOnHover({
    children,
    className = "",
    degrees = 360,
    duration = 0.6,
}) {
    return (
        <div
            className={`relative ${className}`}
            style={{ perspective: "1000px" }}
        >
            <motion.div
                className="h-full w-full"
                style={{
                    transformStyle: "preserve-3d",
                }}
                whileHover={{
                    rotateY: degrees,
                }}
                transition={{
                    duration,
                    ease: [0.4, 0, 0.2, 1],
                }}
            >
                {children}
            </motion.div>
        </div>
    );
}