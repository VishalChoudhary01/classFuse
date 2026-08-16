"use client";

import React from "react";
import { motion } from "motion/react";

const SectionTitle = ({ titleNum, title }) => {
  return (
    <div className="flex items-center gap-[14px]">
      {/* Number */}
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{
          duration: 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          font-mono
          text-[12px]
          font-bold
          tracking-[1px]
          text-[#35551d]
          dark:text-dark-editor-code-lime
        "
      >
        {titleNum}
      </motion.span>

      {/* Line */}
      <div className="relative h-px w-[38px] bg-black/20 dark:bg-white/20">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{
            duration: 0.6,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            absolute
            inset-0
            origin-left
            bg-black/35
            dark:bg-white/30
          "
        />

        {/* Accent dot */}
        <motion.div
          initial={{ left: "0%" }}
          whileInView={{ left: "100%" }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{
            duration: 0.7,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            absolute
            top-1/2
            h-[3px]
            w-[3px]
            -translate-y-1/2
            -translate-x-1/2
            rounded-full
            bg-[#9fbe00]
            shadow-[0_0_4px_1px_rgba(159,190,0,0.35)]
            dark:bg-dark-editor-code-lime
            dark:shadow-[0_0_4px_1px_rgba(182,214,0,0.55),0_0_8px_2px_rgba(182,214,0,0.2)]
          "
        />
      </div>

      {/* Title */}
      <motion.span
        initial={{ opacity: 0, x: 8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{
          duration: 0.5,
          delay: 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          whitespace-nowrap
          font-mono
          text-[8.5px]
          md:text-[12px]
          font-bold
          uppercase
          tracking-[2.8px]
          text-[#292929]
          dark:text-dark-editor-success
        "
      >
        {title}
      </motion.span>
    </div>
  );
};

export default SectionTitle;