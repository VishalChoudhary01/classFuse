"use client";

import { motion } from "motion/react";
import { FiMoon, FiSun } from "react-icons/fi";

import { useTheme } from "@/app/Provider/ThemeProvider";

export default function ThemeToggle() {
    const {
        darkMode,
        toggleTheme,
        mounted,
    } = useTheme();

    return (
        <motion.button
            type="button"
            disabled={!mounted}
            onClick={toggleTheme}
            whileHover={
                mounted
                    ? {
                        y: -1,
                    }
                    : undefined
            }
            whileTap={
                mounted
                    ? {
                        scale: 0.96,
                    }
                    : undefined
            }
            transition={{
                duration: 0.16,
            }}
            aria-label={
                darkMode
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            }
            title={
                darkMode
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            }
            className="
                relative

                flex
                h-9
                w-[62px]
                shrink-0
                items-center
                justify-between

                overflow-hidden
                rounded-full

                border
                border-[#CBD4C7]

                bg-[#E2E8DE]

                px-[8px]

                shadow-[inset_0_1px_2px_rgba(28,40,24,0.08)]

                transition-[background-color,border-color,box-shadow]
                duration-200

                hover:border-[#B9C5B4]

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-focus/40

                disabled:pointer-events-none
                disabled:opacity-50

                dark:border-[#303630]
                dark:bg-[#0B0E0B]

                dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)]

                dark:hover:border-[#414941]

                dark:focus-visible:ring-dark-focus/40

                sm:h-10
                sm:w-[68px]
                sm:px-[9px]
            "
        >
            {/* =====================================================
                SUN
            ===================================================== */}

            <FiSun
                aria-hidden="true"
                className={`
                    relative
                    z-10

                    text-[13px]
                    sm:text-[14px]

                    transition-colors
                    duration-200

                    ${darkMode
                        ? "text-[#6F756E]"
                        : "text-[#8A6500]"
                    }
                `}
            />

            {/* =====================================================
                MOON
            ===================================================== */}

            <FiMoon
                aria-hidden="true"
                className={`
                    relative
                    z-10

                    text-[13px]
                    sm:text-[14px]

                    transition-colors
                    duration-200

                    ${darkMode
                        ? "text-brand-lime"
                        : "text-[#66715F]"
                    }
                `}
            />

            {/* =====================================================
                SOLID ACTIVE KNOB

                Completely opaque.
                Sits above the icons.
            ===================================================== */}

            {mounted && (
                <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{
                        x: darkMode
                            ? 28
                            : 0,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 30,
                    }}
                    className="
                        pointer-events-none
                        
                        dark:border-[#3B423B]
                        dark:bg-[#252A25]

                        absolute
                        left-[4px]
                        z-20

                        h-[28px]
                        w-[28px]

                        rounded-full

                        border
                        border-[#C5CEC1]

                        bg-[#F8FAF6]

                        shadow-[0_2px_7px_rgba(28,40,24,0.18)]


                        dark:shadow-[0_2px_8px_rgba(0,0,0,0.5)]

                        sm:left-[4px]
                        sm:h-8
                        sm:w-8
                    "
                />
            )}
        </motion.button>
    );
}