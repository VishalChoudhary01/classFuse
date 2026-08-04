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
} from "react-icons/fi";

/* =============================================================
   FLOATING UTILITIES
============================================================= */

const floatingClasses = [
    {
        value: "flex",
        position:
            "left-[4%] top-[16%] sm:left-[8%]",
        rotate: -5,
    },
    {
        value: "items-center",
        position:
            "right-[5%] top-[13%] sm:right-[10%]",
        rotate: 4,
    },
    {
        value: "justify-between",
        position:
            "left-[1%] top-[42%] sm:left-[5%]",
        rotate: 3,
    },
    {
        value: "gap-4",
        position:
            "right-[3%] top-[40%] sm:right-[6%]",
        rotate: -4,
    },
    {
        value: "rounded-xl",
        position:
            "left-[7%] bottom-[15%]",
        rotate: -3,
    },
    {
        value: "dark:bg-zinc-950",
        position:
            "right-[4%] bottom-[14%]",
        rotate: 5,
    },
    {
        value: "flex ×2",
        position:
            "left-[20%] bottom-[7%]",
        rotate: 2,
        duplicate: true,
    },
    {
        value: "items-center ×2",
        position:
            "right-[20%] bottom-[7%]",
        rotate: -2,
        duplicate: true,
    },
];

const pastedClasses =
    "flex items-center flex justify-between gap-4 rounded-xl items-center dark:bg-zinc-950";

const finalClasses =
    "flex items-center justify-between gap-4 rounded-xl dark:bg-zinc-950";

const duplicateCount = 2;

/* =============================================================
   FINAL CTA
============================================================= */

export default function FinalCTA() {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const progress = useSpring(
        scrollYProgress,
        {
            stiffness: 90,
            damping: 28,
            mass: 0.45,
        }
    );

    const glowY = useTransform(
        progress,
        [0, 1],
        ["15%", "55%"]
    );

    const lineScale = useTransform(
        progress,
        [0.15, 0.65],
        [0.35, 1]
    );

    return (
        <section
            ref={sectionRef}
            id="get-started"
            className="relative overflow-hidden border-t border-border dark:border-dark-border bg-background dark:bg-dark-background py-24 sm:py-28 lg:py-36 "
        >
            <SectionBackground
                glowY={glowY}
            />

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
                    EYEBROW
                ================================================= */}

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
                        amount: 0.7,
                    }}
                    transition={{
                        duration: 0.5,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1,
                        ],
                    }}
                    className="
                        mx-auto

                        flex
                        w-fit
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
                        05
                    </span>

                    <span
                        className="
                            h-px
                            w-7

                            bg-border-strong
                            dark:bg-dark-border-strong
                        "
                    />

                    Back to building
                </motion.div>

                {/* =================================================
                    MAIN CTA STAGE
                ================================================= */}

                <div
                    className="
                        relative

                        mt-12

                        min-h-[650px]

                        overflow-hidden

                        rounded-[28px]

                        border
                        border-[#D8E0D4]

                        bg-[#F0F3ED]

                        shadow-[0_30px_100px_rgba(24,33,22,0.07),inset_0_1px_0_rgba(255,255,255,0.95)]

                        dark:border-dark-border
                        dark:bg-dark-editor
                        dark:shadow-none

                        sm:min-h-[700px]

                        lg:mt-16
                    "
                >
                    <StageBackground />

                    {/* =============================================
                        FLOATING CLASSES
                    ============================================= */}

                    <div
                        aria-hidden="true"
                        className="
                            pointer-events-none

                            absolute
                            inset-0

                            hidden

                            md:block
                        "
                    >
                        {floatingClasses.map(
                            (
                                item,
                                index
                            ) => (
                                <FloatingClass
                                    key={
                                        item.value
                                    }
                                    {...item}
                                    index={
                                        index
                                    }
                                />
                            )
                        )}
                    </div>

                    {/* =============================================
                        CENTER CONTENT
                    ============================================= */}

                    <div
                        className="
                            relative z-20

                            flex
                            min-h-[650px]
                            flex-col
                            items-center
                            justify-center

                            px-5
                            py-20

                            text-center

                            sm:min-h-[700px]
                            sm:px-8
                        "
                    >
                        {/* =========================================
                            STATUS
                        ========================================= */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 8,
                                scale: 0.96,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.7,
                            }}
                            transition={{
                                duration: 0.5,
                            }}
                            className="
                                flex
                                items-center
                                gap-2

                                rounded-full

                                border
                                border-[#CEDBC9]

                                bg-[#E6EDE2]/75

                                px-3
                                py-1.5

                                font-mono
                                text-[9px]
                                font-semibold
                                uppercase
                                tracking-[0.1em]

                                text-[#347629]

                                backdrop-blur-md

                                dark:border-brand-green/15
                                dark:bg-brand-green/[0.05]
                                dark:text-brand-green
                            "
                        >
                            <span
                                className="
                                    relative

                                    flex
                                    h-1.5
                                    w-1.5
                                "
                            >
                                <span
                                    className="
                                        absolute
                                        inset-0

                                        animate-ping

                                        rounded-full

                                        bg-current

                                        opacity-30
                                    "
                                />

                                <span
                                    className="
                                        relative

                                        h-1.5
                                        w-1.5

                                        rounded-full

                                        bg-current
                                    "
                                />
                            </span>

                            Ready when you are
                        </motion.div>

                        {/* =========================================
                            HEADING
                        ========================================= */}

                        <motion.h2
                            initial={{
                                opacity: 0,
                                y: 20,
                                filter:
                                    "blur(7px)",
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                filter:
                                    "blur(0px)",
                            }}
                            viewport={{
                                once: true,
                                amount: 0.5,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: 0.05,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1,
                                ],
                            }}
                            className="
                                mt-7

                                max-w-[900px]

                                text-[42px]
                                font-semibold
                                leading-[0.98]
                                tracking-[-0.055em]

                                text-foreground
                                dark:text-dark-foreground

                                sm:text-[56px]

                                lg:text-[68px]

                                xl:text-[76px]
                            "
                        >
                            Clean your next{" "}

                            <span
                                className="
                                    font-mono
                                    text-[#557E13]

                                    dark:text-brand-lime
                                "
                            >
                                className
                            </span>

                            <span className="block">
                                in one paste.
                            </span>
                        </motion.h2>

                        {/* =========================================
                            DESCRIPTION
                        ========================================= */}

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
                                amount: 0.6,
                            }}
                            transition={{
                                duration: 0.55,
                                delay: 0.12,
                            }}
                            className="
                                mt-7
                                max-w-[610px]

                                text-[14px]
                                leading-7

                                text-foreground-muted
                                dark:text-dark-foreground-muted

                                sm:text-[15px]
                            "
                        >
                            Paste messy multiline Tailwind
                            classes. ClassFuse cleans the whitespace,
                            removes duplicate utilities, optionally
                            applies Tailwind order, and gives you one
                            copy-ready className.
                        </motion.p>

                        {/* =========================================
                            MINI RESULT
                        ========================================= */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 15,
                                scale: 0.98,
                                filter:
                                    "blur(5px)",
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter:
                                    "blur(0px)",
                            }}
                            viewport={{
                                once: true,
                                amount: 0.6,
                            }}
                            transition={{
                                duration: 0.65,
                                delay: 0.18,
                                ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1,
                                ],
                            }}
                            className="
                                relative

                                mt-10

                                w-full
                                max-w-[660px]

                                overflow-hidden

                                rounded-xl

                                border
                                border-[#D1DBCD]

                                bg-[#E5EBE2]/85

                                px-4
                                pt-4

                                text-left

                                shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]

                                backdrop-blur-md

                                dark:border-white/[0.06]
                                dark:bg-black/20
                                dark:shadow-none

                                sm:px-5
                            "
                        >
                            {/* TOP */}

                            <div
                                className="
                                    mb-3

                                    flex
                                    items-center
                                    justify-between
                                    gap-4
                                "
                            >
                                <div
                                    className="
                                        flex
                                        items-center
                                        gap-2
                                    "
                                >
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
                                            text-[8px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.11em]

                                            text-[#347629]

                                            dark:text-brand-green
                                        "
                                    >
                                        Clean + deduped output
                                    </span>
                                </div>

                                <span
                                    className="
                                        font-mono
                                        text-[8px]

                                        text-foreground-subtle
                                        dark:text-dark-foreground-subtle
                                    "
                                >
                                    6 unique utilities · 2 duplicates removed · 1 line
                                </span>
                            </div>

                            {/* DUPLICATE REMOVAL PROOF */}

                            <div
                                className="
                                    mb-3

                                    flex
                                    flex-wrap
                                    items-center
                                    gap-2

                                    font-mono
                                    text-[8px]

                                    text-foreground-subtle
                                    dark:text-dark-foreground-subtle
                                "
                            >
                                <span
                                    className="
                                        rounded-md
                                        border
                                        border-[#D8DFD4]
                                        bg-white/25

                                        px-2
                                        py-1

                                        dark:border-white/[0.05]
                                        dark:bg-white/[0.015]
                                    "
                                >
                                    {pastedClasses}
                                </span>

                                <FiArrowRight className="shrink-0 opacity-40" />

                                <span
                                    className="
                                        flex
                                        shrink-0
                                        items-center
                                        gap-1.5

                                        rounded-md

                                        border
                                        border-[#CEDBC9]

                                        bg-[#E6EDE2]/75

                                        px-2
                                        py-1

                                        font-semibold

                                        text-[#347629]

                                        dark:border-brand-green/15
                                        dark:bg-brand-green/[0.05]
                                        dark:text-brand-green
                                    "
                                >
                                    <FiCheck className="text-[9px]" />
                                    {duplicateCount} duplicates removed
                                </span>
                            </div>

                            {/* CODE */}

                            <div
                                className="
                                    classfuse-scrollbar

                                    overflow-x-auto

                                    pb-4
                                "
                            >
                                <div
                                    className="
                                        w-max
                                        whitespace-nowrap

                                        font-mono
                                        text-[10px]
                                        font-medium

                                        text-[#42503E]

                                        dark:text-dark-foreground

                                        sm:text-[11px]
                                    "
                                >
                                    {finalClasses}
                                </div>
                            </div>

                            {/* BRAND LINE */}

                            <motion.div
                                style={{
                                    scaleX:
                                        lineScale,
                                }}
                                className="
                                    h-px
                                    w-full

                                    origin-left

                                    bg-brand-gradient
                                "
                            />
                        </motion.div>

                        {/* =========================================
                            WORKFLOW HINT
                        ========================================= */}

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
                                delay: 0.22,
                            }}
                            className="
                                mt-5

                                flex
                                flex-wrap
                                items-center
                                justify-center
                                gap-2

                                font-mono
                                text-[8px]
                                uppercase
                                tracking-[0.08em]

                                text-foreground-subtle
                                dark:text-dark-foreground-subtle
                            "
                        >
                            <WorkflowStep>
                                Paste
                            </WorkflowStep>

                            <FiArrowRight className="opacity-40" />

                            <WorkflowStep>
                                Clean
                            </WorkflowStep>

                            <FiArrowRight className="opacity-40" />

                            <WorkflowStep>
                                Dedupe
                            </WorkflowStep>

                            <FiArrowRight className="opacity-40" />

                            <WorkflowStep optional>
                                Order if needed
                            </WorkflowStep>

                            <FiArrowRight className="opacity-40" />

                            <WorkflowStep>
                                Copy
                            </WorkflowStep>
                        </motion.div>

                        {/* =========================================
                            CTA
                        ========================================= */}

                        <motion.a
                            href="/tool"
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
                            }}
                            whileHover={{
                                y: -2,
                            }}
                            whileTap={{
                                scale: 0.98,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: 0.26,
                            }}
                            className="
                                group

                                relative

                                mt-8

                                flex
                                h-12
                                items-center
                                justify-center
                                gap-2.5

                                overflow-hidden

                                rounded-xl

                                border
                                border-[#4F8D36]

                                bg-[#3E7F2D]

                                px-5

                                text-[12px]
                                font-semibold

                                text-white

                                shadow-[0_10px_30px_rgba(61,127,45,0.2)]

                                transition-shadow

                                hover:shadow-[0_14px_36px_rgba(61,127,45,0.27)]

                                dark:border-brand-green/60
                                dark:bg-brand-green
                                dark:text-[#0B1609]
                                dark:shadow-[0_10px_30px_rgba(97,197,59,0.12)]
                            "
                        >
                            {/* HOVER LIGHT */}

                            <span
                                aria-hidden="true"
                                className="
                                    absolute
                                    inset-0

                                    translate-x-[-105%]

                                    bg-gradient-to-r
                                    from-transparent
                                    via-white/15
                                    to-transparent

                                    transition-transform
                                    duration-500

                                    group-hover:translate-x-[105%]
                                "
                            />

                            <span className="relative z-10">
                                Open ClassFuse
                            </span>

                            <FiArrowRight
                                className="
                                    relative z-10

                                    text-[14px]

                                    transition-transform
                                    duration-200

                                    group-hover:translate-x-0.5
                                "
                            />
                        </motion.a>

                        {/* =========================================
                            SUPPORTING
                        ========================================= */}

                        <motion.div
                            initial={{
                                opacity: 0,
                            }}
                            whileInView={{
                                opacity: 1,
                            }}
                            viewport={{
                                once: true,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: 0.35,
                            }}
                            className="
                                mt-4

                                flex
                                flex-wrap
                                items-center
                                justify-center
                                gap-x-4
                                gap-y-2

                                font-mono
                                text-[8px]

                                text-foreground-subtle
                                dark:text-dark-foreground-subtle
                            "
                        >
                            <SupportItem>
                                No signup
                            </SupportItem>

                            <SupportItem>
                                No setup
                            </SupportItem>

                            <SupportItem>
                                Duplicates removed
                            </SupportItem>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* =============================================================
   WORKFLOW STEP
============================================================= */

function WorkflowStep({
    children,
    optional = false,
}) {
    return (
        <span
            className={`
                rounded-md

                border

                px-2
                py-1

                ${optional
                    ? `
                            border-[#CFD9C9]
                            bg-[#E7ECE3]/60

                            text-[#667361]

                            dark:border-brand-lime/10
                            dark:bg-brand-lime/[0.025]
                            dark:text-dark-foreground-muted
                        `
                    : `
                            border-[#D8DFD4]
                            bg-white/25

                            text-[#667361]

                            dark:border-white/[0.05]
                            dark:bg-white/[0.015]
                            dark:text-dark-foreground-muted
                        `
                }
            `}
        >
            {children}
        </span>
    );
}

/* =============================================================
   FLOATING CLASS
============================================================= */

function FloatingClass({
    value,
    position,
    rotate,
    index,
    duplicate = false,
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                scale: 0.9,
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
            animate={{
                y: [
                    0,
                    index % 2 === 0
                        ? -7
                        : 7,
                    0,
                ],
            }}
            transition={{
                opacity: {
                    duration: 0.6,
                    delay:
                        0.12 +
                        index * 0.04,
                },

                scale: {
                    duration: 0.6,
                    delay:
                        0.12 +
                        index * 0.04,
                },

                filter: {
                    duration: 0.6,
                    delay:
                        0.12 +
                        index * 0.04,
                },

                y: {
                    duration:
                        4 + index * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                },
            }}
            style={{
                rotate,
            }}
            className={`
                absolute

                ${position}

                rounded-lg

                border

                px-3
                py-2

                font-mono
                text-[9px]
                font-semibold

                shadow-sm
                backdrop-blur-md

                ${duplicate
                    ? `
                            border-[#E1C8C2]
                            bg-[#F3E7E4]/75
                            text-[#9A5A50]
                            line-through

                            dark:border-[#D98A7E]/15
                            dark:bg-[#D98A7E]/[0.05]
                            dark:text-[#D98A7E]
                        `
                    : `
                            border-[#D5DDD1]
                            bg-[#F7F9F5]/75
                            text-[#667361]

                            dark:border-white/[0.06]
                            dark:bg-white/[0.025]
                            dark:text-dark-foreground-muted
                        `
                }

                dark:shadow-none

                lg:text-[10px]
            `}
        >
            {value}
        </motion.div>
    );
}

/* =============================================================
   SUPPORT ITEM
============================================================= */

function SupportItem({
    children,
}) {
    return (
        <span
            className="
                flex
                items-center
                gap-1.5
            "
        >
            <FiCheck
                className="
                    text-[9px]

                    text-[#4C8A38]

                    dark:text-brand-green
                "
            />

            {children}
        </span>
    );
}

/* =============================================================
   STAGE BACKGROUND
============================================================= */

function StageBackground() {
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
            {/* GRID */}

            <div
                className="
                    absolute
                    inset-0

                    opacity-[0.026]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:46px_46px]

                    text-[#53604E]

                    dark:text-white
                    dark:opacity-[0.018]
                "
            />

            {/* CENTER GLOW */}

            <div
                className="
                    absolute
                    left-1/2
                    top-1/2

                    h-[550px]
                    w-[550px]

                    -translate-x-1/2
                    -translate-y-1/2

                    rounded-full

                    bg-brand-lime/[0.055]

                    blur-[150px]

                    dark:bg-brand-lime/[0.03]

                    lg:h-[750px]
                    lg:w-[750px]
                "
            />

            {/* WARM LEFT */}

            <div
                className="
                    absolute
                    -left-[10%]
                    top-[10%]

                    h-[350px]
                    w-[350px]

                    rounded-full

                    bg-brand-yellow/[0.025]

                    blur-[120px]

                    dark:bg-brand-yellow/[0.015]
                "
            />

            {/* GREEN RIGHT */}

            <div
                className="
                    absolute
                    -right-[8%]
                    bottom-[5%]

                    h-[400px]
                    w-[400px]

                    rounded-full

                    bg-brand-green/[0.025]

                    blur-[130px]

                    dark:bg-brand-green/[0.015]
                "
            />

            {/* GIANT CODE MARK */}

            <div
                className="
                    absolute
                    left-1/2
                    top-1/2

                    -translate-x-1/2
                    -translate-y-1/2

                    select-none

                    font-mono
                    text-[240px]
                    font-semibold
                    tracking-[-0.12em]

                    text-foreground/[0.012]

                    dark:text-dark-foreground/[0.018]

                    sm:text-[360px]
                    lg:text-[500px]
                "
            >
                &lt;/&gt;
            </div>

            {/* TOP INNER REFLECTION */}

            <div
                className="
                    absolute
                    inset-x-16
                    top-0

                    h-px

                    bg-gradient-to-r
                    from-transparent
                    via-white/90
                    to-transparent

                    dark:via-white/[0.05]
                "
            />
        </div>
    );
}

/* =============================================================
   SECTION BACKGROUND
============================================================= */

function SectionBackground({
    glowY,
}) {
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

                    opacity-[0.012]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:64px_64px]

                    text-foreground

                    dark:text-dark-foreground
                    dark:opacity-[0.022]
                "
            />

            {/* MOVING ATMOSPHERE */}

            <motion.div
                style={{
                    top: glowY,
                }}
                className="
                    absolute
                    left-1/2

                    h-[650px]
                    w-[650px]

                    -translate-x-1/2
                    -translate-y-1/2

                    rounded-full

                    bg-brand-lime/[0.018]

                    blur-[170px]

                    dark:bg-brand-lime/[0.014]
                "
            />
        </div>
    );
}