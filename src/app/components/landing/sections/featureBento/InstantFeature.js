import { motion } from "motion/react";

import { GoZap } from "react-icons/go";

function InstantFeature() {
    return (
        <div className=" relative z-10 flex h-full flex-col justify-between p-6 " >
            {/* HEADER */}

            <div className=" flex items-start justify-between gap-4 " >
                <div>
                    <div className=" font-mono text-[9px] font-semibold uppercase tracking-[0.13em] text-[#668000] dark:text-brand-lime " >
                        Instant cleanup
                    </div>

                    <h3 className=" mt-2 text-[22px] font-semibold tracking-[-0.035em] text-foreground dark:text-dark-foreground " >
                        Paste multiline. Get one line.
                    </h3>
                </div>

                <GoZap className=" shrink-0 text-[17px] text-[#667D00] dark:text-brand-lime " />
            </div>

            {/* LIVE CONVERSION PREVIEW */}

            <div className=" relative mt-8 overflow-hidden rounded-lg border border-[#D7DED3] bg-[#E8ECE5]/75 px-4 py-3 dark:border-white/[0.05] dark:bg-black/15 " >
                {/* =============================================
                    SMOOTH INFINITE SCANNER

                    Important:
                    - Two glows instead of one
                    - Both travel together
                    - Linear movement
                    - No repeatDelay
                    - Second glow fills the reset gap
                ============================================= */}

                <div aria-hidden="true" className=" pointer-events-none absolute inset-0 overflow-hidden " >
                    <motion.div animate={{ x: ["0%", "-50%"], }} transition={{ duration: 5, repeat: Infinity, ease: "linear", }} className=" absolute inset-y-0 left-0 flex w-[200%] " >
                        {/* FIRST LOOP */}

                        <div className=" relative h-full w-1/2 shrink-0 " >
                            <div className=" absolute inset-y-0 left-[-15%] w-[30%] bg-gradient-to-r from-transparent via-brand-lime/[0.08] to-transparent blur-[2px] " />
                        </div>

                        {/* SECOND IDENTICAL LOOP */}

                        <div className=" relative h-full w-1/2 shrink-0 " >
                            <div className=" absolute inset-y-0 left-[-15%] w-[30%] bg-gradient-to-r from-transparent via-brand-lime/[0.08] to-transparent blur-[2px] " />
                        </div>
                    </motion.div>
                </div>

                {/* =============================================
                    SUBTLE STATIC CENTER GLOW

                    Keeps the field from feeling completely
                    empty between moving highlights.
                ============================================= */}

                <div aria-hidden="true" className=" pointer-events-none absolute inset-y-0 left-[14%] w-[20%] bg-brand-lime/[0.015] blur-xl dark:bg-brand-lime/[0.012] " />
                    {/* CLASS STRING */}
                <div className=" classfuse-scrollbar relative z-10 overflow-x-auto overflow-y-hidden pb-1 font-mono text-[10px] leading-5 text-[#4D5949] dark:text-dark-foreground-muted " >
                    <span className="whitespace-nowrap">
                        flex items-center justify-between gap-4
                    </span>
                </div>
            </div>
        </div>
    );
}

export default InstantFeature