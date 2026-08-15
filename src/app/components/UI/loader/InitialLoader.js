"use client";

import { useEffect, useState } from "react";
import {
    AnimatePresence,
    motion,
} from "motion/react";

import Logo from "../Logo";

const classes = [
    { text: "flex", x: -70, y: -35 },
    { text: "px-4", x: 65, y: -25 },
    { text: "items-center", x: -55, y: 5 },
    { text: "gap-2", x: 70, y: 15 },
    { text: "rounded-lg", x: -40, y: 42 },
];

const ease = [0.76, 0, 0.24, 1];

export default function InitialLoader({
    onComplete,
}) {
    // TRUE from the first render.
    // Prevents Hero flashing before loader appears.
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShow(false);
        }, 2200);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence
            onExitComplete={onComplete}
        >
            {show && (
                <motion.div
                    initial={{
                        opacity: 1,
                    }}
                    exit={{
                        opacity: 0,
                    }}
                    transition={{
                        duration: 0.4,
                        ease: "easeOut",
                    }}
                    className="
            fixed inset-0 z-[10000]
            flex items-center justify-center
            overflow-hidden

            bg-[#FAFBF8]
            dark:bg-[#090B09]
          "
                >
                    <div
                        className="
              relative flex h-48
              w-full max-w-md
              items-center justify-center
            "
                    >
                        {/* MESSY CLASSES */}

                        {classes.map((item, index) => (
                            <motion.span
                                key={item.text}
                                initial={{
                                    opacity: 0,
                                    x: item.x,
                                    y: item.y,
                                    scale: 0.9,
                                }}
                                animate={{
                                    opacity: [0, 1, 1, 0],

                                    x: [
                                        item.x,
                                        item.x,
                                        0,
                                        0,
                                    ],

                                    y: [
                                        item.y,
                                        item.y,
                                        0,
                                        0,
                                    ],

                                    scale: [
                                        0.9,
                                        1,
                                        1,
                                        0.9,
                                    ],
                                }}
                                transition={{
                                    duration: 1.25,
                                    delay: index * 0.04,

                                    times: [
                                        0,
                                        0.25,
                                        0.72,
                                        1,
                                    ],

                                    ease,
                                }}
                                className="
                  absolute

                  rounded-md border
                  border-[#DDE3D9]
                  bg-white

                  px-2.5 py-1

                  font-mono
                  text-[11px]
                  text-[#465044]

                  shadow-sm

                  dark:border-[#242A22]
                  dark:bg-[#111410]
                  dark:text-[#B8C0B4]
                "
                            >
                                {item.text}
                            </motion.span>
                        ))}

                        {/* FUSED LINE */}

                        <motion.div
                            initial={{
                                scaleX: 0,
                                opacity: 0,
                            }}
                            animate={{
                                scaleX: [0, 0, 1, 1, 0],
                                opacity: [0, 0, 1, 1, 0],
                            }}
                            transition={{
                                duration: 1.7,

                                times: [
                                    0,
                                    0.52,
                                    0.67,
                                    0.87,
                                    1,
                                ],

                                ease,
                            }}
                            className="
                absolute

                h-[3px] w-32

                origin-center
                rounded-full

                bg-[#8CC63F]
              "
                        />

                        {/* CLASSFUSE BRAND */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                scale: 0.92,
                                y: 5,
                            }}
                            animate={{
                                opacity: [0, 0, 1],

                                scale: [
                                    0.92,
                                    0.92,
                                    1,
                                ],

                                y: [
                                    5,
                                    5,
                                    0,
                                ],
                            }}
                            transition={{
                                duration: 1.9,

                                times: [
                                    0,
                                    0.72,
                                    1,
                                ],

                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1,
                                ],
                            }}
                            className="
                absolute
                flex items-center gap-3
              "
                        >
                            <Logo className="h-7 w-14" />

                            <span
                                className="
                  font-brandLogo
                  text-2xl font-semibold
                  tracking-tight

                  text-[#171A16]
                  dark:text-[#F4F7F1]
                "
                            >
                                ClassFuse
                            </span>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}