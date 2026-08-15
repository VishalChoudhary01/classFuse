"use client";

import { Activity, useState } from "react";
import { motion } from "motion/react";
import { BsSliders2Vertical } from "react-icons/bs";
import { FiCheck } from "react-icons/fi";

function OrderFeature() {
    const [ordered, setOrdered] = useState(false);

    return (
        <div className=" relative z-10 flex h-full flex-col justify-between p-6 " >
            <div>
                <div className=" font-mono text-[9px] font-semibold uppercase tracking-[0.13em] text-[#668000] dark:text-brand-lime " >
                    Optional ordering
                </div>

                <h3 className=" mt-2 text-[21px] font-semibold tracking-[-0.035em] text-foreground dark:text-dark-foreground " >
                    Your order stays intact until you choose Tailwind order
                </h3>
            </div>

            <div className="mt-8">
                <motion.button type="button" onClick={() => setOrdered((current) => !current)} whileTap={{ scale: 0.97 }} className={` flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2.5 font-mono text-[9px] font-semibold duration-200 transition-colors ${ordered ? ` border-[#BFD4B8] bg-[#DCE8D8] text-[#347629] dark:border-brand-green/20 dark:bg-brand-green/10 dark:text-brand-green ` : ` border-[#D3DBCF] bg-[#E8ECE5] text-[#596555] dark:border-dark-border dark:bg-black/15 dark:text-dark-foreground-muted `} `} >
                    <span className=" flex items-center gap-2 " >
                        <BsSliders2Vertical />

                        Tailwind order
                    </span>

                    <Activity mode={ordered ? "visible" : "hidden"}>
                        <FiCheck />
                    </Activity>
                </motion.button>

                <p className=" mt-3 font-mono text-[8px] leading-4 text-foreground-subtle dark:text-dark-foreground-subtle " >
                    {ordered
                        ? "Utilities reordered."
                        : "Cleaned order preserved by default."}
                </p>
            </div>
        </div>
    );
}

export default OrderFeature; 