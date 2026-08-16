"use client";

import Link from "next/link";
import { motion } from "motion/react";

import usePageTransition from "@/app/hooks/usePageTransition";

const MotionLink = motion.create(Link);

const variants = {
    primary: `
    border border-transparent
    bg-foreground dark:bg-dark-foreground
    text-background dark:text-dark-background
    shadow-sm hover:shadow-md
  `,

    outline: `
    border border-border dark:border-dark-border
    bg-transparent
    text-foreground dark:text-dark-foreground
    hover:bg-surface dark:hover:bg-dark-surface
  `,
};

const iconHoverClasses = {
    right: "group-hover:translate-x-0.5",
    left: "group-hover:-translate-x-0.5",
    up: "group-hover:-translate-y-0.5",
    down: "group-hover:translate-y-0.5",
    none: "",
};

export default function CTALinkButton({
    href,
    children,

    variant = "primary",
    className = "",

    icon: Icon,
    iconPosition = "right",
    iconHover = "right",

    ...props
}) {
    const { navigate, phase } = usePageTransition();

    const handleNavigation = (event) => {
        // Preserve browser behavior for modifier clicks
        if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        // Same-page anchor
        if (href?.startsWith("#")) {
            const target = document.querySelector(href);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });

            // Keep the URL/hash in sync without triggering a page reload
            window.history.pushState(null, "", href);

            return;
        }

        event.preventDefault();

        // Don't allow another navigation during transition
        if (phase !== "idle") return;

        navigate(href);
    };

    const icon = Icon && (
        <Icon
            aria-hidden="true"
            className={`
        relative z-10 shrink-0 text-[15px]
        transition-transform duration-200
        ${iconHoverClasses[iconHover] ?? ""}
      `}
        />
    );

    return (
        <MotionLink
            href={href}
            onClick={handleNavigation}
            whileHover={{
                y: -2,
            }}
            whileTap={{
                scale: 0.98,
            }}
            transition={{
                duration: 0.2,
                ease: "easeOut",
            }}
            className={`
        group relative flex h-11
        items-center justify-center gap-2
        overflow-hidden rounded-lg px-5
        text-[13px] font-semibold

        transition-[background-color,border-color,box-shadow]
        duration-200

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-focus/50
        dark:focus-visible:ring-dark-focus/50

        ${variants[variant] ?? variants.primary}
        ${className}
      `}
            {...props}
        >
            {variant === "primary" && (
                <span
                    aria-hidden="true"
                    className="
            absolute inset-0
            bg-brand-gradient
            opacity-0
            transition-opacity duration-300
            group-hover:opacity-100
          "
                />
            )}

            {iconPosition === "left" && icon}

            <span className="relative z-10">
                {children}
            </span>

            {iconPosition === "right" && icon}
        </MotionLink>
    );
}