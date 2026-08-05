"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    const [mounted, setMounted] = useState(false);

    // Controls the knob independently.
    // null = theme has not been synchronized yet.
    const [visualDark, setVisualDark] = useState(null);

    // Prevent multiple clicks while animation is running.
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    /*
        Synchronize the knob with next-themes.

        resolvedTheme is unavailable during SSR,
        so we wait until mounted.
    */
    useEffect(() => {
        if (!mounted) return;
        if (!resolvedTheme) return;
        if (isAnimating) return;

        setVisualDark(resolvedTheme === "dark");
    }, [mounted, resolvedTheme, isAnimating]);

    const isDark = resolvedTheme === "dark";

    /*
        Before next-themes is available we use false only
        for deterministic server/client rendering.

        Once mounted, visualDark becomes the real theme.
    */
    const knobIsDark =
        visualDark !== null
            ? visualDark
            : false;

    const toggleTheme = async () => {
        if (!mounted || isAnimating) return;

        const newIsDark = !isDark;

        const newTheme =
            newIsDark ? "dark" : "light";

        setIsAnimating(true);

        /*
            STEP 1
            Move the physical toggle knob FIRST.
        */
        setVisualDark(newIsDark);

        /*
            Give Motion enough time to visibly begin
            the spring animation before the page reveal.
        */
        await new Promise((resolve) =>
            setTimeout(resolve, 180)
        );

        /*
            Browser fallback.

            Theme still works normally if View Transition
            API isn't supported.
        */
        if (!document.startViewTransition) {
            setTheme(newTheme);

            setIsAnimating(false);

            return;
        }

        /*
            Radius large enough to cover the complete viewport.
        */
        const maxRadius = Math.hypot(
            window.innerWidth,
            window.innerHeight
        );

        /*
            STEP 2
            Start the browser View Transition.

            next-themes changes the actual theme here.
        */
        const transition =
            document.startViewTransition(() => {
                setTheme(newTheme);
            });

        try {
            await transition.ready;

            /*
                STEP 3
                Reveal the new theme from exact viewport center.
            */
            const animation =
                document.documentElement.animate(
                    {
                        clipPath: [
                            "circle(0px at 50% 50%)",

                            `circle(${maxRadius}px at 50% 50%)`,
                        ],
                    },
                    {
                        duration: 1200,

                        easing: "cubic-bezier(0.4, 0, 0.2, 1)", 


                        pseudoElement:
                            "::view-transition-new(root)",
                    }
                );

            /*
                Don't allow another toggle until
                the reveal animation finishes.
            */
            await animation.finished;
        } catch {
            /*
                View Transition can be interrupted.
                The theme itself has already changed,
                so there's nothing else required here.
            */
        } finally {
            setIsAnimating(false);
        }
    };

    return (
        <motion.button
            type="button"
            disabled={!mounted || isAnimating}
            onClick={toggleTheme}
            whileHover={
                mounted && !isAnimating
                    ? {
                        y: -1,
                    }
                    : undefined
            }
            whileTap={
                mounted && !isAnimating
                    ? {
                        scale: 0.96,
                    }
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
            className="
                relative

                flex
                h-9
                w-[62px]
                shrink-0
                items-center
                justify-between
                cursor-pointer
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

                    ${knobIsDark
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

                    ${knobIsDark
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

            <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                    x: knobIsDark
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
        </motion.button>
    );
}