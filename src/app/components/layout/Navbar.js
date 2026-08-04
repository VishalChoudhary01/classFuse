"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FiGithub } from "react-icons/fi";

import logo from "../../../../public/images/classfuze-logo.png";

import ThemeToggle from "@/app/components/UI/ThemeToggle";

export default function Navbar() {
    return (
        <header
            className="
                sticky
                top-0
                z-40

                w-full

                border-b
                border-[#E7EAE4]
                dark:border-dark-border

                bg-white/95
                dark:bg-[#090B09]/92

                shadow-[0_1px_0_rgba(24,33,22,0.02)]

                backdrop-blur-xl

                transition-colors
                duration-300
            "
        >
            {/* =====================================================
                SUBTLE TOP BRAND LINE
            ===================================================== */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    inset-x-0
                    top-0

                    h-px

                    bg-gradient-to-r
                    from-transparent
                    via-brand-lime/25
                    to-transparent

                    opacity-60

                    dark:opacity-30
                "
            />

            <nav
                className="
                    mx-auto

                    flex
                    h-16
                    w-full
                    max-w-[1900px]

                    items-center
                    justify-between

                    px-4
                    sm:px-6
                "
            >
                {/* =================================================
                    LEFT — BRAND
                ================================================= */}

                <a
                    href="/"
                    aria-label="ClassFuse home"
                    className="
                        group

                        flex
                        min-w-0
                        items-center
                        gap-2.5
                    "
                >
                    {/* =============================================
                        LOGO
                    ============================================= */}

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
                        className="
                            relative

                            flex h-9
                            w-9
                            shrink-0

                            items-center
                            justify-center
                        "
                    >
                        {/* LIGHT BRAND GLOW */}

                        <div
                            aria-hidden="true"
                            className="
                                pointer-events-none

                                absolute
                                inset-1

                                rounded-full

                                bg-brand-lime/[0.08]

                                opacity-0
                                blur-lg

                                transition-opacity
                                duration-300

                                group-hover:opacity-100

                                dark:bg-brand-lime/[0.06]
                            "
                        />

                        <Image
                            src={logo}
                            alt="ClassFuse logo"
                            priority
                            className="
                                relative
                                z-10

                                h-8
                                w-8

                                select-none
                                object-contain
                            "
                        />
                    </motion.div>

                    {/* =============================================
                        BRAND CONTENT
                    ============================================= */}

                    <div className="min-w-0">
                        <div
                            className="
                                flex
                                items-center
                                gap-2
                            "
                        >
                            <span
                                className="
                                    truncate

                                    text-[17px]
                                    font-semibold
                                    tracking-[-0.03em]

                                    text-[#182116]
                                    dark:text-dark-foreground

                                    sm:text-[18px]
                                "
                            >
                                ClassFuse
                            </span>

                            {/* TAILWIND BADGE */}

                            <span
                                className="hidden items-center gap-1.5 rounded-full border border-[#B7DDF0] bg-[#EDF8FD] px-2 py-[3px] text-[9px] font-semibold uppercase tracking-[0.08em] text-[#087EAE] dark:border-dark-primary/20 dark:bg-dark-primary-soft dark:text-dark-primary sm:inline-flex "
                            >
                                <span
                                    className="
                                        h-1
                                        w-1

                                        rounded-full

                                        bg-[#0EA5E9]

                                        dark:bg-dark-primary
                                    "
                                />

                                Tailwind
                            </span>
                        </div>

                        {/* TAGLINE */}

                        <p
                            className="
                                mt-0.5

                                hidden
                                truncate

                                text-[11px]
                                font-normal
                                tracking-[-0.01em]

                                text-[#8B9188]
                                dark:text-dark-foreground-subtle

                                sm:block
                            "
                        >
                            Multiline in. One line out.
                        </p>
                    </div>
                </a>

                {/* =================================================
                    RIGHT — ACTIONS
                ================================================= */}

                <div
                    className="
                        flex
                        items-center
                        gap-2
                    "
                >
                    {/* =============================================
                        GITHUB
                    ============================================= */}

                    <motion.a
                        href="https://github.com/VishalChoudhary01"
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{
                            y: -1,
                        }}
                        whileTap={{
                            scale: 0.97,
                        }}
                        transition={{
                            duration: 0.16,
                        }}
                        aria-label="View ClassFuse on GitHub"
                        title="GitHub"
                        className="
                            hidden
                            h-9

                            items-center
                            justify-center
                            gap-2

                            rounded-lg

                            border
                            border-[#E2E6DF]

                            bg-white

                            px-3

                            text-xs
                            font-medium

                            text-[#657063]

                            shadow-[0_1px_2px_rgba(24,33,22,0.03)]

                            transition-colors
                            duration-200

                            hover:border-[#CED6CA]
                            hover:bg-[#F7F9F5]
                            hover:text-[#182116]

                            dark:border-dark-border
                            dark:bg-dark-surface
                            dark:text-dark-foreground-muted

                            dark:hover:border-dark-border-strong
                            dark:hover:bg-dark-surface-hover
                            dark:hover:text-dark-foreground

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-focus/40

                            dark:focus-visible:ring-dark-focus/40

                            sm:flex
                        "
                    >
                        <FiGithub
                            aria-hidden="true"
                            className="text-[15px]"
                        />

                        <span className="hidden md:inline">
                            GitHub
                        </span>
                    </motion.a>

                    {/* DIVIDER */}

                    <div
                        aria-hidden="true"
                        className="
                            mx-1

                            hidden
                            h-5
                            w-px

                            bg-[#E5E9E2]
                            dark:bg-dark-border

                            sm:block
                        "
                    />

                    {/* THEME */}

                    <ThemeToggle />
                </div>
            </nav>
        </header>
    );
}