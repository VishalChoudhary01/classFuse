"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "next-themes";
import clsx from "clsx";

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    const [mounted, setMounted] = useState(false);
    const [visualDark, setVisualDark] = useState(null);
    const [isAnimating, setIsAnimating] = useState(false);

    // ------------------------------------------------------------
    // MOUNT
    // ------------------------------------------------------------

    useEffect(() => {
        setMounted(true);
    }, []);

    // ------------------------------------------------------------
    // KEEP VISUAL STATE SYNCED WITH NEXT-THEMES
    // ------------------------------------------------------------

    useEffect(() => {
        if (!mounted || !resolvedTheme || isAnimating) return;

        setVisualDark(resolvedTheme === "dark");
    }, [mounted, resolvedTheme, isAnimating]);

    const isDark = resolvedTheme === "dark";

    /*
        Before next-themes resolves the theme, false gives us
        deterministic initial rendering.

        After mounting, visualDark controls the toggle animation.
    */
    const knobIsDark = visualDark ?? false;

    // ------------------------------------------------------------
    // TOGGLE THEME
    // ------------------------------------------------------------

    const toggleTheme = async () => {
        if (!mounted || isAnimating) return;

        const newIsDark = !isDark;
        const newTheme = newIsDark ? "dark" : "light";

        setIsAnimating(true);

        // Move the toggle knob first.
        setVisualDark(newIsDark);

        // Allow the spring animation to visibly begin.
        await new Promise((resolve) => {
            setTimeout(resolve, 180);
        });

        // Fallback for browsers without View Transition API.
        if (!document.startViewTransition) {
            setTheme(newTheme);
            setIsAnimating(false);
            return;
        }

        const maxRadius = Math.hypot(
            window.innerWidth,
            window.innerHeight
        );

        // Change the actual theme inside the view transition.
        const viewTransition = document.startViewTransition(() => {
            setTheme(newTheme);
        });

        try {
            await viewTransition.ready;

            const revealAnimation = document.documentElement.animate(
                {
                    clipPath: [
                        "circle(0px at 50% 50%)",
                        `circle(${maxRadius}px at 50% 50%)`,
                    ],
                },
                {
                    duration: 500,
                    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
                    pseudoElement: "::view-transition-new(root)",
                }
            );

            await revealAnimation.finished;
        } catch {
            // The theme has already changed, so an interrupted
            // View Transition doesn't require recovery.
        } finally {
            setIsAnimating(false);
        }
    };

    // ------------------------------------------------------------
    // RENDER
    // ------------------------------------------------------------

    return (
        <motion.button
            type="button"
            disabled={!mounted || isAnimating}
            onClick={toggleTheme}

            whileHover={
                mounted && !isAnimating
                    ? { y: -1 }
                    : undefined
            }

            whileTap={
                mounted && !isAnimating
                    ? { scale: 0.96 }
                    : undefined
            }

            transition={{
                duration: 0.16,
            }}

            aria-label={
                isDark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            }

            title={
                isDark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            }

            className="relative flex h-9 w-[62px] shrink-0 cursor-pointer items-center justify-between overflow-hidden rounded-full border border-[#CBD4C7] bg-[#E2E8DE] px-[8px] shadow-[inset_0_1px_2px_rgba(28,40,24,0.08)] transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#B9C5B4] focus-visible:ring-2 focus-visible:ring-focus/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 sm:h-10 sm:w-[68px] sm:px-[9px] dark:border-[#303630] dark:bg-[#0B0E0B] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)] dark:hover:border-[#414941] dark:focus-visible:ring-dark-focus/40 "
        >
            {/* SUN */}

            <FiSun
                aria-hidden="true"
                className={clsx( `relative z-10 text-[13px] transition-colors duration-200 sm:text-[14px] `,
                    knobIsDark  ? "text-[#6F756E]"  : "text-[#8A6500]"
                )}
            />

            {/* MOON */}

            <FiMoon
                aria-hidden="true"
                className={clsx( `relative z-10 text-[13px] transition-colors duration-200 sm:text-[14px] `,  knobIsDark ? "text-brand-lime"   : "text-[#66715F]"
                )}
            />

            {/* TOGGLE KNOB */}

            <motion.span
                aria-hidden="true"
                initial={false}

                animate={{
                    x: knobIsDark ? 28 : 0,
                }}

                transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 30,
                }}

                className="pointer-events-none absolute left-[4px] z-20 h-[28px] w-[28px] rounded-full border border-[#C5CEC1] bg-[#F8FAF6] shadow-[0_2px_7px_rgba(28,40,24,0.18)] sm:left-[4px] sm:h-8 sm:w-8 dark:border-[#3B423B] dark:bg-[#252A25] dark:shadow-[0_2px_8px_rgba(0,0,0,0.5)] "
            />
        </motion.button>
    );
}