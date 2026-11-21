"use client";

import {
    motion,
    AnimatePresence,
    useMotionValueEvent,
    useScroll,
} from "motion/react";
import Link from "next/link";
import { useState } from "react";
import {
    FiGithub,
    FiLogOut,
    FiLayers,
    FiChevronDown,
    FiClock,
} from "react-icons/fi";
import clsx from "clsx";
import { signOut, useSession } from "next-auth/react";

import ThemeToggle from "@/app/components/UI/ThemeToggle";
import Logo from "@/app/components/UI/Logo";
import BrandInfo from "@/app/components/UI/BrandInfo";
import LinkButton from "../UI/LinkButton";
import usePageTransition from "@/app/hooks/usePageTransition";
import { useAuthModal } from "@/app/components/auth/AuthModalProvider";
import { useFormatterDraft } from "@/app/Provider/FormatterDraftProvider";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const { navigate, phase } = usePageTransition();
    const { data: session, status } = useSession();
    const { openAuth } = useAuthModal();
    const { clearDraft } = useFormatterDraft();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 20);
    });

    const handleHomeNavigation = (event) => {
        if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();

        if (phase !== "idle") return;

        navigate("/");
    };

    const displayName =
        session?.user?.name ||
        session?.user?.email ||
        "ClassFuse user";

    const initials = displayName
        .split(/[\s@._-]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("");

    return (
        <motion.header
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="sticky -top-2.5 z-40 w-full px-0 pt-0 sm:px-4 md:top-0"
        >
            <motion.div
                animate={{
                    maxWidth: scrolled ? 1180 : 1900,
                    marginTop: scrolled ? 12 : 0,
                    borderRadius: scrolled ? 18 : 0,
                }}
                transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className={clsx(
                    "relative mx-auto w-full border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300",
                    scrolled
                        ? "border-[#DDE3D9]/80 bg-white/75 shadow-[0_2px_10px_rgba(24,33,22,0.05)] dark:border-dark-border/80 dark:bg-[#090B09]/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.28)]"
                        : "border-x-transparent border-t-transparent border-b-[#E7EAE4] bg-white/95 shadow-[0_1px_0_rgba(24,33,22,0.02)] dark:border-b-dark-border dark:bg-[#090B09]/92"
                )}
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-lime/25 to-transparent opacity-60 dark:opacity-30"
                />

                <nav className="mx-auto flex h-16 w-full items-center justify-between px-4 sm:px-6">
                    <Link
                        href="/"
                        onClick={handleHomeNavigation}
                        aria-label="ClassFuse home"
                        className="group flex min-w-0 items-center gap-2.5"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: -2 }}
                            whileTap={{ scale: 0.96 }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 22,
                            }}
                            className="relative flex shrink-0 items-center justify-center"
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-1 rounded-full bg-brand-lime/8 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100 dark:bg-brand-lime/6"
                            />
                            <Logo className="h-5 w-10 md:h-5 md:w-12" />
                        </motion.div>

                        <BrandInfo />
                    </Link>

                    <div className="flex items-center gap-2">
                        <span className="hidden md:block">
                            <LinkButton
                                href="https://github.com/VishalChoudhary01"
                                external
                                icon={FiGithub}
                                ariaLabel="View ClassFuse on GitHub"
                                title="GitHub"
                                className="hidden sm:flex"
                            >
                                <span className="hidden md:inline">GitHub</span>
                            </LinkButton>
                        </span>

                        <div
                            aria-hidden="true"
                            className="mx-1 hidden h-5 w-px bg-[#E5E9E2] sm:block dark:bg-dark-border"
                        />

                        {status === "authenticated" ? (
                            <div className="relative">
                                <motion.button
                                    type="button"
                                    whileTap={{ scale: 0.97 }}
                                    onClick={() => setProfileMenuOpen((value) => !value)}
                                    aria-haspopup="menu"
                                    aria-expanded={profileMenuOpen}
                                    className="flex h-9 items-center gap-2 rounded-full border border-[#DCE3D7] bg-white/80 py-1 pl-1 pr-2.5 text-[11px] font-medium text-[#394235] transition-colors hover:border-[#B8C8AE] dark:border-[#303A30] dark:bg-[#151A15] dark:text-[#DDE6D7] dark:hover:border-[#52624F]"
                                >
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#BBD18E] bg-[#EAF2DF] font-mono text-[9px] font-semibold text-[#54752E] dark:border-[#536B3E] dark:bg-[#26351F] dark:text-[#C4E39A]">
                                        {initials || "CF"}
                                    </span>

                                    <span className="hidden max-w-[105px] truncate sm:inline">
                                        {displayName.split("@")[0]}
                                    </span>

                                    <FiChevronDown
                                        aria-hidden="true"
                                        className={clsx(
                                            "text-[12px] transition-transform",
                                            profileMenuOpen && "rotate-180"
                                        )}
                                    />
                                </motion.button>

                                <AnimatePresence>
                                    {profileMenuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 6, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 4, scale: 0.98 }}
                                            transition={{ duration: 0.15 }}
                                            role="menu"
                                            className="absolute right-0 top-[calc(100%+10px)] z-50 w-52 overflow-hidden rounded-xl border border-[#DDE4D8] bg-[#FBFCF9] p-1.5 shadow-[0_12px_34px_rgba(17,25,14,0.14)] dark:border-[#303A30] dark:bg-[#121812] dark:shadow-[0_14px_38px_rgba(0,0,0,0.42)]"
                                        >
                                            <div className="border-b border-[#E8ECE4] px-2.5 py-2.5 dark:border-[#273127]">
                                                <p className="truncate text-[11px] font-semibold text-[#30382D] dark:text-[#E5EBE1]">
                                                    {displayName}
                                                </p>
                                                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#8C9686] dark:text-[#7F8C7C]">
                                                    SIGNED IN
                                                </p>
                                            </div>

                                            <Link
                                                href="/tool"
                                                role="menuitem"
                                                onClick={() => setProfileMenuOpen(false)}
                                                className="flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-[11px] text-[#475141] transition-colors hover:bg-[#EEF3E9] dark:text-[#D1DCCB] dark:hover:bg-[#202A20]"
                                            >
                                                <FiLayers className="text-[13px]" />
                                                Open workspace
                                            </Link>

                                            <Link
                                                href="/history"
                                                role="menuitem"
                                                onClick={() => setProfileMenuOpen(false)}
                                                className="flex items-center gap-2 rounded-lg px-2.5 py-2.5 text-[11px] text-[#475141] transition-colors hover:bg-[#EEF3E9] dark:text-[#D1DCCB] dark:hover:bg-[#202A20]"
                                            >
                                                <FiClock className="text-[13px]" />
                                                Formatting history
                                            </Link>

                                            <button
                                                type="button"
                                                role="menuitem"
                                                onClick={() => {
                                                    clearDraft();
                                                    signOut({ callbackUrl: "/" });
                                                }}
                                                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2.5 text-left text-[11px] text-[#8C5148] transition-colors hover:bg-[#F8EEEB] dark:text-[#D79A90] dark:hover:bg-[#2A1D1A]"
                                            >
                                                <FiLogOut className="text-[13px]" />
                                                Sign out
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : status === "unauthenticated" ? (
                            <motion.button
                                type="button"
                                whileHover={{ y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => openAuth("login")}
                                className="flex h-9 items-center gap-1.5 rounded-lg border border-[#B7CB90] bg-[#F3F8EA] px-3 text-[11px] font-semibold text-[#465F2D] shadow-[0_1px_3px_rgba(54,80,30,0.06)] transition-colors hover:border-[#9DBB68] hover:bg-[#EAF3DB] dark:border-[#40533A] dark:bg-[#172117] dark:text-[#C5DCA9] dark:hover:border-[#5A744E] dark:hover:bg-[#1D2A1C]"
                            >
                                Sign in
                                <FiLogOut
                                    aria-hidden="true"
                                    className="rotate-180 text-[12px]"
                                />
                            </motion.button>
                        ) : (
                            <span
                                aria-hidden="true"
                                className="h-8 w-[72px] animate-pulse rounded-lg bg-[#EEF1EA] dark:bg-[#1B221B]"
                            />
                        )}

                        <ThemeToggle />
                    </div>
                </nav>
            </motion.div>
        </motion.header>
    );
}
