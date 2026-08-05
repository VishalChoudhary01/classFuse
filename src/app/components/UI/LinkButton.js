"use client";

import Link from "next/link";
import { motion } from "motion/react";

const MotionLink = motion.create(Link);

export default function LinkButton({
    href,
    children,
    icon: Icon,
    external = false,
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
                y: -1,
            }}
            whileTap={{
                scale: 0.97,
            }}
            transition={{
                duration: 0.16,
            }}
            className={`inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[#E2E6DF] bg-white px-3 text-xs font-medium text-[#657063] shadow-[0_1px_2px_rgba(24,33,22,0.03)] transition-colors duration-200 hover:border-[#CED6CA] hover:bg-[#F7F9F5] hover:text-[#182116] focus-visible:ring-2 focus-visible:ring-focus/40 focus-visible:outline-none dark:border-dark-border dark:bg-dark-surface dark:text-dark-foreground-muted dark:hover:border-dark-border-strong dark:hover:bg-dark-surface-hover dark:hover:text-dark-foreground dark:focus-visible:ring-dark-focus/40 ${className} `}
            {...props}
        >
            {Icon && (
                <Icon
                    aria-hidden="true"
                    className="text-[15px]"
                />
            )}

            {children}
        </MotionLink>
    );
}