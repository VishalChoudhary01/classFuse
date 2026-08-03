import { AnimatePresence, motion } from "motion/react";
import { FiCheck } from "react-icons/fi";

export default function CopyToast({
    copied,
    classCount,
}) {
    return (
        <AnimatePresence>
            {copied && (
                <motion.div
                    initial={{
                        opacity: 0,
                    }}
                    animate={{
                        opacity: 1,
                    }}
                    exit={{
                        opacity: 0,
                    }}
                    transition={{
                        duration: 0.16,
                    }}
                    className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center px-4  "
                >
                    <motion.div
                        role="status"
                        aria-live="polite"
                        initial={{
                            opacity: 0,
                            scale: 0.94,
                            y: 10,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.96,
                            y: -4,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                            mass: 0.8,
                        }}
                        className="flex items-center gap-3 rounded-xl border border-success-border dark:border-dark-success-border bg-surface-elevated/90 dark:bg-dark-surface-elevated/90 px-5 py-4 backdrop-blur-xl shadow-lg dark:shadow-none "
                    >
                        {/* ICON */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.7,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 25,
                                delay: 0.03,
                            }}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success-soft dark:bg-dark-success-soft text-success dark:text-dark-success "
                        >
                            <FiCheck
                                aria-hidden="true"
                                className="text-[18px]"
                            />
                        </motion.div>

                        {/* TEXT */}

                        <div>
                            <div
                                className=" text-[15px] font-semibold leading-5 tracking-[-0.015em] text-success dark:text-dark-success  "
                            >
                                Copied!
                            </div>

                            <div
                                className="mt-0.5 text-[11px] leading-4 text-foreground-muted dark:text-dark-foreground-muted "
                            >
                                {classCount}{" "}
                                {classCount === 1
                                    ? "class"
                                    : "classes"}{" "}
                                copied to clipboard
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}