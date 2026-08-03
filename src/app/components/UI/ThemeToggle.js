"use client";

import { AnimatePresence, motion } from "motion/react";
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
                        scale: 0.94,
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
            className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-surface text-foreground-muted dark:text-dark-foreground-muted transition-colors duration-200 hover:border-border-strong hover:bg-surface-hover hover:text-foreground dark:hover:border-dark-border-strong dark:hover:bg-dark-surface-hover dark:hover:text-dark-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/40 dark:focus-visible:ring-dark-focus/40 disabled:pointer-events-none disabled:opacity-50 "
        >
            {mounted && (
                <AnimatePresence
                    mode="wait"
                    initial={false}
                >
                    {darkMode ? (
                        <motion.span
                            key="sun"
                            initial={{
                                opacity: 0,
                                rotate: -90,
                                scale: 0.7,
                            }}
                            animate={{
                                opacity: 1,
                                rotate: 0,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                rotate: 90,
                                scale: 0.7,
                            }}
                            transition={{
                                duration: 0.18,
                                ease: "easeOut",
                            }}
                            className=" flex items-center justify-center"
                        >
                            <FiSun
                                aria-hidden="true"
                                className="text-[16px]"
                            />
                        </motion.span>
                    ) : (
                        <motion.span
                            key="moon"
                            initial={{
                                opacity: 0,
                                rotate: 90,
                                scale: 0.7,
                            }}
                            animate={{
                                opacity: 1,
                                rotate: 0,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                rotate: -90,
                                scale: 0.7,
                            }}
                            transition={{
                                duration: 0.18,
                                ease: "easeOut",
                            }}
                                className=" flex items-center justify-center  "
                        >
                            <FiMoon
                                aria-hidden="true"
                                className="text-[16px]"
                            />
                        </motion.span>
                    )}
                </AnimatePresence>
            )}
        </motion.button>
    );
}