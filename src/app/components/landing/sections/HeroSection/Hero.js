"use client";

import {
    motion,
    useScroll,
    useTransform,
    useMotionValue,
    useSpring,
} from "motion/react";

import {
    FiArrowDown,
    FiArrowRight,
} from "react-icons/fi";

import {
    useContext,
    useRef,
} from "react";

import HeroBackground from "@/app/components/presentation/HeroBackground";
import CTALinkButton from "@/app/components/UI/CTALinkButton";
import FeatureMicrocopy from "@/app/components/landing/sections/HeroSection/FeatureMicrocopy";
import FuseField_Workplace from "@/app/components/landing/sections/HeroSection/FuseField_Workplace";
import { TransitionContext } from "@/app/Provider/TransitionProvider";


const ease = [
    0.22,
    1,
    0.36,
    1,
];


/* =========================================================
   HERO ANIMATION VARIANTS
========================================================= */

const eyebrowVariants = {
    hidden: {
        opacity: 0,
        y: 8,
        filter: "blur(5px)",
    },

    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",

        transition: {
            duration: 0.5,
            ease,
        },
    },
};


const headingVariants = {
    hidden: {
        opacity: 0,
        y: 20,
        filter: "blur(7px)",
    },

    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",

        transition: {
            duration: 0.7,
            delay: 0.08,
            ease,
        },
    },
};


const underlineVariants = {
    hidden: {
        scaleX: 0,
    },

    visible: {
        scaleX: 1,

        transition: {
            duration: 0.8,
            delay: 0.5,
            ease,
        },
    },
};


const descriptionVariants = {
    hidden: {
        opacity: 0,
        y: 12,
        filter: "blur(4px)",
    },

    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",

        transition: {
            duration: 0.55,
            delay: 0.2,
            ease,
        },
    },
};


const featureVariants = {
    hidden: {},

    visible: {
        transition: {
            delayChildren: 0.3,
            staggerChildren: 0.8,
        },
    },
};


const actionsVariants = {
    hidden: {
        opacity: 0,
        y: 12,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            duration: 0.5,
            delay: 0.34,
            ease,
        },
    },
};


const microcopyVariants = {
    hidden: {
        opacity: 0,
    },

    visible: {
        opacity: 1,

        transition: {
            duration: 0.5,
            delay: 0.46,
        },
    },
};


/* =========================================================
   HERO
========================================================= */

export default function Hero() {
    const {
        introComplete,
    } = useContext(
        TransitionContext
    );

    const heroRef =
        useRef(null);

    const visualRef =
        useRef(null);


    /* =======================================================
       SCROLL
    ======================================================= */

    const {
        scrollYProgress,
    } = useScroll({
        target: heroRef,

        offset: [
            "start start",
            "end start",
        ],
    });


    const copyY =
        useTransform(
            scrollYProgress,
            [0, 0.55],
            [0, -35]
        );


    const copyOpacity =
        useTransform(
            scrollYProgress,
            [0, 0.5],
            [1, 0.25]
        );


    const visualY =
        useTransform(
            scrollYProgress,
            [0, 1],
            [0, -55]
        );


    const scrollIndicatorOpacity =
        useTransform(
            scrollYProgress,
            [0, 0.18],
            [1, 0]
        );


    /* =======================================================
       SUBTLE 3D WORKPLACE TILT

       Only the right-side editor reacts.
       No layout movement.
       No full card flip.
    ======================================================= */

    const pointerX =
        useMotionValue(0);

    const pointerY =
        useMotionValue(0);


    const rotateY =
        useSpring(
            useTransform(
                pointerX,
                [-1, 1],
                [-3.5, 3.5]
            ),
            {
                stiffness: 180,
                damping: 24,
                mass: 0.35,
            }
        );


    const rotateX =
        useSpring(
            useTransform(
                pointerY,
                [-1, 1],
                [3.5, -3.5]
            ),
            {
                stiffness: 180,
                damping: 24,
                mass: 0.35,
            }
        );


    const scale =
        useSpring(
            useTransform(
                pointerX,
                [-1, 0, 1],
                [1.004, 1, 1.004]
            ),
            {
                stiffness: 180,
                damping: 24,
                mass: 0.35,
            }
        );


    const handleVisualPointerMove =
        (event) => {
            const element =
                visualRef.current;

            if (!element) {
                return;
            }

            const rect =
                element.getBoundingClientRect();

            const relativeX =
                (
                    event.clientX -
                    rect.left
                ) /
                rect.width;

            const relativeY =
                (
                    event.clientY -
                    rect.top
                ) /
                rect.height;

            pointerX.set(
                Math.max(
                    -1,
                    Math.min(
                        1,
                        relativeX * 2 - 1
                    )
                )
            );

            pointerY.set(
                Math.max(
                    -1,
                    Math.min(
                        1,
                        relativeY * 2 - 1
                    )
                )
            );
        };


    const handleVisualPointerLeave =
        () => {
            pointerX.set(0);
            pointerY.set(0);
        };


    return (
        <section
            ref={heroRef}
            className="
                relative
                min-h-[calc(100svh-64px)]

                select-none
                overflow-hidden

                bg-background
                dark:bg-dark-background
            "
        >
            <HeroBackground />


            {/* =====================================================
                CONTENT
            ===================================================== */}

            <div
                className="
                    relative
                    z-10

                    mx-auto

                    grid

                    min-h-[calc(100svh-64px)]

                    w-full
                    max-w-[1600px]

                    grid-cols-1
                    items-center

                    gap-12

                    px-5
                    py-16

                    sm:px-8
                    sm:py-20

                    lg:grid-cols-[0.9fr_1.1fr]
                    lg:gap-10
                    lg:px-10
                    lg:py-16

                    xl:gap-16
                    xl:px-14

                    2xl:px-16
                "
            >

                {/* =================================================
                    LEFT COPY
                ================================================= */}

                <motion.div
                    style={{
                        y: copyY,
                        opacity: copyOpacity,
                    }}
                    initial="hidden"
                    animate={
                        introComplete
                            ? "visible"
                            : "hidden"
                    }
                    className="
                        relative
                        z-20

                        mx-auto
                        w-full
                        max-w-162.5

                        lg:mx-0
                    "
                >
                    {/* EYEBROW */}

                    <motion.div
                        variants={
                            eyebrowVariants
                        }
                        className="
                            mb-5

                            flex
                            items-center
                            gap-2.5

                            font-mono
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.16em]

                            text-foreground-muted
                            dark:text-dark-foreground-muted

                            sm:text-[11px]
                        "
                    >
                        <span
                            aria-hidden="true"
                            className="
                                relative
                                flex
                                h-2
                                w-2
                                items-center
                                justify-center
                            "
                        >
                            <span
                                className="
                                    absolute
                                    h-full
                                    w-full

                                    rounded-full

                                    bg-brand-lime/30

                                    blur-[2px]
                                "
                            />

                            <span
                                className="
                                    relative
                                    h-1.5
                                    w-1.5

                                    rounded-full

                                    bg-brand-lime

                                    animate-pulse
                                "
                            />
                        </span>

                        Tailwind workflow utility
                    </motion.div>


                    {/* HEADING */}

                    <motion.h1
                        variants={
                            headingVariants
                        }
                        className="
                            max-w-162.5

                            font-sans
                            text-[42px]
                            font-semibold
                            leading-[0.98]
                            tracking-[-0.055em]

                            text-foreground
                            dark:text-dark-foreground

                            sm:text-[52px]
                            md:text-[60px]
                            lg:text-[58px]
                            xl:text-[68px]
                            2xl:text-[72px]
                        "
                    >
                        Turn scattered classes{" "}

                        <span
                            className="
                                relative
                                inline-block
                            "
                        >
                            into clean Tailwind.

                            <motion.span
                                aria-hidden="true"
                                variants={
                                    underlineVariants
                                }
                                className="
                                    absolute

                                    -bottom-2
                                    left-0

                                    h-[3px]
                                    w-full

                                    origin-left

                                    rounded-full

                                    bg-brand-gradient

                                    opacity-80

                                    sm:-bottom-2.5
                                "
                            />
                        </span>
                    </motion.h1>


                    {/* DESCRIPTION */}

                    <motion.p
                        variants={
                            descriptionVariants
                        }
                        className="
                            mt-8

                            max-w-[560px]

                            text-[15px]
                            leading-7

                            text-foreground-muted
                            dark:text-dark-foreground-muted

                            sm:text-[16px]
                        "
                    >
                        Paste multiline Tailwind classes.
                        ClassFuse cleans whitespace, removes
                        duplicates, and optionally sorts
                        utilities into Tailwind&apos;s
                        recommended order.
                    </motion.p>


                    {/* FEATURES */}

                    <motion.div
                        variants={
                            featureVariants
                        }
                        className="
                            mt-5

                            flex
                            flex-wrap
                            items-center

                            gap-x-4
                            gap-y-2
                        "
                    >
                        <FeatureMicrocopy>
                            Whitespace cleaned
                        </FeatureMicrocopy>

                        <FeatureMicrocopy>
                            Duplicates removed
                        </FeatureMicrocopy>

                        <FeatureMicrocopy>
                            Optional Tailwind order
                        </FeatureMicrocopy>

                        <FeatureMicrocopy>
                            Syntax preserved
                        </FeatureMicrocopy>
                    </motion.div>


                    {/* ACTIONS */}

                    <motion.div
                        variants={
                            actionsVariants
                        }
                        className="
                            mt-8

                            flex
                            items-start
                            gap-3

                            sm:items-center
                        "
                    >
                        <CTALinkButton
                            href="/tool"
                            variant="primary"
                            icon={
                                FiArrowRight
                            }
                        >
                            Open ClassFuse
                        </CTALinkButton>

                        <CTALinkButton
                            href="#how-it-works"
                            variant="outline"
                            icon={
                                FiArrowDown
                            }
                            iconHover="down"
                        >
                            See how it works
                        </CTALinkButton>
                    </motion.div>


                    {/* MICROCOPY */}

                    <motion.p
                        variants={
                            microcopyVariants
                        }
                        className="
                            mt-5

                            font-mono
                            text-[10px]
                            tracking-[-0.01em]

                            text-foreground-subtle
                            dark:text-dark-foreground-subtle

                            sm:text-[12px]
                        "
                    >
                        No signup. No setup. Clean,
                        dedupe, order, copy.
                    </motion.p>
                </motion.div>


                {/* =================================================
                    RIGHT VISUAL
                ================================================= */}

                <motion.div
                    style={{
                        y: visualY,
                    }}
                    className="
                        relative

                        mx-auto

                        flex

                        min-h-[420px]

                        w-full
                        max-w-[720px]

                        items-center
                        justify-center

                        [perspective:1200px]

                        lg:min-h-[600px]
                        xl:min-h-[650px]
                    "
                >
                    <motion.div
                        ref={visualRef}
                        style={{
                            rotateX,
                            rotateY,
                            scale,
                        }}
                        onMouseMove={
                            handleVisualPointerMove
                        }
                        onMouseLeave={
                            handleVisualPointerLeave
                        }
                        className="
                            relative
                            w-full

                            will-change-transform
                        "
                    >
                        <FuseField_Workplace
                            startAnimation={
                                introComplete
                            }
                        />
                    </motion.div>
                </motion.div>
            </div>


            {/* =====================================================
                SCROLL INDICATOR
            ===================================================== */}

            <motion.div
                initial={{
                    opacity: 0,
                }}
                animate={{
                    opacity:
                        introComplete
                            ? 1
                            : 0,
                }}
                transition={{
                    duration: 0.5,
                    delay: introComplete
                        ? 0.8
                        : 0,
                }}
                style={{
                    opacity:
                        introComplete
                            ? scrollIndicatorOpacity
                            : 0,
                }}
                className="
                    pointer-events-none

                    absolute
                    bottom-5
                    left-1/2

                    z-20

                    hidden
                    -translate-x-1/2

                    flex-col
                    items-center
                    gap-2

                    lg:flex
                "
            >
                <span
                    className="
                        font-mono
                        text-[9px]
                        uppercase
                        tracking-[0.16em]

                        text-foreground-subtle
                        dark:text-dark-foreground-subtle
                    "
                >
                    Scroll to see the workflow
                </span>

                <motion.span
                    animate={
                        introComplete
                            ? {
                                y: [
                                    0,
                                    4,
                                    0,
                                ],
                            }
                            : {
                                y: 0,
                            }
                    }
                    transition={{
                        duration: 1.8,
                        repeat:
                            introComplete
                                ? Infinity
                                : 0,
                        ease: "easeInOut",
                    }}
                >
                    <FiArrowDown
                        className="
                            text-[13px]

                            text-foreground-subtle
                            dark:text-dark-foreground-subtle
                        "
                    />
                </motion.span>
            </motion.div>
        </section>
    );
}