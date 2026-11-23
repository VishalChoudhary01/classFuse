"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  FiAlertCircle,
  FiAlertTriangle,
  FiCheckCircle,
  FiInfo,
  FiX,
} from "react-icons/fi";

const TOAST_VARIANTS = {
  success: {
    Icon: FiCheckCircle,
    panel:
      "border-[#C7D9BE] bg-[#F7FAF4] text-[#49663C] dark:border-[#344A31] dark:bg-[#121912] dark:text-[#B9D5A8]",
    icon:
      "border-[#C7D9BE] bg-[#EAF2E4] text-[#587A46] dark:border-[#344A31] dark:bg-[#1B2919] dark:text-[#B9D5A8]",
    accent: "bg-brand-lime-green dark:bg-brand-lime",
    progress: "bg-brand-lime-green dark:bg-brand-lime",
  },
  error: {
    Icon: FiAlertCircle,
    panel:
      "border-[#E7C7C3] bg-[#FCF5F4] text-[#9B4B43] dark:border-[#593630] dark:bg-[#211513] dark:text-[#E2A49B]",
    icon:
      "border-[#E7C7C3] bg-[#F7E8E5] text-[#A95349] dark:border-[#593630] dark:bg-[#321C18] dark:text-[#E2A49B]",
    accent: "bg-[#C96B60] dark:bg-[#D47A70]",
    progress: "bg-[#C96B60] dark:bg-[#D47A70]",
  },
  warning: {
    Icon: FiAlertTriangle,
    panel:
      "border-[#E7D8BC] bg-[#FBF7EF] text-[#866632] dark:border-[#51432C] dark:bg-[#211B12] dark:text-[#D5B982]",
    icon:
      "border-[#E7D8BC] bg-[#F5ECD9] text-[#96733D] dark:border-[#51432C] dark:bg-[#302514] dark:text-[#D5B982]",
    accent: "bg-[#BE944C] dark:bg-[#D1A75E]",
    progress: "bg-[#BE944C] dark:bg-[#D1A75E]",
  },
  info: {
    Icon: FiInfo,
    panel:
      "border-[#C8D7E0] bg-[#F4F8FB] text-[#45677D] dark:border-[#344A58] dark:bg-[#111A20] dark:text-[#A9C9DA]",
    icon:
      "border-[#C8D7E0] bg-[#E6F0F6] text-[#4E7892] dark:border-[#344A58] dark:bg-[#1A2A35] dark:text-[#A9C9DA]",
    accent: "bg-[#6A9DBB] dark:bg-[#78AFCF]",
    progress: "bg-[#6A9DBB] dark:bg-[#78AFCF]",
  },
};

export default function ToastItem({ toast, onDismiss }) {
  const variant = TOAST_VARIANTS[toast.type] || TOAST_VARIANTS.info;
  const Icon = variant.Icon;

  return (
    <motion.li
      layout
      role={toast.type === "error" ? "alert" : "status"}
      aria-atomic="true"
      initial={{
        opacity: 0,
        x: 24,
        y: 5,
        scale: 0.97,
        filter: "blur(5px)",
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      exit={{
        opacity: 0,
        x: 28,
        scale: 0.97,
        filter: "blur(4px)",
        transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
      }}
      transition={{
        type: "spring",
        stiffness: 420,
        damping: 34,
        mass: 0.72,
      }}
      className="pointer-events-auto w-full"
    >
      <div
        className={`relative isolate flex gap-3 overflow-hidden rounded-xl border px-3.5 py-3 shadow-[0_12px_32px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,0.65)] backdrop-blur-xl dark:shadow-[0_14px_38px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.025)] ${variant.panel}`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-y-2.5 left-0 w-[2px] rounded-r-full opacity-80 ${variant.accent}`}
        />

        <span
          aria-hidden="true"
          className={`relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${variant.icon}`}
        >
          <Icon className="text-[16px]" />
        </span>

        <div className="relative z-10 min-w-0 flex-1 pr-1">
          <p className="text-[12px] font-semibold leading-5 tracking-[-0.01em]">
            {toast.title}
          </p>

          {toast.description && (
            <p className="mt-0.5 break-words text-[10.5px] leading-[1.55] text-editor-text-muted dark:text-dark-editor-text-muted">
              {toast.description}
            </p>
          )}

          {toast.action?.href && toast.action?.label && (
            <Link
              href={toast.action.href}
              onClick={() => onDismiss(toast.id)}
              className="mt-1.5 inline-flex text-[10px] font-semibold underline decoration-current/30 underline-offset-4 transition-opacity hover:opacity-75"
            >
              {toast.action.label}
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => onDismiss(toast.id)}
          aria-label="Dismiss notification"
          className="relative z-10 -mr-1 -mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-current/55 transition-colors hover:bg-black/[0.045] hover:text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current/30 dark:hover:bg-white/[0.06]"
        >
          <FiX aria-hidden="true" className="text-[13px]" />
        </button>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent dark:via-white/10"
        />

        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{
            duration: Math.max(toast.duration || 3500, 500) / 1000,
            ease: "linear",
          }}
          style={{ transformOrigin: "left" }}
          className={`absolute bottom-0 left-0 h-[2px] w-full opacity-65 ${variant.progress}`}
        />
      </div>
    </motion.li>
  );
}
