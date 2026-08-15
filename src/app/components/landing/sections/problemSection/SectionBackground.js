import { motion } from "motion/react";


function SectionBackground({ glowX }) {
    return (
        <div aria-hidden="true" className=" pointer-events-none absolute inset-0 overflow-hidden " >
            {/* PAGE GRID */}

            <div className=" absolute inset-0 opacity-[0.016] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:64px_64px] text-foreground dark:text-dark-foreground dark:opacity-[0.03] " />

            {/* MOVING BRAND GLOW */}

            <motion.div style={{ left: glowX, }} className=" absolute top-[58%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-lime/[0.025] blur-[150px] dark:bg-brand-lime/[0.02] lg:h-[700px] lg:w-[700px] " />

            {/* WARM EDGE */}

            <div className=" absolute -left-[10%] top-[10%] h-[400px] w-[400px] rounded-full bg-brand-yellow/[0.018] blur-[130px] dark:bg-brand-yellow/[0.012] " />

            {/* BOTTOM FADE */}

            <div className=" absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent dark:from-dark-background " />
        </div>
    );
}

export default SectionBackground