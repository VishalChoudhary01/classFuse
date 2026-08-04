"use client";

import { useRef } from "react";

import {
    motion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

/* =============================================================
   DEMO DATA
============================================================= */

const INPUT_CLASSES = [
    "px-5",
    "dark:bg-zinc-950",
    "items-center",
    "rounded-xl",
    "flex",
    "dark:border-zinc-800",
    "bg-white",
    "justify-between",
    "py-3",
    "border-zinc-200",
    "gap-4",
    "border",
    "px-5",
    "flex",
    "gap-4",
];

const DEDUPED_CLASSES = [...new Set(INPUT_CLASSES)];

const ORDERED_CLASSES = [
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

const INPUT_STRING = INPUT_CLASSES.join(" ");
const DEDUPED_STRING = DEDUPED_CLASSES.join(" ");
const ORDERED_STRING = ORDERED_CLASSES.join(" ");

/* =============================================================
   SECTION
============================================================= */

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
       STORY COPY
    ========================================================= */

    const storyOneOpacity = useTransform(
        progress,
        [0, 0.14, 0.22],
        [1, 1, 0]
    );

    const storyTwoOpacity = useTransform(
        progress,
        [0.18, 0.27, 0.39, 0.47],
        [0, 1, 1, 0]
    );

    const storyThreeOpacity = useTransform(
        progress,
        [0.43, 0.52, 0.64, 0.72],
        [0, 1, 1, 0]
    );

    const storyFourOpacity = useTransform(
        progress,
        [0.68, 0.79],
        [0, 1]
    );

    /* =========================================================
       STATE 01 — MULTILINE
    ========================================================= */

    const multilineOpacity = useTransform(
        progress,
        [0, 0.27, 0.36],
        [1, 1, 0]
    );

    const multilineBlur = useTransform(
        progress,
        [0.27, 0.36],
        ["blur(0px)", "blur(7px)"]
    );

    /* =========================================================
       STATE 02 — CLEAN
    ========================================================= */

    const cleanOpacity = useTransform(
        progress,
        [0.29, 0.38, 0.48, 0.56],
        [0, 1, 1, 0]
    );

    const cleanY = useTransform(
        progress,
        [0.29, 0.38],
        [14, 0]
    );

    const cleanBlur = useTransform(
        progress,
        [0.29, 0.38, 0.51, 0.56],
        [
            "blur(7px)",
            "blur(0px)",
            "blur(0px)",
            "blur(6px)",
        ]
    );

    /* =========================================================
       STATE 03 — DEDUPE
    ========================================================= */

    const dedupeOpacity = useTransform(
        progress,
        [0.52, 0.60, 0.70, 0.77],
        [0, 1, 1, 0]
    );

    const dedupeY = useTransform(
        progress,
        [0.52, 0.60],
        [14, 0]
    );

    const dedupeBlur = useTransform(
        progress,
        [0.52, 0.60, 0.72, 0.77],
        [
            "blur(7px)",
            "blur(0px)",
            "blur(0px)",
            "blur(6px)",
        ]
    );

    /* =========================================================
       STATE 04 — ORDER
    ========================================================= */

    const orderingOpacity = useTransform(
        progress,
        [0.73, 0.82],
        [0, 1]
    );

    const orderingY = useTransform(
        progress,
        [0.73, 0.82],
        [14, 0]
    );

    const orderingBlur = useTransform(
        progress,
        [0.73, 0.82],
        ["blur(7px)", "blur(0px)"]
    );

    /* =========================================================
       SUCCESS
    ========================================================= */

    const successOpacity = useTransform(
        progress,
        [0.90, 0.96],
        [0, 1]
    );

    const successY = useTransform(
        progress,
        [0.90, 0.96],
        [8, 0]
    );

    return (
        <section
            ref={sectionRef}
            id="how-it-works"
            className="
                relative
                h-[360svh]

                bg-background
                dark:bg-dark-background
            "
        >
            {/* =================================================
                STICKY VIEWPORT
            ================================================= */}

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
                        relative
                        z-10

                        mx-auto

                        grid
                        min-h-svh
                        w-full
                        max-w-[1600px]

                        grid-cols-1
                        content-center

                        gap-5

                        px-5
                        py-6

                        sm:gap-8
                        sm:px-8
                        sm:py-10

                        lg:grid-cols-[0.75fr_1.25fr]
                        lg:items-center
                        lg:gap-16
                        lg:px-10
                        lg:py-16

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

                            min-h-[230px]

                            sm:min-h-[270px]

                            lg:min-h-[340px]
                        "
                    >
                        {/* EYEBROW */}

                        <div
                            className="
                                mb-5

                                flex
                                items-center
                                gap-3

                                font-mono
                                text-[9px]
                                font-semibold
                                uppercase
                                tracking-[0.16em]

                                text-foreground-muted
                                dark:text-dark-foreground-subtle

                                sm:mb-7
                                sm:text-[10px]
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

                        {/* =============================================
                            STORY 01
                        ============================================= */}

                        <motion.div
                            style={{
                                opacity: storyOneOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-8

                                sm:top-10
                            "
                        >
                            <StoryHeading>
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
                            </StoryHeading>

                            <StoryParagraph>
                                AI coding tools and generated
                                components often leave Tailwind
                                utilities spread across multiple
                                lines, tabs, and spaces.
                            </StoryParagraph>
                        </motion.div>

                        {/* =============================================
                            STORY 02
                        ============================================= */}

                        <motion.div
                            style={{
                                opacity: storyTwoOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-8

                                sm:top-10
                            "
                        >
                            <StoryHeading>
                                First, clean

                                <span className="block">
                                    the whitespace.
                                </span>
                            </StoryHeading>

                            <StoryParagraph>
                                ClassFuse collapses line breaks,
                                tabs, and extra spaces into one
                                clean class string while preserving
                                your utilities.
                            </StoryParagraph>
                        </motion.div>

                        {/* =============================================
                            STORY 03
                        ============================================= */}

                        <motion.div
                            style={{
                                opacity: storyThreeOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-8

                                sm:top-10
                            "
                        >
                            <StoryHeading>
                                Remove repeats.

                                <span
                                    className="
                                        relative

                                        mt-1
                                        block
                                        w-fit
                                    "
                                >
                                    Keep the intent.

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
                            </StoryHeading>

                            <StoryParagraph className="mt-6 sm:mt-7">
                                ClassFuse detects repeated utilities
                                and removes the extra copies,
                                leaving one clean instance of each
                                repeated class.
                            </StoryParagraph>
                        </motion.div>

                        {/* =============================================
                            STORY 04
                        ============================================= */}

                        <motion.div
                            style={{
                                opacity: storyFourOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-8

                                sm:top-10
                            "
                        >
                            <StoryHeading>
                                Then order it

                                <span
                                    className="
                                        mt-1
                                        block

                                        text-foreground-muted
                                        dark:text-dark-foreground-muted
                                    "
                                >
                                    like Tailwind.
                                </span>
                            </StoryHeading>

                            <StoryParagraph>
                                Your deduplicated utilities are
                                arranged into a predictable
                                Tailwind-style sequence, ready to
                                copy back into your component.
                            </StoryParagraph>
                        </motion.div>
                    </div>

                    {/* =================================================
                        RIGHT — TRANSFORMATION
                    ================================================= */}

                    <div
                        className="
                            relative

                            flex
                            min-h-[380px]
                            items-center

                            sm:min-h-[500px]

                            lg:min-h-[620px]
                        "
                    >
                        <div className="relative w-full">
                            {/* =========================================
                                WORKFLOW LABEL
                            ========================================= */}

                            <div
                                className="
                                    mb-4

                                    flex
                                    items-center
                                    justify-between

                                    sm:mb-6
                                "
                            >
                                <div
                                    className="
                                        flex
                                        items-center
                                        gap-2.5

                                        font-mono
                                        text-[9px]
                                        font-medium
                                        uppercase
                                        tracking-[0.12em]

                                        text-foreground-muted
                                        dark:text-dark-foreground-subtle

                                        sm:text-[10px]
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

                                    Tailwind workflow
                                </div>

                                <ScrollProgress
                                    progress={progress}
                                />
                            </div>

                            {/* =========================================
                                WORKSPACE
                            ========================================= */}

                            <div
                                className="
                                    relative

                                    min-h-[350px]

                                    overflow-hidden

                                    rounded-[18px]

                                    border
                                    border-[#DCE2D8]

                                    bg-[#F0F3ED]

                                    shadow-[0_20px_70px_rgba(24,33,22,0.07),inset_0_1px_0_rgba(255,255,255,0.9)]

                                    dark:border-dark-border
                                    dark:bg-dark-editor
                                    dark:shadow-none

                                    sm:min-h-[440px]
                                    sm:rounded-[20px]

                                    lg:min-h-[500px]
                                "
                            >
                                {/* GRID */}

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

                                {/* AMBIENT GLOW */}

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

                                {/* =====================================
                                    TOP BAR
                                ===================================== */}

                                <div
                                    className="
                                        relative
                                        z-20

                                        flex
                                        h-10
                                        items-center
                                        justify-between

                                        border-b
                                        border-[#DCE2D8]

                                        bg-[#F6F8F4]/90

                                        px-3

                                        backdrop-blur-sm

                                        dark:border-dark-border
                                        dark:bg-dark-surface-subtle

                                        sm:h-11
                                        sm:px-4
                                    "
                                >
                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-2.5

                                            sm:gap-3
                                        "
                                    >
                                        <div
                                            aria-hidden="true"
                                            className="
                                                flex
                                                items-center
                                                gap-1.5
                                            "
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#BCC5B8] dark:bg-white/15" />
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#BCC5B8] dark:bg-white/15" />
                                            <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
                                        </div>

                                        <span
                                            className="
                                                font-mono
                                                text-[9px]
                                                font-medium

                                                text-[#6B7567]
                                                dark:text-dark-foreground-subtle

                                                sm:text-[10px]
                                            "
                                        >
                                            className
                                        </span>
                                    </div>

                                    <WorkflowStatus
                                        progress={progress}
                                    />
                                </div>

                                {/* =====================================
                                    STATE 01 — MULTILINE
                                ===================================== */}

                                <motion.div
                                    style={{
                                        opacity: multilineOpacity,
                                        filter: multilineBlur,
                                    }}
                                    className="
                                        absolute
                                        inset-x-0
                                        top-10
                                        bottom-0

                                        p-4

                                        sm:top-11
                                        sm:p-8
                                    "
                                >
                                    <div
                                        className="
                                            mb-4

                                            font-mono
                                            text-[8px]
                                            font-semibold
                                            uppercase
                                            tracking-[0.14em]

                                            text-[#8A6400]
                                            dark:text-brand-yellow

                                            sm:mb-5
                                            sm:text-[9px]
                                        "
                                    >
                                        Multiline input
                                    </div>

                                    {INPUT_CLASSES.map(
                                        (className, index) => (
                                            <ScatteredClass
                                                key={`${className}-${index}`}
                                                className={className}
                                                index={index}
                                                progress={progress}
                                            />
                                        )
                                    )}
                                </motion.div>

                                {/* =====================================
                                    STATE 02 — CLEAN
                                ===================================== */}

                                <motion.div
                                    style={{
                                        opacity: cleanOpacity,
                                        y: cleanY,
                                        filter: cleanBlur,
                                    }}
                                    className="
                                        absolute

                                        inset-x-4
                                        top-1/2

                                        -translate-y-1/2

                                        sm:inset-x-8
                                    "
                                >
                                    <ResultLabel>
                                        Whitespace normalized
                                    </ResultLabel>

                                    <div className="mt-4 sm:mt-5">
                                        <ResultSurface
                                            value={INPUT_STRING}
                                        />
                                    </div>

                                    <div
                                        className="
                                            mt-3

                                            flex
                                            flex-wrap
                                            items-center

                                            gap-x-4
                                            gap-y-2

                                            sm:mt-4
                                            sm:gap-x-5
                                        "
                                    >
                                        <ResultCheck>
                                            line breaks removed
                                        </ResultCheck>

                                        <ResultCheck>
                                            extra spaces removed
                                        </ResultCheck>

                                        <ResultCheck>
                                            order preserved
                                        </ResultCheck>
                                    </div>
                                </motion.div>

                                {/* =====================================
                                    STATE 03 — DEDUPE
                                ===================================== */}

                                <motion.div
                                    style={{
                                        opacity: dedupeOpacity,
                                        y: dedupeY,
                                        filter: dedupeBlur,
                                    }}
                                    className="
                                        absolute

                                        inset-x-4
                                        top-1/2

                                        -translate-y-1/2

                                        sm:inset-x-8
                                    "
                                >
                                    <div
                                        className="
                                            mb-3

                                            flex
                                            items-center
                                            justify-between
                                            gap-4

                                            sm:mb-5
                                        "
                                    >
                                        <ResultLabel>
                                            Duplicates detected
                                        </ResultLabel>

                                        <span
                                            className="
                                                hidden

                                                font-mono
                                                text-[9px]
                                                font-medium

                                                text-foreground-subtle
                                                dark:text-dark-foreground-subtle

                                                sm:block
                                            "
                                        >
                                            {INPUT_CLASSES.length -
                                                DEDUPED_CLASSES.length}{" "}
                                            removed
                                        </span>
                                    </div>

                                    <DuplicateSurface />

                                    <div
                                        className="
                                            my-3

                                            flex
                                            items-center
                                            gap-3

                                            sm:my-5
                                        "
                                    >
                                        <div className="h-px flex-1 bg-border dark:bg-dark-border" />

                                        <TransformArrow />

                                        <div className="h-px flex-1 bg-border dark:bg-dark-border" />
                                    </div>

                                    <div
                                        className="
                                            mb-2

                                            flex
                                            items-center
                                            justify-between

                                            sm:mb-3
                                        "
                                    >
                                        <span
                                            className="
                                                font-mono
                                                text-[8px]
                                                font-semibold
                                                uppercase
                                                tracking-[0.12em]

                                                text-[#347629]
                                                dark:text-brand-green
                                            "
                                        >
                                            Unique utilities
                                        </span>

                                        <span
                                            className="
                                                font-mono
                                                text-[8px]

                                                text-foreground-subtle
                                                dark:text-dark-foreground-subtle
                                            "
                                        >
                                            {DEDUPED_CLASSES.length} remain
                                        </span>
                                    </div>

                                    <ResultSurface
                                        value={DEDUPED_STRING}
                                        success
                                    />

                                    <div
                                        className="
                                            mt-3

                                            flex
                                            flex-wrap
                                            items-center

                                            gap-x-4
                                            gap-y-2

                                            sm:mt-4
                                            sm:gap-x-5
                                        "
                                    >
                                        <ResultCheck>
                                            duplicates removed
                                        </ResultCheck>

                                        <ResultCheck>
                                            first occurrence kept
                                        </ResultCheck>

                                        <ResultCheck>
                                            syntax preserved
                                        </ResultCheck>
                                    </div>
                                </motion.div>

                                {/* =====================================
                                    STATE 04 — TAILWIND ORDER

                                    Mobile:
                                    deliberately anchored below the
                                    top bar instead of vertical centering.
                                    This prevents the Tailwind Order
                                    heading from being clipped.
                                ===================================== */}

                                <motion.div
                                    style={{
                                        opacity: orderingOpacity,
                                        y: orderingY,
                                        filter: orderingBlur,
                                    }}
                                    className="
                                        absolute

                                        inset-x-4
                                        top-[58px]

                                        sm:inset-x-8
                                        sm:top-1/2
                                        sm:-translate-y-1/2
                                    "
                                >
                                    {/* TAILWIND ORDER HEADING */}

                                    <div
                                        className="
                                            mb-3

                                            flex
                                            items-center
                                            justify-between
                                            gap-3

                                            sm:mb-5
                                            sm:gap-4
                                        "
                                    >
                                        <ResultLabel>
                                            Tailwind order
                                        </ResultLabel>

                                        <span
                                            className="
                                                hidden

                                                font-mono
                                                text-[9px]
                                                font-medium

                                                text-foreground-subtle
                                                dark:text-dark-foreground-subtle

                                                sm:block
                                            "
                                        >
                                            {ORDERED_CLASSES.length} utilities
                                        </span>
                                    </div>

                                    {/* BEFORE */}

                                    <div
                                        className="
                                            mb-2

                                            flex
                                            items-center
                                            justify-between

                                            sm:mb-3
                                        "
                                    >
                                        <span
                                            className="
                                                font-mono
                                                text-[8px]
                                                font-semibold
                                                uppercase
                                                tracking-[0.12em]

                                                text-foreground-subtle
                                                dark:text-dark-foreground-subtle
                                            "
                                        >
                                            Before
                                        </span>

                                        <span
                                            className="
                                                font-mono
                                                text-[8px]

                                                text-foreground-subtle
                                                dark:text-dark-foreground-subtle
                                            "
                                        >
                                            deduplicated
                                        </span>
                                    </div>

                                    <ResultSurface
                                        value={DEDUPED_STRING}
                                        muted
                                    />

                                    {/* DIVIDER */}

                                    <div
                                        className="
                                            my-3

                                            flex
                                            items-center
                                            gap-3

                                            sm:my-5
                                        "
                                    >
                                        <div
                                            className="
                                                h-px
                                                flex-1

                                                bg-border
                                                dark:bg-dark-border
                                            "
                                        />

                                        <TransformArrow />

                                        <div
                                            className="
                                                h-px
                                                flex-1

                                                bg-border
                                                dark:bg-dark-border
                                            "
                                        />
                                    </div>

                                    {/* OUTPUT */}

                                    <div
                                        className="
                                            mb-2

                                            flex
                                            items-center
                                            justify-between

                                            sm:mb-3
                                        "
                                    >
                                        <span
                                            className="
                                                font-mono
                                                text-[8px]
                                                font-semibold
                                                uppercase
                                                tracking-[0.12em]

                                                text-[#347629]
                                                dark:text-brand-green
                                            "
                                        >
                                            ClassFuse output
                                        </span>

                                        <span
                                            className="
                                                flex
                                                items-center
                                                gap-1.5

                                                font-mono
                                                text-[8px]
                                                font-medium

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

                                            ordered
                                        </span>
                                    </div>

                                    <ResultSurface
                                        value={ORDERED_STRING}
                                        success
                                    />

                                    <div
                                        className="
                                            mt-3

                                            flex
                                            flex-wrap
                                            items-center

                                            gap-x-3
                                            gap-y-1.5

                                            sm:mt-4
                                            sm:gap-x-5
                                            sm:gap-y-2
                                        "
                                    >
                                        <ResultCheck>
                                            duplicates removed
                                        </ResultCheck>

                                        <ResultCheck>
                                            Tailwind ordered
                                        </ResultCheck>

                                        <ResultCheck>
                                            syntax preserved
                                        </ResultCheck>
                                    </div>
                                </motion.div>

                                {/* =====================================
                                    READY TO COPY
                                ===================================== */}

                                <motion.div
                                    style={{
                                        opacity: successOpacity,
                                        y: successY,
                                    }}
                                    className="
                                        absolute

                                        bottom-3
                                        right-3

                                        z-30

                                        flex
                                        items-center
                                        gap-2

                                        rounded-md

                                        border
                                        border-[#61A94A]/30

                                        bg-[#E0E9DC]/90

                                        px-2
                                        py-1.5

                                        font-mono
                                        text-[8px]
                                        font-semibold

                                        text-[#347629]

                                        shadow-sm
                                        backdrop-blur-md

                                        dark:border-brand-green/20
                                        dark:bg-brand-green/[0.07]
                                        dark:text-brand-green
                                        dark:shadow-none

                                        sm:bottom-5
                                        sm:right-5
                                        sm:px-2.5
                                        sm:text-[10px]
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

                                {/* INNER HIGHLIGHT */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        pointer-events-none

                                        absolute
                                        inset-[1px]

                                        rounded-[17px]

                                        ring-1
                                        ring-white/55

                                        dark:ring-white/[0.02]

                                        sm:rounded-[19px]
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
   STORY COMPONENTS
============================================================= */

function StoryHeading({ children }) {
    return (
        <h2
            className="
                max-w-[520px]

                text-[30px]
                font-semibold
                leading-[1.02]
                tracking-[-0.045em]

                text-foreground
                dark:text-dark-foreground

                sm:text-[44px]

                lg:text-[48px]
            "
        >
            {children}
        </h2>
    );
}

function StoryParagraph({
    children,
    className = "",
}) {
    return (
        <p
            className={`
                mt-5
                max-w-[450px]

                text-[12px]
                leading-6

                text-foreground-muted
                dark:text-dark-foreground-muted

                sm:mt-6
                sm:text-[15px]
                sm:leading-7

                ${className}
            `}
        >
            {children}
        </p>
    );
}

/* =============================================================
   TRANSFORM ARROW
============================================================= */

function TransformArrow() {
    return (
        <div
            className="
                flex
                h-6
                w-6

                shrink-0

                items-center
                justify-center

                rounded-full

                border
                border-brand-lime/20

                bg-brand-lime/[0.06]

                font-mono
                text-[12px]

                text-[#557E13]
                dark:text-brand-lime

                sm:h-7
                sm:w-7
                sm:text-[13px]
            "
        >
            ↓
        </div>
    );
}

/* =============================================================
   SCATTERED INPUT CLASS
============================================================= */

function ScatteredClass({
    className,
    index,
    progress,
}) {
    const initialY = index * 26;

    const y = useTransform(
        progress,
        [0.05, 0.38],
        [initialY, initialY - 4]
    );

    const xOffsets = [
        8,
        62,
        28,
        78,
        4,
        48,
        18,
        88,
        34,
        68,
        14,
        54,
    ];

    const x = useTransform(
        progress,
        [0.05, 0.38],
        [
            xOffsets[index] ?? 0,
            (xOffsets[index] ?? 0) * 0.7,
        ]
    );

    const opacity = useTransform(
        progress,
        [0, 0.08],
        [0.65, 1]
    );

    const lightColors = [
        "#9A6B00",
        "#557E13",
        "#347629",
        "#667D00",
        "#A66C00",
        "#2D7025",
        "#557E13",
        "#347629",
        "#9A6B00",
        "#667D00",
        "#317A27",
        "#A66C00",
    ];

    return (
        <motion.div
            style={{
                x,
                y,
                opacity,
            }}
            className="
                absolute
                left-4
                top-[58px]

                font-mono
                text-[10px]
                font-semibold
                tracking-[-0.015em]

                sm:left-8
                sm:top-[70px]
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
   WORKFLOW STATUS
============================================================= */

function WorkflowStatus({ progress }) {
    const inputOpacity = useTransform(
        progress,
        [0, 0.20, 0.29],
        [1, 1, 0]
    );

    const cleanOpacity = useTransform(
        progress,
        [0.25, 0.34, 0.47, 0.55],
        [0, 1, 1, 0]
    );

    const dedupeOpacity = useTransform(
        progress,
        [0.51, 0.59, 0.69, 0.76],
        [0, 1, 1, 0]
    );

    const orderingOpacity = useTransform(
        progress,
        [0.72, 0.81, 0.90, 0.95],
        [0, 1, 1, 0]
    );

    const readyOpacity = useTransform(
        progress,
        [0.92, 0.98],
        [0, 1]
    );

    const base = `
        absolute
        right-3

        flex
        items-center
        gap-1.5

        font-mono
        text-[8px]
        font-semibold
        uppercase
        tracking-[0.08em]

        sm:right-4
        sm:text-[9px]
    `;

    return (
        <>
            <motion.span
                style={{
                    opacity: inputOpacity,
                }}
                className={`
                    ${base}

                    text-foreground-subtle
                    dark:text-dark-foreground-subtle
                `}
            >
                multiline
            </motion.span>

            <motion.span
                style={{
                    opacity: cleanOpacity,
                }}
                className={`
                    ${base}

                    text-[#557E13]
                    dark:text-brand-lime
                `}
            >
                <StatusDot />
                clean
            </motion.span>

            <motion.span
                style={{
                    opacity: dedupeOpacity,
                }}
                className={`
                    ${base}

                    text-[#557E13]
                    dark:text-brand-lime
                `}
            >
                <StatusDot />
                dedupe
            </motion.span>

            <motion.span
                style={{
                    opacity: orderingOpacity,
                }}
                className={`
                    ${base}

                    text-[#557E13]
                    dark:text-brand-lime
                `}
            >
                <StatusDot />
                ordering
            </motion.span>

            <motion.span
                style={{
                    opacity: readyOpacity,
                }}
                className={`
                    ${base}

                    text-[#347629]
                    dark:text-brand-green
                `}
            >
                <StatusDot />
                ready
            </motion.span>
        </>
    );
}

function StatusDot() {
    return (
        <span
            className="
                h-1
                w-1

                rounded-full

                bg-current
            "
        />
    );
}

/* =============================================================
   DUPLICATE SURFACE
============================================================= */

function DuplicateSurface() {
    const seen = new Set();

    return (
        <div
            className="
                relative

                overflow-hidden

                rounded-lg

                border
                border-[#D8DFD4]

                bg-[#E8ECE5]/90

                px-3
                py-2.5

                shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]

                dark:border-white/[0.06]
                dark:bg-black/20
                dark:shadow-none

                sm:px-4
                sm:py-3
            "
        >
            <div
                className="
                    classfuse-scrollbar

                    overflow-x-auto
                    overflow-y-hidden

                    pb-1

                    font-mono
                    text-[10px]
                    font-medium
                    leading-6

                    sm:text-[12px]
                    sm:leading-7
                "
            >
                <div
                    className="
                        flex
                        w-max
                        items-center
                        gap-2

                        whitespace-nowrap
                    "
                >
                    {INPUT_CLASSES.map(
                        (utility, index) => {
                            const duplicate =
                                seen.has(utility);

                            seen.add(utility);

                            return (
                                <span
                                    key={`${utility}-${index}`}
                                    className={
                                        duplicate
                                            ? "relative text-[#9A5A50] opacity-55 dark:text-[#D98A7E]"
                                            : "text-[#455141] dark:text-dark-foreground"
                                    }
                                >
                                    {utility}

                                    {duplicate && (
                                        <>
                                            <span
                                                aria-hidden="true"
                                                className="
                                                    absolute
                                                    left-0
                                                    top-1/2

                                                    h-px
                                                    w-full

                                                    -translate-y-1/2

                                                    bg-current
                                                "
                                            />

                                            <span
                                                className="
                                                    ml-1

                                                    align-middle

                                                    text-[7px]
                                                    font-semibold
                                                    uppercase
                                                    tracking-[0.08em]
                                                "
                                            >
                                                duplicate
                                            </span>
                                        </>
                                    )}
                                </span>
                            );
                        }
                    )}
                </div>
            </div>
        </div>
    );
}

/* =============================================================
   RESULT LABEL
============================================================= */

function ResultLabel({ children }) {
    return (
        <div
            className="
                flex
                items-center
                gap-2

                font-mono
                text-[8px]
                font-semibold
                uppercase
                tracking-[0.14em]

                text-[#347629]
                dark:text-brand-green

                sm:text-[9px]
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

            {children}
        </div>
    );
}

/* =============================================================
   RESULT SURFACE
============================================================= */

function ResultSurface({
    value,
    muted = false,
    success = false,
}) {
    return (
        <div
            className={`
                relative

                overflow-hidden

                rounded-lg

                border

                px-3
                pt-2

                sm:px-4
                sm:pt-3

                ${success
                    ? `
                            border-[#B9D8AF]
                            bg-[#E7EFE3]/90

                            dark:border-brand-green/15
                            dark:bg-brand-green/[0.045]
                        `
                    : `
                            border-[#D8DFD4]
                            bg-[#E8ECE5]/90

                            dark:border-white/[0.06]
                            dark:bg-black/20
                        `
                }

                ${muted
                    ? "opacity-65"
                    : "opacity-100"
                }

                shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]

                dark:shadow-none
            `}
        >
            <div
                className="
                    classfuse-scrollbar

                    overflow-x-auto
                    overflow-y-hidden

                    pb-2

                    font-mono
                    text-[10px]
                    font-medium
                    leading-6

                    text-[#455141]
                    dark:text-dark-foreground

                    sm:pb-3
                    sm:text-[12px]
                    sm:leading-7
                "
            >
                <div
                    className="
                        w-max
                        whitespace-nowrap
                    "
                >
                    {value}
                </div>
            </div>

            {/* RIGHT FADE */}

            <div
                aria-hidden="true"
                className={`
                    pointer-events-none

                    absolute
                    inset-y-0
                    right-0

                    w-10

                    bg-gradient-to-l

                    sm:w-12

                    ${success
                        ? `
                                from-[#E7EFE3]
                                dark:from-[#101610]
                            `
                        : `
                                from-[#E8ECE5]
                                dark:from-[#111311]
                            `
                    }

                    to-transparent
                `}
            />

            {success && (
                <div
                    aria-hidden="true"
                    className="
                        absolute
                        inset-x-0
                        bottom-0

                        h-px

                        bg-brand-gradient

                        opacity-70
                    "
                />
            )}
        </div>
    );
}

/* =============================================================
   RESULT CHECK
============================================================= */

function ResultCheck({ children }) {
    return (
        <span
            className="
                flex
                items-center
                gap-1.5

                font-mono
                text-[7px]
                font-medium

                text-foreground-subtle
                dark:text-dark-foreground-subtle

                sm:text-[8px]
            "
        >
            <span
                className="
                    flex
                    h-3
                    w-3

                    shrink-0

                    items-center
                    justify-center

                    rounded-full

                    bg-brand-green/10

                    text-[7px]

                    text-[#347629]
                    dark:text-brand-green

                    sm:h-3.5
                    sm:w-3.5
                    sm:text-[8px]
                "
            >
                ✓
            </span>

            {children}
        </span>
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
                    w-14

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
        ["15%", "68%"]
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

            {/* WARM GLOW */}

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

            {/* DECORATIVE CODE MARK */}

            <div
                className="
                    absolute
                    -right-[3%]
                    top-[16%]

                    select-none

                    font-mono
                    text-[220px]
                    font-semibold
                    leading-none

                    text-brand-lime/[0.018]

                    dark:text-brand-lime/[0.012]

                    lg:text-[360px]
                "
            >
                &lt;/&gt;
            </div>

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