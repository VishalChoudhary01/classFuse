"use client";

import { motion, useMotionValueEvent, useScroll, } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { FiGithub } from "react-icons/fi";
import clsx from "clsx";

import ThemeToggle from "@/app/components/UI/ThemeToggle";

import Logo from "@/app/components/UI/Logo";
import BrandInfo from "@/app/components/UI/BrandInfo";
import LinkButton from "../UI/LinkButton";
import usePageTransition from "@/app/hooks/usePageTransition";




export default function Navbar() {
    const { scrollY } = useScroll();

    const [scrolled, setScrolled] = useState(false);

    const { navigate, phase } = usePageTransition();


    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 20);
    });


    const handleHomeNavigation = (event) => {
        // Keep Ctrl/Cmd/Shift click behavior working
        if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();

        // Prevent clicking again during animation
        if (phase !== "idle") return;

        navigate("/");
    };

    return (
        <motion.header

            initial={{
                y: -70,
                opacity: 0,
            }}
            animate={{
                y: 0,
                opacity: 1,
            }}
            transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="sticky md:top-0 -top-2.5 z-40 w-full px-0 pt-0 sm:px-4 "
        >


            <motion.div
                animate={{
                    maxWidth: scrolled
                        ? 1180
                        : 1900,

                    marginTop: scrolled
                        ? 12
                        : 0,

                    borderRadius: scrolled
                        ? 18
                        : 0,
                }}
                transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className={clsx(` relative mx-auto w-full border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300`,
                    scrolled ? `border-[#DDE3D9]/80 bg-white/75 shadow-[0_2px_10px_rgba(24,33,22,0.05)] dark:border-dark-border/80 dark:bg-[#090B09]/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.28)]`
                        : `border-x-transparent border-t-transparent border-b-[#E7EAE4] bg-white/95 shadow-[0_1px_0_rgba(24,33,22,0.02)] dark:border-b-dark-border dark:bg-[#090B09]/92 `
                )}
            >


                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-lime/25 to-transparent opacity-60 dark:opacity-30  "
                />

                <nav className="mx-auto flex h-16 w-full items-center justify-between px-4 sm:px-6 ">



                    <Link
                        href="/"
                        onClick={handleHomeNavigation}
                        aria-label="ClassFuse home"
                        className="group flex min-w-0 items-center gap-2.5"
                    >
                        <motion.div
                            whileHover={{
                                scale: 1.05,
                                rotate: -2,
                            }}
                            whileTap={{
                                scale: 0.96,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 22,
                            }}
                            className="relative flex shrink-0 items-center justify-center"
                        >
                            {/* Glow */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-1 rounded-full bg-brand-lime/8 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-lime/6 "
                            />

                            <Logo className="md:h-5 md:w-12 w-10 h-5" /> 

                        </motion.div>

                        <BrandInfo />
                    </Link>



                    <div
                        className="flex items-center gap-2 "
                    >
                        <span className="hidden md:block">

                            <LinkButton
                                href="https://github.com/VishalChoudhary01"
                                external
                                icon={FiGithub}
                                ariaLabel="View ClassFuse on GitHub"
                                title="GitHub"
                                className="hidden sm:flex"
                            >
                                <span className="hidden md:inline">
                                    GitHub
                                </span>

                            </LinkButton>

                        </span>



                        {/* DIVIDER */}

                        <div
                            aria-hidden="true"
                            className="mx-1 hidden h-5 w-px bg-[#E5E9E2] sm:block dark:bg-dark-border "
                        />


                        {/* THEME */}

                        <ThemeToggle />
                    </div>
                </nav>
            </motion.div>
        </motion.header>
    );
}
