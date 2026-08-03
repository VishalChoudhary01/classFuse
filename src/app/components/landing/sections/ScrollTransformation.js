"use client";

import { useRef } from "react";

import {
    motion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

const classes = [
    "flex",
    "items-center",
    "justify-between",
    "gap-4",
    "rounded-xl",
    "border",
    "border-zinc-200",
    "bg-white",
    "px-5",
    "py-3",
    "dark:border-zinc-800",
    "dark:bg-zinc-950",
];

export default function ScrollTransformation() {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const progress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 28,
        mass: 0.4,
    });

    /* =========================================================
       COPY TRANSITIONS
    ========================================================= */

    const introOpacity = useTransform(
        progress,
        [0, 0.16, 0.3],
        [1, 1, 0]
    );

    const middleOpacity = useTransform(
        progress,
        [0.22, 0.38, 0.58, 0.7],
        [0, 1, 1, 0]
    );

    const finalOpacity = useTransform(
        progress,
        [0.65, 0.82],
        [0, 1]
    );

    /* =========================================================
       VISUAL TRANSFORMATION
    ========================================================= */

    const multilineOpacity = useTransform(
        progress,
        [0, 0.62, 0.78],
        [1, 1, 0]
    );

    const multilineBlur = useTransform(
        progress,
        [0.58, 0.78],
        ["blur(0px)", "blur(8px)"]
    );

    const finalLineOpacity = useTransform(
        progress,
        [0.68, 0.84],
        [0, 1]
    );

    const finalLineY = useTransform(
        progress,
        [0.68, 0.84],
        [12, 0]
    );

    const finalLineBlur = useTransform(
        progress,
        [0.68, 0.84],
        ["blur(8px)", "blur(0px)"]
    );

    const successOpacity = useTransform(
        progress,
        [0.84, 0.94],
        [0, 1]
    );

    const successY = useTransform(
        progress,
        [0.84, 0.94],
        [8, 0]
    );

    return (
        <section
            ref={sectionRef}
            id="how-it-works"
            className="
                relative
                h-[230svh]

                bg-background
                dark:bg-dark-background
            "
        >
            <div
                className="
                    sticky
                    top-0

                    flex
                    min-h-svh
                    overflow-hidden
                "
            >
                <SectionBackground progress={progress} />

                <div
                    className="
                        relative z-10

                        mx-auto
                        grid
                        min-h-svh
                        w-full
                        max-w-[1600px]

                        grid-cols-1
                        items-center

                        gap-10

                        px-5
                        py-20

                        sm:px-8

                        lg:grid-cols-[0.75fr_1.25fr]
                        lg:gap-16
                        lg:px-10

                        xl:px-14

                        2xl:px-16
                    "
                >
                    {/* =================================================
                        LEFT — STORY
                    ================================================= */}

                    <div
                        className="
                            relative
                            z-20

                            min-h-[240px]

                            lg:min-h-[320px]
                        "
                    >
                        {/* EYEBROW */}

                        <div
                            className="
                                mb-7

                                flex
                                items-center
                                gap-3

                                font-mono
                                text-[10px]
                                font-semibold
                                uppercase
                                tracking-[0.16em]

                                text-foreground-muted
                                dark:text-dark-foreground-subtle
                            "
                        >
                            <span
                                className="
                                    text-[#668000]
                                    dark:text-brand-lime
                                "
                            >
                                01
                            </span>

                            How it works
                        </div>

                        {/* =================================================
                            STORY 01
                        ================================================= */}

                        <motion.div
                            style={{
                                opacity: introOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-10
                            "
                        >
                            <h2
                                className="
                                    max-w-[500px]

                                    text-[36px]
                                    font-semibold
                                    leading-[1.02]
                                    tracking-[-0.045em]

                                    text-foreground
                                    dark:text-dark-foreground

                                    sm:text-[44px]

                                    lg:text-[48px]
                                "
                            >
                                Your classes aren&apos;t messy.

                                <span
                                    className="
                                        mt-1
                                        block

                                        text-foreground-muted
                                        dark:text-dark-foreground-muted
                                    "
                                >
                                    They&apos;re just multiline.
                                </span>
                            </h2>

                            <p
                                className="
                                    mt-6
                                    max-w-[430px]

                                    text-[14px]
                                    leading-7

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted

                                    sm:text-[15px]
                                "
                            >
                                Line breaks, tabs, and extra spaces
                                make the class string look scattered.
                                The utilities themselves are already
                                fine.
                            </p>
                        </motion.div>

                        {/* =================================================
                            STORY 02
                        ================================================= */}

                        <motion.div
                            style={{
                                opacity: middleOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-10
                            "
                        >
                            <h2
                                className="
                                    max-w-[500px]

                                    text-[36px]
                                    font-semibold
                                    leading-[1.02]
                                    tracking-[-0.045em]

                                    text-foreground
                                    dark:text-dark-foreground

                                    sm:text-[44px]

                                    lg:text-[48px]
                                "
                            >
                                ClassFuse removes

                                <span className="block">
                                    the whitespace.
                                </span>
                            </h2>

                            <p
                                className="
                                    mt-6
                                    max-w-[430px]

                                    text-[14px]
                                    leading-7

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted

                                    sm:text-[15px]
                                "
                            >
                                Nothing gets sorted. Nothing gets
                                rewritten. The gaps simply collapse
                                into one normal space.
                            </p>
                        </motion.div>

                        {/* =================================================
                            STORY 03
                        ================================================= */}

                        <motion.div
                            style={{
                                opacity: finalOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-10
                            "
                        >
                            <h2
                                className="
                                    max-w-[500px]

                                    text-[36px]
                                    font-semibold
                                    leading-[1.02]
                                    tracking-[-0.045em]

                                    text-foreground
                                    dark:text-dark-foreground

                                    sm:text-[44px]

                                    lg:text-[48px]
                                "
                            >
                                Same utilities.

                                <span
                                    className="
                                        relative
                                        mt-1
                                        block
                                        w-fit
                                    "
                                >
                                    Cleaner handoff.

                                    <span
                                        aria-hidden="true"
                                        className="
                                            absolute
                                            -bottom-2
                                            left-0

                                            h-[2px]
                                            w-full

                                            rounded-full

                                            bg-brand-gradient
                                        "
                                    />
                                </span>
                            </h2>

                            <p
                                className="
                                    mt-7
                                    max-w-[430px]

                                    text-[14px]
                                    leading-7

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted

                                    sm:text-[15px]
                                "
                            >
                                One clean string, ready to copy back
                                into the component you were already
                                building.
                            </p>
                        </motion.div>
                    </div>

                    {/* =================================================
                        RIGHT — TRANSFORMATION
                    ================================================= */}

                    <div
                        className="
                            relative

                            flex
                            min-h-[430px]
                            items-center

                            sm:min-h-[500px]

                            lg:min-h-[620px]
                        "
                    >
                        <div className="relative w-full">

                            {/* =============================================
                                EDITOR LABEL
                            ============================================= */}

                            <div
                                className="
                                    mb-6

                                    flex
                                    items-center
                                    justify-between
                                "
                            >
                                <div
                                    className="
                                        flex
                                        items-center
                                        gap-2.5

                                        font-mono
                                        text-[10px]
                                        font-medium
                                        uppercase
                                        tracking-[0.12em]

                                        text-foreground-muted
                                        dark:text-dark-foreground-subtle
                                    "
                                >
                                    <span
                                        className="
                                            h-1.5
                                            w-1.5

                                            rounded-full

                                            bg-[#A66C00]
                                            dark:bg-brand-yellow
                                        "
                                    />

                                    Whitespace
                                </div>

                                <ScrollProgress
                                    progress={progress}
                                />
                            </div>

                            {/* =============================================
                                WORKSPACE
                            ============================================= */}

                            <div
                                className="
                                    relative

                                    min-h-[390px]

                                    overflow-hidden

                                    rounded-[20px]

                                    border
                                    border-[#DCE2D8]

                                    bg-[#F0F3ED]

                                    shadow-[0_20px_70px_rgba(24,33,22,0.07),inset_0_1px_0_rgba(255,255,255,0.9)]

                                    dark:border-dark-border
                                    dark:bg-dark-editor
                                    dark:shadow-none

                                    sm:min-h-[440px]

                                    lg:min-h-[500px]
                                "
                            >
                                {/* =========================================
                                    INTERNAL GRID
                                ========================================= */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        pointer-events-none

                                        absolute
                                        inset-0

                                        opacity-[0.032]

                                        [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                                        [background-size:44px_44px]

                                        text-[#53604E]

                                        dark:text-white
                                        dark:opacity-[0.018]
                                    "
                                />

                                {/* =========================================
                                    AMBIENT BRAND GLOW
                                ========================================= */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        pointer-events-none

                                        absolute
                                        left-[60%]
                                        top-[45%]

                                        h-[300px]
                                        w-[300px]

                                        -translate-x-1/2
                                        -translate-y-1/2

                                        rounded-full

                                        bg-brand-lime/[0.055]

                                        blur-[100px]

                                        dark:bg-brand-lime/[0.025]

                                        sm:h-[400px]
                                        sm:w-[400px]
                                    "
                                />

                                {/* =========================================
                                    TOP BAR
                                ========================================= */}

                                <div
                                    className="
                                        relative z-10

                                        flex h-11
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
                                    {/* LEFT */}

                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-3
                                        "
                                    >
                                        {/* WINDOW DOTS */}

                                        <div
                                            aria-hidden="true"
                                            className="
                                                flex
                                                items-center
                                                gap-1.5
                                            "
                                        >
                                            <span
                                                className="
                                                    h-1.5
                                                    w-1.5
                                                    rounded-full

                                                    bg-[#BCC5B8]

                                                    dark:bg-white/15
                                                "
                                            />

                                            <span
                                                className="
                                                    h-1.5
                                                    w-1.5
                                                    rounded-full

                                                    bg-[#BCC5B8]

                                                    dark:bg-white/15
                                                "
                                            />

                                            <span
                                                className="
                                                    h-1.5
                                                    w-1.5
                                                    rounded-full

                                                    bg-brand-lime

                                                    opacity-80
                                                "
                                            />
                                        </div>

                                        <span
                                            className="
                                                font-mono
                                                text-[10px]
                                                font-medium

                                                text-[#6B7567]
                                                dark:text-dark-foreground-subtle
                                            "
                                        >
                                            className
                                        </span>
                                    </div>

                                    {/* STATUS */}

                                    <motion.span
                                        style={{
                                            opacity:
                                                successOpacity,
                                        }}
                                        className="
                                            flex
                                            items-center
                                            gap-1.5

                                            font-mono
                                            text-[9px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.08em]

                                            text-[#347629]

                                            dark:text-brand-green
                                        "
                                    >
                                        <span
                                            className="
                                                h-1
                                                w-1

                                                rounded-full

                                                bg-current
                                            "
                                        />

                                        normalized
                                    </motion.span>
                                </div>

                                {/* =========================================
                                    MULTILINE CLASSES
                                ========================================= */}

                                <motion.div
                                    style={{
                                        opacity:
                                            multilineOpacity,

                                        filter:
                                            multilineBlur,
                                    }}
                                    className="
                                        absolute
                                        inset-x-0
                                        top-11
                                        bottom-0

                                        p-6

                                        sm:p-8
                                    "
                                >
                                    {classes.map(
                                        (
                                            className,
                                            index
                                        ) => (
                                            <CollapsingClass
                                                key={
                                                    className
                                                }
                                                className={
                                                    className
                                                }
                                                index={
                                                    index
                                                }
                                                progress={
                                                    progress
                                                }
                                            />
                                        )
                                    )}
                                </motion.div>

                                {/* =========================================
                                    FINAL RESULT
                                ========================================= */}

                                <motion.div
                                    style={{
                                        opacity:
                                            finalLineOpacity,

                                        y: finalLineY,

                                        filter:
                                            finalLineBlur,
                                    }}
                                    className="
                                        absolute
                                        inset-x-6
                                        top-1/2

                                        -translate-y-1/2

                                        sm:inset-x-8
                                    "
                                >
                                    {/* LABEL */}

                                    <div
                                        className="
                                            mb-3

                                            flex
                                            items-center
                                            gap-2

                                            font-mono
                                            text-[9px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.14em]

                                            text-[#347629]

                                            dark:text-brand-green
                                        "
                                    >
                                        <span
                                            className="
                                                h-1
                                                w-1

                                                rounded-full

                                                bg-current
                                            "
                                        />

                                        One clean line
                                    </div>

                                    {/* =====================================
                                        RESULT SURFACE
                                    ===================================== */}

                                    <div
                                        className="
                                            relative

                                            overflow-hidden

                                            rounded-lg

                                            border
                                            border-[#D8DFD4]

                                            bg-[#E8ECE5]/90

                                            px-4
                                            pt-3

                                            shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]

                                            dark:border-white/[0.06]
                                            dark:bg-black/20
                                            dark:shadow-none
                                        "
                                    >
                                        <div
                                            className="
                                                classfuse-scrollbar

                                                overflow-x-auto
                                                overflow-y-hidden

                                                pb-3

                                                font-mono
                                                text-[12px]
                                                font-medium
                                                leading-7

                                                text-[#455141]

                                                dark:text-dark-foreground

                                                sm:text-[13px]
                                            "
                                        >
                                            <div className="w-max whitespace-nowrap">
                                                {classes.map(
                                                    (
                                                        className,
                                                        index
                                                    ) => (
                                                        <span
                                                            key={
                                                                className
                                                            }
                                                        >
                                                            {
                                                                className
                                                            }

                                                            {index <
                                                                classes.length -
                                                                1
                                                                ? " "
                                                                : ""}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>

                                        {/* FADE EDGE */}

                                        <div
                                            aria-hidden="true"
                                            className="
                                                pointer-events-none

                                                absolute
                                                inset-y-0
                                                right-0

                                                w-12

                                                bg-gradient-to-l
                                                from-[#E8ECE5]
                                                to-transparent

                                                dark:from-[#111311]
                                            "
                                        />
                                    </div>

                                    {/* BRAND RESULT LINE */}

                                    <motion.div
                                        style={{
                                            scaleX:
                                                finalLineOpacity,
                                        }}
                                        className="
                                            mt-3

                                            h-px
                                            w-full

                                            origin-left

                                            bg-brand-gradient

                                            opacity-75
                                        "
                                    />
                                </motion.div>

                                {/* =========================================
                                    SUCCESS
                                ========================================= */}

                                <motion.div
                                    style={{
                                        opacity:
                                            successOpacity,

                                        y: successY,
                                    }}
                                    className="
                                        absolute
                                        bottom-5
                                        right-5

                                        flex
                                        items-center
                                        gap-2

                                        rounded-md

                                        border
                                        border-[#61A94A]/30

                                        bg-[#E0E9DC]/90

                                        px-2.5
                                        py-1.5

                                        font-mono
                                        text-[10px]
                                        font-semibold

                                        text-[#347629]

                                        shadow-sm
                                        backdrop-blur-md

                                        dark:border-brand-green/20
                                        dark:bg-brand-green/[0.07]
                                        dark:text-brand-green
                                        dark:shadow-none
                                    "
                                >
                                    <span
                                        className="
                                            h-1.5
                                            w-1.5

                                            rounded-full

                                            bg-current
                                        "
                                    />

                                    Ready to copy
                                </motion.div>

                                {/* =========================================
                                    INNER HIGHLIGHT
                                ========================================= */}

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
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* =============================================================
   INDIVIDUAL COLLAPSING CLASS
============================================================= */

function CollapsingClass({
    className,
    index,
    progress,
}) {
    const initialY = index * 30;

    const y = useTransform(
        progress,
        [0.08, 0.65],
        [initialY, 0]
    );

    const xOffsets = [
        0,
        30,
        12,
        52,
        22,
        64,
        18,
        42,
        8,
        55,
        24,
        70,
    ];

    const x = useTransform(
        progress,
        [0.08, 0.65],
        [xOffsets[index] ?? 0, 0]
    );

    const blur = useTransform(
        progress,
        [0.08, 0.4, 0.65],
        [
            "blur(0px)",
            "blur(0px)",
            "blur(1px)",
        ]
    );

    const opacity = useTransform(
        progress,
        [0, 0.08, 0.65],
        [0.82, 1, 0.92]
    );

    /*
        Slightly different shades create syntax-like variation
        while remaining inside the ClassFuse brand system.
    */

    const lightColors = [
        "#9A6B00",
        "#A66C00",
        "#667D00",
        "#557E13",
        "#317A27",
        "#2D7025",
        "#667D00",
        "#347629",
        "#A66C00",
        "#557E13",
        "#317A27",
        "#2D7025",
    ];

    return (
        <motion.div
            style={{
                y,
                x,
                filter: blur,
                opacity,
            }}
            className="
                absolute
                left-6
                top-7

                font-mono
                text-[12px]
                font-semibold
                tracking-[-0.015em]

                sm:left-8
                sm:text-[13px]
            "
        >
            <span
                style={{
                    color:
                        lightColors[index] ??
                        "#347629",
                }}
                className="
                    dark:!text-brand-lime
                "
            >
                {className}
            </span>
        </motion.div>
    );
}

/* =============================================================
   SCROLL PROGRESS
============================================================= */

function ScrollProgress({ progress }) {
    const scaleX = useTransform(
        progress,
        [0, 1],
        [0, 1]
    );

    return (
        <div
            className="
                flex
                items-center
                gap-3
            "
        >
            <span
                className="
                    hidden

                    font-mono
                    text-[9px]
                    uppercase
                    tracking-[0.12em]

                    text-foreground-muted
                    dark:text-dark-foreground-subtle

                    sm:block
                "
            >
                Scroll
            </span>

            <div
                className="
                    h-px
                    w-16

                    overflow-hidden

                    bg-[#C9D1C5]

                    dark:bg-dark-border

                    sm:w-20
                "
            >
                <motion.div
                    style={{
                        scaleX,
                    }}
                    className="
                        h-full
                        w-full

                        origin-left

                        bg-brand-gradient
                    "
                />
            </div>
        </div>
    );
}

/* =============================================================
   BACKGROUND
============================================================= */

function SectionBackground({ progress }) {
    const glowX = useTransform(
        progress,
        [0, 1],
        ["15%", "65%"]
    );

    const glowOpacity = useTransform(
        progress,
        [0, 0.5, 1],
        [0.2, 0.42, 0.24]
    );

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
            {/* TECHNICAL GRID */}

            <div
                className="
                    absolute
                    inset-0

                    opacity-[0.018]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:64px_64px]

                    text-foreground

                    dark:text-dark-foreground
                    dark:opacity-[0.035]
                "
            />

            {/* MOVING BRAND ATMOSPHERE */}

            <motion.div
                style={{
                    left: glowX,
                    opacity: glowOpacity,
                }}
                className="
                    absolute
                    top-[38%]

                    h-[420px]
                    w-[420px]

                    -translate-x-1/2
                    -translate-y-1/2

                    rounded-full

                    bg-brand-lime/[0.035]

                    blur-[130px]

                    dark:bg-brand-lime/[0.035]

                    lg:h-[650px]
                    lg:w-[650px]
                "
            />

            {/* WARM SECONDARY GLOW */}

            <div
                className="
                    absolute
                    right-[5%]
                    top-[18%]

                    h-[320px]
                    w-[320px]

                    rounded-full

                    bg-brand-yellow/[0.018]

                    blur-[120px]

                    dark:bg-brand-yellow/[0.015]
                "
            />

            {/* TOP TRANSITION */}

            <div
                className="
                    absolute
                    inset-x-0
                    top-0

                    h-32

                    bg-gradient-to-b
                    from-background
                    to-transparent

                    dark:from-dark-background
                "
            />

            {/* BOTTOM TRANSITION */}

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