import { motion } from "motion/react";
import CardGrid from "./CardGrid";

function FeatureCard({ children, className = "" }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={` group relative overflow-hidden rounded-[20px] border border-[#DCE2D8] bg-[#F0F3ED] shadow-[0_16px_55px_rgba(24,33,22,0.055),inset_0_1px_0_rgba(255,255,255,0.9)] transition-[border-color,box-shadow] duration-300 hover:border-[#CCD5C8] hover:shadow-[0_22px_70px_rgba(24,33,22,0.075),inset_0_1px_0_rgba(255,255,255,0.95)] dark:border-dark-border dark:bg-dark-editor dark:shadow-none dark:hover:border-dark-border-strong ${className} `}
    >
      <CardGrid />

      <div
        aria-hidden="true"
        className=" pointer-events-none absolute inset-[1px] rounded-[19px] ring-1 ring-white/50 dark:ring-white/[0.02] "
      />

      {children}
    </motion.article>
  );
}

export default FeatureCard;
