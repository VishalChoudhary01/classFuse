"use client";

import { useRef } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

import {
    FiArrowRight,
    FiCheck,
    FiCopy,
    FiCpu,
} from "react-icons/fi";

/* =============================================================
   DATA
============================================================= */

const multilineClasses = [
    "dark:bg-zinc-950",
    "py-20",
    "relative",
    "px-6",
    "justify-center",
    "bg-background",
    "overflow-hidden",
    "items-center",
    "min-h-screen",
    "flex",
    "px-6",
    "justify-center",
    "flex",
];

const uniqueClasses = [...new Set(multilineClasses)];

const orderedClasses = [
    "relative",
    "flex",
    "min-h-screen",
    "items-center",
    "justify-center",
    "overflow-hidden",
    "bg-background",
    "px-6",
    "py-20",
    "dark:bg-zinc-950",
];

const oneLineClasses = orderedClasses.join(" ");
const duplicateCount = multilineClasses.length - uniqueClasses.length;

/* =============================================================
   MAIN SECTION
============================================================= */

export default function AICodingWorkflow() {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const progress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 26,
        mass: 0.45,
    });

    const visualY = useTransform(
        progress,
        [0, 1],
        [45, -35]
    );

    const glowX = useTransform(
        progress,
        [0, 1],
        ["25%", "70%"]
    );

    return (
        <section
            ref={sectionRef}
            className="
                relative
                overflow-hidden

                border-t
                border-border
                dark:border-dark-border

                bg-background
                dark:bg-dark-background

                py-24
                sm:py-28
                lg:py-36
            "
        >
            <SectionBackground glowX={glowX} />

            <div
                className="
                    relative z-10

                    mx-auto
                    w-full
                    max-w-[1600px]

                    px-5
                    sm:px-8
                    lg:px-10
                    xl:px-14
                    2xl:px-16
                "
            >
                {/* =================================================
                    SECTION INTRO
                ================================================= */}

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-8

                        lg:grid-cols-[0.75fr_1.25fr]
                        lg:items-end
                        lg:gap-16
                    "
                >
                    {/* EYEBROW */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 10,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.6,
                        }}
                        transition={{
                            duration: 0.5,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            flex
                            items-center
                            gap-3

                            font-mono
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[0.16em]

                            text-foreground-muted
                            dark:text-dark-foreground-muted
                        "
                    >
                        <span
                            className="
                                text-[#668000]
                                dark:text-brand-lime
                            "
                        >
                            02
                        </span>

                        <span
                            className="
                                h-px
                                w-7

                                bg-border-strong
                                dark:bg-dark-border-strong
                            "
                        />

                        The handoff
                    </motion.div>

                    {/* HEADING */}

                    <div>
                        <motion.h2
                            initial={{
                                opacity: 0,
                                y: 18,
                                filter: "blur(6px)",
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                filter: "blur(0px)",
                            }}
                            viewport={{
                                once: true,
                                amount: 0.5,
                            }}
                            transition={{
                                duration: 0.65,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="
                                max-w-[800px]

                                text-[38px]
                                font-semibold
                                leading-[1.02]
                                tracking-[-0.05em]

                                text-foreground
                                dark:text-dark-foreground

                                sm:text-[48px]
                                lg:text-[56px]
                                xl:text-[62px]
                            "
                        >
                            Your coding agent did the hard part.

                            <span
                                className="
                                    mt-1
                                    block

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted
                                "
                            >
                                ClassFuse cleans the handoff.
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{
                                opacity: 0,
                                y: 12,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.5,
                            }}
                            transition={{
                                duration: 0.55,
                                delay: 0.08,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="
                                mt-6
                                max-w-[650px]

                                text-[14px]
                                leading-7

                                text-foreground-muted
                                dark:text-dark-foreground-muted

                                sm:text-[15px]
                            "
                        >
                            AI coding tools often return long Tailwind
                            class lists spread across multiple lines — sometimes
                            with repeated utilities. ClassFuse collapses the
                            whitespace, removes duplicate classes, and can order
                            the result into a more consistent className.
                        </motion.p>
                    </div>
                </div>

                {/* =================================================
                    WORKFLOW
                ================================================= */}

                <motion.div
                    style={{
                        y: visualY,
                    }}
                    className="
                        relative
                        mt-16
                        lg:mt-24
                    "
                >
                    <WorkflowVisual />
                </motion.div>

                {/* =================================================
                    BOTTOM PROMISE
                ================================================= */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 12,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        amount: 0.7,
                    }}
                    transition={{
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                        mt-10

                        flex
                        flex-col
                        gap-3

                        border-t
                        border-border
                        dark:border-dark-border

                        pt-6

                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                    "
                >
                    <div
                        className="
                            flex
                            items-center
                            gap-2.5

                            text-[13px]
                            font-medium

                            text-foreground
                            dark:text-dark-foreground
                        "
                    >
                        <span
                            className="
                                flex
                                h-5
                                w-5
                                items-center
                                justify-center

                                rounded-full

                                bg-[#DDEAD7]
                                text-[#347629]

                                dark:bg-brand-green/10
                                dark:text-brand-green
                            "
                        >
                            <FiCheck className="text-[11px]" />
                        </span>

                        Same intent. Cleaner handoff.
                    </div>

                    <p
                        className="
                            font-mono
                            text-[10px]
                            tracking-[0.02em]

                            text-foreground-subtle
                            dark:text-dark-foreground-subtle
                        "
                    >
                        Clean whitespace · Remove duplicates · Order when you want
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

/* =============================================================
   WORKFLOW
============================================================= */

function WorkflowVisual() {
    return (
        <div
            className="
                relative

                grid
                grid-cols-1

                items-stretch
                gap-5

                lg:grid-cols-[1fr_110px_1fr]
                lg:gap-0
            "
        >
            <AgentOutput />

            <FuseConnector />

            <CleanOutput />
        </div>
    );
}

/* =============================================================
   AI AGENT OUTPUT
============================================================= */

function AgentOutput() {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: -20,
                filter: "blur(5px)",
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
            }}
            viewport={{
                once: true,
                amount: 0.35,
            }}
            transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="
                relative

                min-h-[460px]
                overflow-hidden

                rounded-[20px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                shadow-[0_20px_70px_rgba(24,33,22,0.065),inset_0_1px_0_rgba(255,255,255,0.9)]

                dark:border-dark-border
                dark:bg-dark-editor
                dark:shadow-none
            "
        >
            <WorkspaceGrid />

            {/* HEADER */}

            <div
                className="
                    relative z-10

                    flex h-12
                    items-center
                    justify-between

                    border-b
                    border-[#DCE2D8]

                    bg-[#F6F8F4]/90

                    px-4

                    backdrop-blur-sm

                    dark:border-dark-border
                    dark:bg-dark-surface-subtle
                "
            >
                <div className="flex items-center gap-2.5">
                    <span
                        className="
                            flex h-6 w-6
                            items-center
                            justify-center

                            rounded-md

                            border
                            border-[#D5DDD1]

                            bg-white/60

                            text-[#667361]

                            dark:border-dark-border
                            dark:bg-white/[0.03]
                            dark:text-dark-foreground-muted
                        "
                    >
                        <FiCpu className="text-[12px]" />
                    </span>

                    <div>
                        <div
                            className="
                                font-mono
                                text-[9px]
                                font-semibold
                                uppercase
                                tracking-[0.12em]

                                text-foreground
                                dark:text-dark-foreground
                            "
                        >
                            Coding agent
                        </div>

                        <div
                            className="
                                mt-0.5

                                font-mono
                                text-[8px]

                                text-foreground-subtle
                                dark:text-dark-foreground-subtle
                            "
                        >
                            Generated Tailwind
                        </div>
                    </div>
                </div>

                <span
                    className="
                        rounded-full

                        border
                        border-[#D6DED2]

                        bg-white/50

                        px-2
                        py-1

                        font-mono
                        text-[8px]
                        font-medium
                        uppercase
                        tracking-[0.08em]

                        text-[#788374]

                        dark:border-dark-border
                        dark:bg-white/[0.025]
                        dark:text-dark-foreground-subtle
                    "
                >
                    Output
                </span>
            </div>

            {/* CODE */}

            <div
                className="
                    relative z-10
                    p-6
                    pb-16
                    sm:p-7
                    sm:pb-16
                "
            >
                <div
                    className="
                        mb-5

                        font-mono
                        text-[10px]

                        text-[#7A8576]
                        dark:text-dark-foreground-subtle
                    "
                >
                    className=
                    <span
                        className="
                            text-[#9A6B00]
                            dark:text-brand-gold
                        "
                    >
                        &quot;
                    </span>
                </div>

                <div className="flex flex-col gap-3">
                    {multilineClasses.map(
                        (className, index) => (
                            <AgentCodeLine
                                key={`${className}-${index}`}
                                className={className}
                                index={index}
                            />
                        )
                    )}
                </div>

                <div
                    className="
                        mt-4

                        font-mono
                        text-[10px]

                        text-[#9A6B00]
                        dark:text-brand-gold
                    "
                >
                    &quot;
                </div>
            </div>

            {/* FOOTER */}

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0
                    z-10

                    flex
                    items-center
                    justify-between

                    border-t
                    border-[#DCE2D8]

                    bg-[#E8ECE5]/80

                    px-4
                    py-3

                    backdrop-blur-sm

                    dark:border-dark-border
                    dark:bg-black/10
                "
            >
                <span
                    className="
                        font-mono
                        text-[9px]

                        text-[#737E6F]
                        dark:text-dark-foreground-subtle
                    "
                >
                    multiline output
                </span>

                <span
                    className="
                        font-mono
                        text-[9px]

                        text-[#8C9589]
                        dark:text-dark-foreground-subtle
                    "
                >
                    {multilineClasses.length} utilities
                </span>
            </div>

            <WorkspaceHighlight />
        </motion.div>
    );
}

/* =============================================================
   AGENT CODE LINE
============================================================= */

function AgentCodeLine({
    className,
    index,
}) {
    const offsets = [
        "ml-0",
        "ml-5",
        "ml-9",
        "ml-4",
        "ml-12",
        "ml-7",
        "ml-2",
        "ml-10",
        "ml-6",
        "ml-14",
        "ml-4",
        "ml-12",
        "ml-7",
    ];

    const colors = [
        "text-[#9A6B00] dark:text-brand-yellow",
        "text-[#667D00] dark:text-brand-lime",
        "text-[#557E13] dark:text-brand-lime-green",
        "text-[#317A27] dark:text-brand-green",
        "text-[#667D00] dark:text-brand-lime",
        "text-[#2D7025] dark:text-brand-deep-green",
        "text-[#9A6B00] dark:text-brand-gold",
        "text-[#557E13] dark:text-brand-lime-green",
        "text-[#317A27] dark:text-brand-green",
        "text-[#2D7025] dark:text-brand-deep-green",
        "text-[#317A27] dark:text-brand-green",
        "text-[#667D00] dark:text-brand-lime",
        "text-[#2D7025] dark:text-brand-deep-green",
    ];

    return (
        <motion.div
            initial={{
                opacity: 0,
                x: -8,
                filter: "blur(4px)",
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
            }}
            viewport={{
                once: true,
            }}
            transition={{
                duration: 0.4,
                delay: 0.12 + index * 0.035,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={`
                ${offsets[index]}
                ${colors[index]}

                relative
                w-fit

                font-mono
                text-[11px]
                font-semibold
                tracking-[-0.015em]

                sm:text-[12px]
            `}
        >
            <span
                aria-hidden="true"
                className="
                    absolute
                    -left-3
                    top-1/2

                    h-1
                    w-1

                    -translate-y-1/2

                    rounded-full

                    bg-current
                    opacity-35
                "
            />

            {className}
        </motion.div>
    );
}

/* =============================================================
   FUSE CONNECTOR
============================================================= */

function FuseConnector() {
    return (
        <div
            className="
                relative

                flex
                min-h-[90px]
                items-center
                justify-center

                lg:min-h-0
            "
        >
            {/* MOBILE LINE */}

            <div
                className="
                    absolute
                    left-1/2
                    top-0

                    h-full
                    w-px

                    -translate-x-1/2

                    bg-border
                    dark:bg-dark-border

                    lg:hidden
                "
            />

            {/* DESKTOP LINE */}

            <div
                className="
                    absolute
                    left-0
                    right-0
                    top-1/2

                    hidden
                    h-px

                    -translate-y-1/2

                    bg-border
                    dark:bg-dark-border

                    lg:block
                "
            />

            {/* BRAND LINE */}

            <motion.div
                initial={{
                    scaleX: 0,
                }}
                whileInView={{
                    scaleX: 1,
                }}
                viewport={{
                    once: true,
                    amount: 0.8,
                }}
                transition={{
                    duration: 0.8,
                    delay: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="
                    absolute
                    left-0
                    right-0
                    top-1/2

                    hidden
                    h-px

                    origin-left

                    -translate-y-1/2

                    bg-brand-gradient

                    lg:block
                "
            />

            {/* NODE */}

            <motion.div
                initial={{
                    opacity: 0,
                    scale: 0.7,
                    filter: "blur(5px)",
                }}
                whileInView={{
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                }}
                viewport={{
                    once: true,
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 22,
                    delay: 0.25,
                }}
                className="
                    relative z-10

                    flex h-[54px]
                    w-[54px]
                    items-center
                    justify-center

                    rounded-full

                    border
                    border-[#CFD8CB]

                    bg-[#F8FAF6]

                    shadow-[0_8px_30px_rgba(24,33,22,0.09)]

                    dark:border-dark-border
                    dark:bg-[#151815]
                    dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]
                "
            >
                <motion.span
                    animate={{
                        opacity: [0.2, 0.55, 0.2],
                        scale: [0.9, 1.15, 0.9],
                    }}
                    transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="
                        absolute
                        inset-1

                        rounded-full

                        bg-brand-lime/15

                        blur-md
                    "
                />

                <FiArrowRight
                    className="
                        relative z-10

                        hidden

                        text-[17px]

                        text-[#557E13]
                        dark:text-brand-lime

                        lg:block
                    "
                />

                <span
                    className="
                        relative z-10

                        font-mono
                        text-[9px]
                        font-bold

                        text-[#557E13]
                        dark:text-brand-lime

                        lg:hidden
                    "
                >
                    FUSE
                </span>
            </motion.div>

            {/* LABEL */}

            <span
                className="
                    absolute
                    left-1/2
                    top-[calc(50%+38px)]

                    hidden

                    -translate-x-1/2

                    whitespace-nowrap

                    font-mono
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.12em]

                    text-foreground-subtle
                    dark:text-dark-foreground-subtle

                    lg:block
                "
            >
                ClassFuse
            </span>
        </div>
    );
}

/* =============================================================
   RESULT — CLEAN + DEDUPE + TAILWIND ORDER
============================================================= */

function CleanOutput() {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: 20,
                filter: "blur(5px)",
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
            }}
            viewport={{
                once: true,
                amount: 0.35,
            }}
            transition={{
                duration: 0.65,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="
                relative

                min-h-[460px]
                overflow-hidden

                rounded-[20px]

                border
                border-[#CADBC5]

                bg-[#EEF4EB]

                shadow-[0_20px_70px_rgba(66,115,48,0.07),inset_0_1px_0_rgba(255,255,255,0.9)]

                dark:border-brand-green/15
                dark:bg-[#101410]
                dark:shadow-none
            "
        >
            <WorkspaceGrid />

            {/* GREEN AMBIENCE */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    left-1/2
                    top-[48%]

                    h-[330px]
                    w-[330px]

                    -translate-x-1/2
                    -translate-y-1/2

                    rounded-full

                    bg-brand-green/[0.06]

                    blur-[100px]

                    dark:bg-brand-green/[0.035]
                "
            />

            {/* HEADER */}

            <div
                className="
                    relative z-10

                    flex h-12
                    items-center
                    justify-between

                    border-b
                    border-[#D3E0CF]

                    bg-[#F5F8F3]/90

                    px-4

                    backdrop-blur-sm

                    dark:border-brand-green/10
                    dark:bg-white/[0.015]
                "
            >
                <div className="flex items-center gap-2">
                    <span
                        className="
                            h-1.5
                            w-1.5

                            rounded-full

                            bg-[#39852C]
                            dark:bg-brand-green
                        "
                    />

                    <span
                        className="
                            font-mono
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-[0.12em]

                            text-[#347629]
                            dark:text-brand-green
                        "
                    >
                        ClassFuse result
                    </span>
                </div>

                <span
                    className="
                        flex
                        items-center
                        gap-1.5

                        font-mono
                        text-[8px]
                        font-medium
                        uppercase
                        tracking-[0.08em]

                        text-[#347629]
                        dark:text-brand-green
                    "
                >
                    <FiCheck className="text-[10px]" />

                    Cleaned
                </span>
            </div>

            {/* RESULT */}

            <div
                className="
                    relative z-10

                    flex
                    min-h-[350px]
                    flex-col
                    justify-center

                    p-6
                    sm:p-7
                "
            >
                {/* LABEL + MODE */}

                <div
                    className="
                        mb-4

                        flex
                        items-center
                        justify-between
                        gap-4
                    "
                >
                    <div
                        className="
                            font-mono
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-[0.13em]

                            text-[#667361]
                            dark:text-dark-foreground-subtle
                        "
                    >
                        className
                    </div>

                    {/* MODE */}

                    <div
                        className="
                            flex
                            items-center
                            gap-1

                            rounded-md

                            border
                            border-[#D1DDCD]

                            bg-white/40

                            p-0.5

                            dark:border-white/[0.06]
                            dark:bg-white/[0.025]
                        "
                    >
                        <ResultModeStep>Clean</ResultModeStep>
                        <ResultModeStep>Dedupe</ResultModeStep>

                        <span
                            className="
                                rounded-[4px]

                                bg-[#DDEAD7]

                                px-2
                                py-1

                                font-mono
                                text-[8px]
                                font-semibold
                                uppercase
                                tracking-[0.08em]

                                text-[#347629]

                                shadow-sm

                                dark:bg-brand-lime/10
                                dark:text-brand-lime
                                dark:shadow-none
                            "
                        >
                            Order
                        </span>
                    </div>
                </div>

                {/* OUTPUT */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 10,
                        filter: "blur(6px)",
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 0.6,
                        delay: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                        relative

                        overflow-hidden

                        rounded-xl

                        border
                        border-[#D1DDCD]

                        bg-[#E4EBE1]/80

                        p-5

                        shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]

                        dark:border-white/[0.06]
                        dark:bg-black/20
                        dark:shadow-none
                    "
                >
                    {/* CUSTOM SCROLLBAR APPLIED HERE */}

                    <div
                        className="
                            classfuse-scrollbar

                            overflow-x-auto
                            overflow-y-hidden

                            pb-2
                        "
                    >
                        <p
                            className="
                                min-w-max

                                whitespace-nowrap

                                font-mono
                                text-[11px]
                                font-medium
                                leading-7

                                text-[#3F4D3B]

                                dark:text-dark-foreground

                                sm:text-[12px]
                            "
                        >
                            {oneLineClasses}
                        </p>
                    </div>

                    <motion.div
                        initial={{
                            scaleX: 0,
                        }}
                        whileInView={{
                            scaleX: 1,
                        }}
                        viewport={{
                            once: true,
                        }}
                        transition={{
                            duration: 0.75,
                            delay: 0.65,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            mt-3

                            h-px
                            w-full

                            origin-left

                            bg-brand-gradient
                        "
                    />
                </motion.div>

                {/* DEDUPE PROOF */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 8,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        duration: 0.5,
                        delay: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                        mt-4

                        flex
                        flex-wrap
                        items-center
                        gap-2

                        font-mono
                        text-[8px]
                        font-medium
                    "
                >
                    <span
                        className="
                            rounded-full
                            border
                            border-[#E1C8C2]
                            bg-[#F3E7E4]

                            px-2
                            py-1

                            text-[#9A5A50]

                            line-through

                            dark:border-[#D98A7E]/15
                            dark:bg-[#D98A7E]/[0.06]
                            dark:text-[#D98A7E]
                        "
                    >
                        px-6
                    </span>

                    <span
                        className="
                            rounded-full
                            border
                            border-[#E1C8C2]
                            bg-[#F3E7E4]

                            px-2
                            py-1

                            text-[#9A5A50]

                            line-through

                            dark:border-[#D98A7E]/15
                            dark:bg-[#D98A7E]/[0.06]
                            dark:text-[#D98A7E]
                        "
                    >
                        justify-center
                    </span>

                    <span
                        className="
                            rounded-full
                            border
                            border-[#E1C8C2]
                            bg-[#F3E7E4]

                            px-2
                            py-1

                            text-[#9A5A50]

                            line-through

                            dark:border-[#D98A7E]/15
                            dark:bg-[#D98A7E]/[0.06]
                            dark:text-[#D98A7E]
                        "
                    >
                        flex
                    </span>

                    <span
                        className="
                            flex
                            items-center
                            gap-1.5

                            text-[#347629]
                            dark:text-brand-green
                        "
                    >
                        <FiCheck className="text-[9px]" />
                        {duplicateCount} duplicates removed
                    </span>
                </motion.div>

                {/* META */}

                <div
                    className="
                        mt-5

                        flex
                        items-center
                        justify-between
                        gap-4
                    "
                >
                    <div
                        className="
                            flex
                            flex-wrap
                            items-center
                            gap-x-2
                            gap-y-1

                            font-mono
                            text-[9px]

                            text-[#788374]
                            dark:text-dark-foreground-subtle
                        "
                    >
                        <span>
                            {orderedClasses.length} unique utilities · 1 line
                        </span>

                        <span
                            aria-hidden="true"
                            className="
                                h-1
                                w-1
                                rounded-full

                                bg-[#39852C]
                                dark:bg-brand-green
                            "
                        />

                        <span
                            className="
                                text-[#347629]
                                dark:text-brand-green
                            "
                        >
                            {duplicateCount} duplicates removed
                        </span>

                        <span
                            aria-hidden="true"
                            className="
                                h-1
                                w-1
                                rounded-full

                                bg-[#39852C]
                                dark:bg-brand-green
                            "
                        />

                        <span
                            className="
                                text-[#347629]
                                dark:text-brand-green
                            "
                        >
                            Tailwind ordered
                        </span>
                    </div>

                    <motion.div
                        whileHover={{
                            y: -1,
                        }}
                        whileTap={{
                            scale: 0.97,
                        }}
                        className="
                            flex h-8
                            items-center
                            gap-1.5

                            rounded-md

                            border
                            border-[#CCD9C8]

                            bg-white/60

                            px-2.5

                            text-[10px]
                            font-semibold

                            text-[#347629]

                            shadow-sm

                            dark:border-brand-green/15
                            dark:bg-brand-green/[0.06]
                            dark:text-brand-green
                            dark:shadow-none
                        "
                    >
                        <FiCopy className="text-[11px]" />

                        Copy
                    </motion.div>
                </div>
            </div>

            {/* FOOTER */}

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0
                    z-10

                    border-t
                    border-[#D3E0CF]

                    bg-[#E3EBE0]/80

                    px-4
                    py-3

                    backdrop-blur-sm

                    dark:border-brand-green/10
                    dark:bg-brand-green/[0.025]
                "
            >
                <div
                    className="
                        flex
                        items-center
                        gap-2

                        font-mono
                        text-[9px]
                        font-medium

                        text-[#347629]
                        dark:text-brand-green
                    "
                >
                    <FiCheck className="text-[10px]" />

                    Whitespace cleaned · Duplicates removed · Tailwind ordered
                </div>
            </div>

            <WorkspaceHighlight />
        </motion.div>
    );
}

function ResultModeStep({ children }) {
    return (
        <span
            className="
                px-2
                py-1

                font-mono
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.08em]

                text-foreground-subtle
                dark:text-dark-foreground-subtle
            "
        >
            {children}
        </span>
    );
}

/* =============================================================
   SHARED WORKSPACE GRID
============================================================= */

function WorkspaceGrid() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none

                absolute
                inset-0

                opacity-[0.03]

                [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                [background-size:42px_42px]

                text-[#53604E]

                dark:text-white
                dark:opacity-[0.018]
            "
        />
    );
}

/* =============================================================
   SHARED INNER HIGHLIGHT
============================================================= */

function WorkspaceHighlight() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none

                absolute
                inset-[1px]

                rounded-[19px]

                ring-1
                ring-white/55

                dark:ring-white/[0.02]
            "
        />
    );
}

/* =============================================================
   SECTION BACKGROUND
============================================================= */

function SectionBackground({ glowX }) {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none

                absolute
                inset-0

                overflow-hidden
            "
        >
            {/* PAGE GRID */}

            <div
                className="
                    absolute
                    inset-0

                    opacity-[0.016]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:64px_64px]

                    text-foreground

                    dark:text-dark-foreground
                    dark:opacity-[0.03]
                "
            />

            {/* MOVING BRAND GLOW */}

            <motion.div
                style={{
                    left: glowX,
                }}
                className="
                    absolute
                    top-[58%]

                    h-[500px]
                    w-[500px]

                    -translate-x-1/2
                    -translate-y-1/2

                    rounded-full

                    bg-brand-lime/[0.025]

                    blur-[150px]

                    dark:bg-brand-lime/[0.02]

                    lg:h-[700px]
                    lg:w-[700px]
                "
            />

            {/* WARM EDGE */}

            <div
                className="
                    absolute
                    -left-[10%]
                    top-[10%]

                    h-[400px]
                    w-[400px]

                    rounded-full

                    bg-brand-yellow/[0.018]

                    blur-[130px]

                    dark:bg-brand-yellow/[0.012]
                "
            />

            {/* BOTTOM FADE */}

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0

                    h-40

                    bg-gradient-to-t
                    from-background
                    to-transparent

                    dark:from-dark-background
                "
            />
        </div>
    );
}