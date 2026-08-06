"use client";

import Link from "next/link";
import { motion } from "motion/react";

const MotionLink = motion.create(Link);

const variants = {
    default:
        "h-9 border border-[#E2E6DF] bg-white px-3 text-xs font-medium text-[#657063] shadow-[0_1px_2px_rgba(24,33,22,0.03)] hover:border-[#CED6CA] hover:bg-[#F7F9F5] hover:text-[#182116] dark:border-dark-border dark:bg-dark-surface dark:text-dark-foreground-muted dark:hover:border-dark-border-strong dark:hover:bg-dark-surface-hover dark:hover:text-dark-foreground",

    primary:
        "h-14 border-0 bg-foreground px-6 text-[15px] font-semibold text-background shadow-sm hover:shadow-md dark:bg-dark-foreground dark:text-dark-background",
};

export default function LinkButton({
    href,
    children,
    icon: Icon,
    external = false,
    variant = "default",
    className = "",
    ariaLabel,
    title,
    ...props
}) {
    return (
        <MotionLink
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={ariaLabel}
            title={title}
            whileHover={{
                y: variant === "primary" ? -2 : -1,
            }}
            whileTap={{
                scale: 0.97,
            }}
            transition={{
                duration: 0.16,
            }}
            className={`
                group relative inline-flex items-center justify-center gap-2
                overflow-hidden rounded-lg
                transition-colors duration-200
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-focus/40
                dark:focus-visible:ring-dark-focus/40

                ${variants[variant]}
                ${className}
            `}
            {...props}
        >
            {Icon && (
                <Icon
                    aria-hidden="true"
                    className="relative z-10 text-[15px]"
                />
            )}

            <span className="relative z-10">
                {children}
            </span>
        </MotionLink>
    );
}