"use client";

import clsx from "clsx";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import {
  HistoryIcon,
  LayersIcon,
  LogOutIcon,
  MessageSquareIcon,
  SettingsIcon,
  ShieldCheckIcon,
} from "@animateicons/react/lucide";
import { useAuthModal } from "@/app/components/auth/AuthModalProvider";
import BrandInfo from "@/app/components/UI/BrandInfo";
import {
  CTA_BUTTON_BASE_CLASSES,
  CTA_BUTTON_GLOW_CLASS,
  CTA_BUTTON_PRIMARY_CLASSES,
} from "@/app/components/UI/ctaButtonStyles.js";
import Logo from "@/app/components/UI/Logo";
import ThemeToggle from "@/app/components/UI/ThemeToggle";
import AccountMenuItem from "@/app/components/layout/AccountMenuItem";
import usePageTransition from "@/app/hooks/usePageTransition";
import { useFormatterDraft } from "@/app/Provider/FormatterDraftProvider";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isActiveRoute = (href) =>
    pathname === href || Boolean(pathname?.startsWith(href + "/"));
  const profileMenuRef = useRef(null);
  const profileMenuTriggerRef = useRef(null);
  const { navigate, phase } = usePageTransition();
  const { data: session, status } = useSession();
  const { openAuth } = useAuthModal();
  const { clearDraft } = useFormatterDraft();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  useEffect(() => {
    if (!profileMenuOpen) return undefined;

    const handleOutsidePointer = (event) => {
      if (!profileMenuRef.current?.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
        profileMenuTriggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer, true);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer, true);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [profileMenuOpen]);

  const handleHomeNavigation = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();

    if (phase !== "idle") return;

    navigate("/");
  };

  const displayName =
    session?.user?.name || session?.user?.email || "ClassFuse user";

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
      className="sticky top-0 z-40 w-full px-0 pt-0 sm:px-4"
    >
      <motion.div
        initial={{
          maxWidth: 1900,
          marginTop: 0,
          borderRadius: 0,
        }}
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
            ? "border-[#DCE5D7]/90 bg-[#FBFCF9]/90 shadow-[0_8px_28px_rgba(24,33,22,0.09)] ring-1 ring-black/[0.02] dark:border-[#343D33]/90 dark:bg-[#111611]/88 dark:shadow-[0_12px_36px_rgba(0,0,0,0.38)]"
            : "border-x-transparent border-t-transparent border-b-[#DDE4D8]/85 bg-[#F1F3EF]/96 shadow-[0_1px_0_rgba(24,33,22,0.02)] dark:border-b-[#292F29] dark:bg-[#0B0B0C]/94",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-lime/25 to-transparent opacity-60 dark:opacity-30"
        />

        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 w-full items-center justify-between gap-4 px-4 sm:px-6"
        >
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

          <div className="hidden items-center gap-1 lg:flex">
            <Link
              href="/#workflow"
              className="rounded-[8px] px-3 py-2 text-[11px] font-medium text-foreground-secondary transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 dark:text-dark-foreground-muted dark:hover:bg-dark-surface-subtle dark:hover:text-dark-foreground"
            >
              How it works
            </Link>
            <Link
              href="/#capabilities"
              className="rounded-[8px] px-3 py-2 text-[11px] font-medium text-foreground-secondary transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 dark:text-dark-foreground-muted dark:hover:bg-dark-surface-subtle dark:hover:text-dark-foreground"
            >
              Capabilities
            </Link>
            <Link
              href="/#faq"
              className="rounded-[8px] px-3 py-2 text-[11px] font-medium text-foreground-secondary transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 dark:text-dark-foreground-muted dark:hover:bg-dark-surface-subtle dark:hover:text-dark-foreground"
            >
              FAQ
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {status === "authenticated"
              ? <div
                  ref={profileMenuRef}
                  className="relative shrink-0"
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setProfileMenuOpen(true);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") setProfileMenuOpen(false);
                  }}
                >
                  <motion.button
                    ref={profileMenuTriggerRef}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setProfileMenuOpen((value) => !value)}
                    aria-haspopup="menu"
                    aria-expanded={profileMenuOpen}
                    aria-controls="profile-menu"
                    className="flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-[#DCE3D7] bg-white/80 py-1 pl-1 pr-2.5 text-[11px] font-medium text-[#394235] transition-colors hover:border-[#B8C8AE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 dark:border-[#303A30] dark:bg-[#151A15] dark:text-[#DDE6D7] dark:hover:border-[#52624F] dark:focus-visible:ring-brand-lime/35"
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
                        profileMenuOpen && "rotate-180",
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
                        id="profile-menu"
                        data-lenis-prevent
                        role="menu"
                        aria-label="Account menu"
                        className="absolute right-0 top-[calc(100%+8px)] z-50 max-h-[70vh] w-[min(240px,calc(100vw-24px))] overflow-y-auto overscroll-contain touch-pan-y rounded-[10px] border border-[#DDE4D8] bg-[#FBFCF9] p-1.5 shadow-[0_12px_34px_rgba(17,25,14,0.14)] dark:border-[#303A30] dark:bg-[#121812] dark:shadow-[0_14px_38px_rgba(0,0,0,0.42)]"
                      >
                        <div className="border-b border-[#E8ECE4] px-2.5 py-2.5 dark:border-[#273127]">
                          <p className="truncate text-[11px] font-semibold text-[#30382D] dark:text-[#E5EBE1]">
                            {displayName}
                          </p>
                          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#8C9686] dark:text-[#7F8C7C]">
                            SIGNED IN
                          </p>
                        </div>

                        <AccountMenuItem
                          href="/tool"
                          Icon={LayersIcon}
                          active={isActiveRoute("/tool")}
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          Open workspace
                        </AccountMenuItem>

                        <AccountMenuItem
                          href="/history"
                          Icon={HistoryIcon}
                          active={isActiveRoute("/history")}
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          Formatting history
                        </AccountMenuItem>

                        <AccountMenuItem
                          href="/settings/testimonial"
                          Icon={MessageSquareIcon}
                          active={isActiveRoute("/settings/testimonial")}
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          My testimonial
                        </AccountMenuItem>

                        <AccountMenuItem
                          href="/settings/accounts"
                          Icon={SettingsIcon}
                          active={isActiveRoute("/settings/accounts")}
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          Account settings
                        </AccountMenuItem>

                        {session?.user?.role === "admin" && (
                          <AccountMenuItem
                            href="/admin"
                            Icon={ShieldCheckIcon}
                            tone="brand"
                            active={isActiveRoute("/admin")}
                            onClick={() => setProfileMenuOpen(false)}
                          >
                            Admin workspace
                          </AccountMenuItem>
                        )}

                        <AccountMenuItem
                          Icon={LogOutIcon}
                          tone="danger"
                          onClick={() => {
                            setProfileMenuOpen(false);
                            clearDraft();
                            signOut({ callbackUrl: "/" });
                          }}
                        >
                          Sign out
                        </AccountMenuItem>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              : status === "unauthenticated"
                ? <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => openAuth("login")}
                    className={`${CTA_BUTTON_BASE_CLASSES} h-9 px-4 text-[11px] ${CTA_BUTTON_PRIMARY_CLASSES}`}
                  >
                    <span
                      aria-hidden="true"
                      className={CTA_BUTTON_GLOW_CLASS}
                    />
                    <span className="relative z-10">Sign In</span>
                  </motion.button>
                : <span
                    aria-hidden="true"
                    className="h-8 w-[72px] animate-pulse rounded-lg bg-[#EEF1EA] dark:bg-[#1B221B]"
                  />}

            <ThemeToggle />
          </div>
        </nav>
      </motion.div>
    </motion.header>
  );
}
