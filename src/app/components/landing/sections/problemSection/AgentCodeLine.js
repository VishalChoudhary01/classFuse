import { motion } from "motion/react";

function AgentCodeLine({ className, index }) {
  const offsets = [
    "ml-0",
    "ml-5",
    "ml-9",
    "ml-4",
    "ml-12",
    "ml-7",
    "ml-2",
    "ml-10",
    "ml-6",
    "ml-14",
    "ml-4",
    "ml-12",
    "ml-7",
  ];

  const colors = [
    "text-[#9A6B00] dark:text-brand-yellow",
    "text-[#667D00] dark:text-brand-lime",
    "text-[#557E13] dark:text-brand-lime-green",
    "text-[#317A27] dark:text-brand-green",
    "text-[#667D00] dark:text-brand-lime",
    "text-[#2D7025] dark:text-brand-deep-green",
    "text-[#9A6B00] dark:text-brand-gold",
    "text-[#557E13] dark:text-brand-lime-green",
    "text-[#317A27] dark:text-brand-green",
    "text-[#2D7025] dark:text-brand-deep-green",
    "text-[#317A27] dark:text-brand-green",
    "text-[#667D00] dark:text-brand-lime",
    "text-[#2D7025] dark:text-brand-deep-green",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -8, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: 0.12 + index * 0.035,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={` ${offsets[index]} ${colors[index]} relative w-fit font-mono text-[11px] font-semibold tracking-[-0.015em] sm:text-[12px] `}
    >
      <span
        aria-hidden="true"
        className=" absolute -left-3 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-current opacity-35 "
      />

      {className}
    </motion.div>
  );
}

export default AgentCodeLine;
