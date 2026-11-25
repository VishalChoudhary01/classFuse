"use client";

import { motion } from "motion/react";
import Link from "next/link";

import usePageTransition from "@/app/hooks/usePageTransition";
import {
  CTA_BUTTON_BASE_CLASSES,
  CTA_BUTTON_GLOW_CLASS,
  CTA_BUTTON_OUTLINE_CLASSES,
  CTA_BUTTON_PRIMARY_CLASSES,
} from "./ctaButtonStyles.js";

const MotionLink = motion.create(Link);

const variants = {
  primary: CTA_BUTTON_PRIMARY_CLASSES,
  outline: CTA_BUTTON_OUTLINE_CLASSES,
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
  iconSize,
  iconPosition = "right",
  iconHover = "right",

  ...props
}) {
  const { navigate, phase } = usePageTransition();

  const handleNavigation = (event) => {
    // Preserve browser behavior for modifier clicks
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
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
      size={iconSize}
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
        ${CTA_BUTTON_BASE_CLASSES}
        h-11 px-5 text-[13px]
        ${variants[variant] ?? variants.primary}
        ${className}
      `}
      {...props}
    >
      {variant === "primary" && (
        <span aria-hidden="true" className={CTA_BUTTON_GLOW_CLASS} />
      )}

      {iconPosition === "left" && icon}

      <span className="relative z-10">{children}</span>

      {iconPosition === "right" && icon}
    </MotionLink>
  );
}
