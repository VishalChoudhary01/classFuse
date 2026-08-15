import { motion } from "motion/react";
import CardGrid from "./CardGrid";

function SmallFeature({ index, title,description,}) {
    return (
        <motion.article initial={{ opacity: 0, y: 12, }} whileInView={{ opacity: 1, y: 0, }} viewport={{ once: true, amount: 0.4, }} whileHover={{ y: -2, }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], }} className=" relative min-h-[150px] overflow-hidden rounded-[18px] border border-[#DCE2D8] bg-[#F0F3ED] p-6 dark:border-dark-border dark:bg-dark-editor " >
            <CardGrid />

            <div className="relative z-10">
                <span className=" font-mono text-[8px] font-semibold text-[#668000] dark:text-brand-lime " >
                    {index}
                </span>

                <h3 className=" mt-4 text-[17px] font-semibold tracking-[-0.025em] text-foreground dark:text-dark-foreground " >
                    {title}
                </h3>

                <p className=" mt-2 max-w-[330px] text-[12px] leading-5 text-foreground-muted dark:text-dark-foreground-muted " >
                    {description}
                </p>
            </div>
        </motion.article>
    );
}


export default SmallFeature