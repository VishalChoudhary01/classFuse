import { motion } from "motion/react";
import { FiArrowRight } from "react-icons/fi";

function FuseConnector() {
  return (
    <div className=" relative flex min-h-[90px] items-center justify-center lg:min-h-0 ">
      {/* MOBILE LINE */}
      <div className=" absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border dark:bg-dark-border lg:hidden " />

      {/* DESKTOP BASE LINE */}
      <div className=" absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-border dark:bg-dark-border lg:block " />

      {/* DESKTOP PROGRESS LINE */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className=" absolute left-0 right-0 top-1/2 hidden h-px origin-left -translate-y-1/2 bg-[#557E13]/35 dark:bg-brand-lime/20 lg:block "
      >
        {/* SMALL SHINE */}
        <motion.span
          initial={{ left: "-12%", opacity: 0 }}
          whileInView={{ left: "105%", opacity: [0, 0.65, 0] }}
          viewport={{ once: true }}
          transition={{
            left: { duration: 1.3, delay: 0.8, ease: "easeInOut" },
            opacity: { duration: 1.3, delay: 0.8, ease: "easeInOut" },
          }}
          className=" absolute top-1/2 h-[2px] w-[10%] -translate-y-1/2 rounded-full bg-[#8DBF3D] dark:bg-brand-lime shadow-[0_0_5px_rgba(141,191,61,0.35)] dark:shadow-[0_0_5px_rgba(183,243,74,0.35)] "
        />
      </motion.div>

      {/* NODE */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, filter: "blur(5px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 22,
          delay: 0.25,
        }}
        className=" relative z-10 flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#CFD8CB] bg-[#F8FAF6] shadow-[0_8px_30px_rgba(24,33,22,0.09)] dark:border-dark-border dark:bg-[#151815] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] "
      >
        {/* NODE GLOW */}
        <motion.span
          animate={{ opacity: [0.2, 0.55, 0.2], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className=" absolute inset-1 rounded-full bg-brand-lime/15 blur-md "
        />

        {/* DESKTOP ARROW */}
        <FiArrowRight className=" relative z-10 hidden text-[17px] text-[#557E13] dark:text-brand-lime lg:block " />

        {/* MOBILE TEXT */}
        <span className=" relative z-10 font-mono text-[9px] font-bold text-[#557E13] dark:text-brand-lime lg:hidden ">
          FUSE
        </span>
      </motion.div>

      {/* LABEL */}
      <span className=" absolute left-1/2 top-[calc(50%+38px)] hidden -translate-x-1/2 whitespace-nowrap font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-foreground-subtle dark:text-dark-foreground-subtle lg:block ">
        ClassFuse
      </span>
    </div>
  );
}

export default FuseConnector;
