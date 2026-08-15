import { motion } from "motion/react";
import { FiArrowRight, FiCheck, FiCopy, FiZap, FiSliders, FiLayers, } from "react-icons/fi";
import CardGrid from "./CardGrid";

function NoSetupFeature() {
    return (
        <motion.article initial={{ opacity: 0, y: 12, }} whileInView={{ opacity: 1, y: 0, }} viewport={{ once: true, amount: 0.4, }} whileHover={{ y: -2, }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], }} className=" relative min-h-[150px] overflow-hidden rounded-[18px] border border-[#DCE2D8] bg-[#F0F3ED] p-6 dark:border-dark-border dark:bg-dark-editor " >
            <CardGrid />

            <div className=" relative z-10 flex h-full flex-col justify-between " >
                <div>
                    <span className=" font-mono text-[8px] font-semibold text-[#668000] dark:text-brand-lime " >
                        03
                    </span>

                    <h3 className=" mt-4 text-[17px] font-semibold tracking-[-0.025em] text-foreground dark:text-dark-foreground " >
                        Clean. Copy. Continue.
                    </h3>

                    <p className=" mt-2 max-w-[330px] text-[12px] leading-5 text-foreground-muted dark:text-dark-foreground-muted " >
                        No configuration between your messy className and the code you're building.
                    </p>
                </div>

                <div className=" mt-5 flex flex-wrap items-center gap-2 font-mono text-[8px] font-medium " >
                    {[
                        "paste",
                        "clean",
                        "copy",
                    ].map((step, index) => (
                        <div key={step} className=" flex items-center gap-2 " >
                            <span className=" rounded-md border border-[#D3DBCF] bg-white/45 px-2 py-1 text-[#596555] dark:border-dark-border dark:bg-white/[0.025] dark:text-dark-foreground-muted " >
                                {step}
                            </span>

                            {index < 2 && (
                                <FiArrowRight className=" text-[#668000] dark:text-brand-lime " />
                            )}
                        </div>
                    ))}
                </div>

                <div className=" mt-4 flex items-center gap-1.5 font-mono text-[8px] text-[#347629] dark:text-brand-green " >
                    <FiCheck />

                    No signup. No setup.
                </div>
            </div>
        </motion.article>
    );
}

export default NoSetupFeature