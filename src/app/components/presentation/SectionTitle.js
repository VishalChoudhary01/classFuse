"use client";

import React from "react";
import { motion } from "motion/react";

const SectionTitle = ({ titleNum, title }) => {
  return (
    <div className="flex items-center gap-[16px]">
      {/* Number */}
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{
          duration: 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="font-mono text-[12px] font-bold tracking-[1px] text-[#b6d600]"
      >
        {titleNum}
      </motion.span>

      {/* Line */}
      <div className="relative h-px w-[35px] bg-[#292929]">
        {/* Line drawing */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{
            duration: 0.6,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 origin-left bg-[#555]"
        />

        {/* Moving glow */}
        <motion.div
          initial={{ left: "0%" }}
          whileInView={{ left: "100%" }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{
            duration: 0.7,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className=" absolute top-1/2 h-[2px] w-[2px] -translate-y-1/2 rounded-full bg-[#d9ff00] shadow-[0_0_4px_1px_#b6d600,0_0_10px_2px_rgba(182,214,0,0.5)] " />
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
        className="whitespace-nowrap font-mono text-[12px] font-bold uppercase tracking-[2.8px] text-[#85858d]">
        {title}
      </motion.span>
    </div>
  );
};

export default SectionTitle;