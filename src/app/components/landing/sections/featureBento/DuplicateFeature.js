import { motion } from "motion/react";
import CardGrid from "./CardGrid";
import { SlLayers } from "react-icons/sl";
import { HiOutlineArrowRight } from "react-icons/hi2";
import { TbFilter2Check } from "react-icons/tb";

function DuplicateFeature() {
    const before = ["px-5", "flex", "items-center", "px-5", "justify-between", "flex", "gap-4",];

    const after = ["px-5", "flex", "items-center", "justify-between", "gap-4",];
    return (
        <motion.article initial={{ opacity: 0, y: 12, }} whileInView={{ opacity: 1, y: 0, }} viewport={{ once: true, amount: 0.4, }} whileHover={{ y: -2, }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], }} className=" relative min-h-[150px] overflow-hidden rounded-[18px] border border-[#DCE2D8] bg-[#F0F3ED] p-6 dark:border-dark-border dark:bg-dark-editor " >
            <CardGrid />

            <div className=" relative z-10 flex h-full flex-col " >
                <div className=" flex items-start justify-between gap-4 " >
                    <div>
                        <span className=" font-mono text-[8px] font-semibold text-[#668000] dark:text-brand-lime " >
                            01
                        </span>

                        <h3 className=" mt-4 text-[17px] font-semibold tracking-[-0.025em] text-foreground dark:text-dark-foreground " >
                            Component-safe
                        </h3>
                    </div>

                    <SlLayers className=" mt-1 text-[15px] text-[#667D00] dark:text-brand-lime " />
                </div>

                {/* MINI BEFORE / AFTER */}

                <div className=" mt-5 flex flex-wrap items-center gap-2 font-mono text-[8px] " >
                    <div className=" flex flex-wrap gap-1 " >
                        {before.map(
                            (item, index) => {
                                const duplicate =
                                    before.indexOf(
                                        item
                                    ) !== index;

                                return (
                                    <span key={`${item}-${index}`} className={` rounded border px-1.5 py-1 ${duplicate ? ` border-[#DDCDA3] text-[#96700B] line-through dark:border-brand-gold/15 dark:text-brand-gold/70 ` : ` border-[#D4DCD0] text-foreground-muted dark:border-dark-border dark:text-dark-foreground-muted `} `} >
                                        {item}
                                    </span>
                                );
                            }
                        )}
                    </div>

                    <HiOutlineArrowRight className=" shrink-0 text-[#668000] dark:text-brand-lime " />

                    <div className=" flex flex-wrap gap-1 " >
                        {after.map((item) => (
                            <span key={item} className=" rounded border border-[#C9D9C3] bg-[#E3ECE0] px-1.5 py-1 text-[#347629] dark:border-brand-green/15 dark:bg-brand-green/[0.06] dark:text-brand-green " >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                <div className=" mt-4 flex items-center gap-1.5 font-mono text-[8px] text-[#347629] dark:text-brand-green " >
                    <TbFilter2Check />

                    ClassFuse changes the className, not your Motion props, component structure, or surrounding code.
                </div>
            </div>
        </motion.article>
    );
}

export default DuplicateFeature