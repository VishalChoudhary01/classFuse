
"use client";
import { motion } from "motion/react";
import { colors,cleanResult,codeLines,sortedResult } from "@/app/constants/hero_constants";
import { lineVariants } from "@/app/constants/motion/motion_constants";
import {  FiArrowRight, FiCheck, } from "react-icons/fi";


function FuseField_Workplace() { 


    const offsets = ["ml-[3%]", "ml-[30%]", "ml-[13%]", "ml-[38%]", "ml-[21%]", "ml-[44%]", "ml-[9%]", "ml-[31%]", "ml-[34%]", "ml-[18%]",];

    return (
        <div
            className="relative h-[410px] w-full  overflow-hidden rounded-[22px] border border-[#DCE2D8] bg-[#F0F3ED] shadow-[0_20px_70px_rgba(24,33,22,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-[460px] lg:h-[560px] dark:border-dark-border dark:bg-[#111311] dark:shadow-[0_24px_80px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.03)]"
        >

            {/* TOP BAR */}

            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-11 border-b border-[#DDE3D9]/80 bg-white/35 dark:border-white/[0.05] dark:bg-white/[0.015]  "
            />

            {/* WINDOW DOTS */}

            <div
                aria-hidden="true"
                className="absolute top-[18px] left-5 z-20 flex items-center gap-1.5  " >
                <span
                    className="h-1.5 w-1.5 rounded-full bg-[#B9C1B5] dark:bg-white/20"
                />

                <span className="h-1.5 w-1.5 rounded-full bg-[#B9C1B5] dark:bg-white/20 " />

                <span className="h-1.5 w-1.5 rounded-full bg-brand-lime opacity-80" />
            </div>

            {/* FILE LABEL */}

            <div
                className="absolute right-5 top-[14px] z-20 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-[#8A9486] dark:text-white/30  "
            >
                className
            </div>


            {/* INTERNAL GRID */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:44px_44px] text-[#53604E] dark:text-white dark:opacity-[0.025] " />



            {/*  AMBIENT LIGHT */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[58%] top-[47%] h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-lime/[0.08] blur-[100px] sm:h-[430px] sm:w-[430px] dark:bg-brand-lime/[0.045] " />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[18%] top-[30%] h-[180px] w-[180px] rounded-full bg-brand-yellow/[0.055] blur-[90px] dark:bg-brand-yellow/[0.025] " />


            {/* GUIDE LINE */}

            <motion.div
                aria-hidden="true"
                initial={{
                    opacity: 0,
                    scaleX: 0,
                }}
                animate={{
                    opacity: 1,
                    scaleX: 1,
                }}
                transition={{
                    duration: 1,
                    delay: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute top-[51%] right-[5%] left-[8%] h-px origin-left bg-gradient-to-r from-transparent via-[#AEB8AA] to-transparent opacity-55 dark:via-white/20 dark:opacity-50 " />


            {/*  SCATTERED CODE */}
            <div
                className="absolute inset-x-0 top-11 bottom-[110px] flex flex-col justify-center gap-2.5 pl-[7%] sm:gap-3 sm:pl-[8%] lg:gap-4 " >
                {codeLines.map((line, index) => (
                    <motion.div
                        key={`${line}-${index}`}
                        custom={index}
                        variants={lineVariants}
                        initial="hidden"
                        animate="visible"
                        className={`  ${offsets[index]}  ${colors[index]} relative w-fit font-mono text-[12px] font-semibold tracking-[-0.02em] sm:text-[13px] lg:text-[14px] `} >
                        <span
                            aria-hidden="true"
                            className="absolute top-1/2 -left-3 h-1 w-1 -translate-y-1/2 rounded-full bg-current opacity-45 " />

                        {line}
                    </motion.div>
                ))}
            </div>

            {/* RESULT SURFACE */}
            <motion.div
                initial={{
                    opacity: 0,
                    y: 8,
                    filter: "blur(5px)",
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                }}
                transition={{
                    duration: 0.65,
                    delay: 1.05,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-x-0 bottom-0 border-t border-[#D8DFD4] bg-[#E8ECE5]/95 px-[7%] py-3 backdrop-blur-md sm:px-[8%] dark:border-white/[0.06] dark:bg-[#0C0E0C]/95 "
            >
                {/* RESULT HEADER */}

                <div className="mb-2 flex items-center justify-between gap-4 "  >
                    <div
                        className="flex items-center gap-2 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#657061] uppercase dark:text-white/35 "  >
                        <span
                            className="h-1 w-1 rounded-full bg-[#39852C] dark:bg-brand-green " />

                        Clean result
                    </div>

                    <div className="flex items-center gap-2">
                        <motion.div
                            initial={{ opacity: 0, x: 5 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2, duration: 0.45 }}
                            className="flex items-center gap-1.5 rounded-full border border-[#39852C]/20 bg-[#39852C]/[0.07] px-2 py-1 font-mono text-[8px] font-semibold tracking-[0.1em] text-[#317A27] uppercase dark:border-brand-green/20 dark:bg-brand-green/[0.06] dark:text-brand-green "   >
                            <FiCheck aria-hidden="true" className="text-[9px]" />
                            Duplicates removed
                        </motion.div>

                        {/* NEW USP */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                x: 5,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                            }}
                            transition={{
                                delay: 1.3,
                                duration: 0.45,
                            }}
                            className="flex items-center gap-1.5 rounded-full border border-[#91C826]/25 bg-[#91C826]/10 px-2 py-1 font-mono text-[8px] font-semibold tracking-[0.1em] text-[#557E13] uppercase dark:border-brand-lime/20 dark:bg-brand-lime/[0.07] dark:text-brand-lime  " >
                            <span className="h-1 w-1 rounded-full bg-current " />

                            Tailwind order available
                        </motion.div>
                    </div>
                </div>

                {/* CLEAN OUTPUT */}

                <div
                    className="relative overflow-hidden font-mono text-[10px] leading-6 font-medium whitespace-nowrap text-[#4D574A] sm:text-[11px] lg:text-[12px] dark:text-dark-foreground-muted "
                >
                    {cleanResult}

                    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#E8ECE5] via-[#E8ECE5]/90 to-transparent dark:from-[#0C0E0C] dark:via-[#0C0E0C]/90  " />
                </div>

                {/* SORTED PREVIEW */}

                <motion.div
                    initial={{
                        opacity: 0,
                        height: 0,
                        y: 4,
                    }}
                    animate={{
                        opacity: 1,
                        height: "auto",
                        y: 0,
                    }}
                    transition={{
                        duration: 0.55,
                        delay: 1.55,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="   overflow-hidden " >
                    <div className="mt-2 flex items-center gap-2 border-t border-[#CFD7CB]/80 pt-2 dark:border-white/[0.05]  " >
                        <span className="shrink-0 font-mono text-[8px] font-semibold tracking-[0.12em] text-[#557E13] uppercase dark:text-brand-lime " >
                            Tailwind order
                        </span>

                        <FiArrowRight
                            aria-hidden="true"
                            className="shrink-0 text-[10px] text-[#557E13] dark:text-brand-lime " />

                        <div
                            className="relative min-w-0 overflow-hidden font-mono text-[9px] font-medium whitespace-nowrap text-[#394336] sm:text-[10px] dark:text-dark-foreground "  >
                            {sortedResult}

                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#E8ECE5] to-transparent dark:from-[#0C0E0C] " />
                        </div>
                    </div>
                </motion.div>

                {/* BRAND LINE */}

                <motion.div
                    initial={{
                        scaleX: 0,
                    }}
                    animate={{
                        scaleX: 1,
                    }}
                    transition={{
                        duration: 0.8,
                        delay: 1.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="bg-brand-gradient mt-2 h-px w-full origin-left opacity-70 " />
            </motion.div>

            {/* INNER BORDER */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-px rounded-[21px] ring-1 ring-white/60 dark:ring-white/[0.025]  " />
        </div>
    );
}

export default FuseField_Workplace