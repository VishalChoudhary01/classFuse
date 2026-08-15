"use client";

import { useState } from "react";

import { motion, AnimatePresence } from "motion/react";

import { FaCopy } from "react-icons/fa6";

function CopyFeature() {
    const [copied, setCopied] =
        useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(
                cleanClasses
            );
        } catch {
            // Clipboard may be unavailable
            // inside some preview environments.
        }

        setCopied(true);

        window.setTimeout(() => {
            setCopied(false);
        }, 1200);
    };

    return (
        <div className=" relative z-10 flex h-full flex-col justify-between p-6 " >
            <div>
                <div className=" font-mono text-[9px] font-semibold uppercase tracking-[0.13em] text-[#668000] dark:text-brand-lime " >
                    One click
                </div>

                <h3 className=" mt-2 text-[21px] font-semibold tracking-[-0.035em] text-foreground dark:text-dark-foreground " >
                    Copy and move on.
                </h3>
            </div>

            <motion.button type="button" onClick={handleCopy} whileHover={{ y: -2, }} whileTap={{ scale: 0.96, }} className=" mt-8 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#CDD8C9] bg-[#E7EDE4] text-[11px] font-semibold text-[#3D5137] transition-colors hover:bg-[#DEE8DA] dark:border-dark-border dark:bg-white/[0.035] dark:text-dark-foreground dark:hover:bg-white/[0.06] " >
                <AnimatePresence mode="wait">
                    {copied ? (
                        <motion.span key="copied" initial={{ opacity: 0, scale: 0.8, }} animate={{ opacity: 1, scale: 1, }} exit={{ opacity: 0, }} className=" flex items-center gap-2 text-[#347629] dark:text-brand-green " >
                            <FaCopy />
                            Copied
                        </motion.span>
                    ) : (
                            <motion.span key="copy" initial={{ opacity: 0, }} animate={{ opacity: 1, }} exit={{ opacity: 0, }} className=" flex items-center gap-2 " >
                            <FaCopy />
                            Copy
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}

export default CopyFeature