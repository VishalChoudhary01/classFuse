"use client";

import { useRef } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
} from "motion/react";

import StoryParagraph from "./aboutSection/StoryParagraph";
import StoryHeading from "./aboutSection/StoryHeading";
import TransformArrow from "./aboutSection/TransformArrow";
import ScatteredClass from "./aboutSection/ScatteredClass";
import SectionBackground from "./aboutSection/SectionBackground";
import ResultSurface from "./aboutSection/ResultSurface";
import WorkflowStatus from "./aboutSection/WorkflowStatus";
import ResultCheck from "./aboutSection/ResultCheck";
import DuplicateSurface from "./aboutSection/DuplicateSurface";
import ResultLabel from "./aboutSection/ResultLabel";
import ScrollProgress from "./aboutSection/ScrollProgress";

import SectionTitle from "../../presentation/SectionTitle";

import { INPUT_CLASSES } from "@/app/constants/howItWork";


/* ============================================================
   DATA
============================================================ */

const DEDUPED_CLASSES = [
    ...new Set(INPUT_CLASSES),
];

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

const DEDUPED_STRING =
    DEDUPED_CLASSES.join(" ");

const ORDERED_STRING =
    ORDERED_CLASSES.join(" ");


/* ============================================================
   MAIN SECTION
============================================================ */

export default function ScrollTransformation() {
    const sectionRef = useRef(null);

    /* =========================================================
       SCROLL PROGRESS

       420svh gives the four processing stages enough room.
    ========================================================= */

    const {
        scrollYProgress,
    } = useScroll({
        target: sectionRef,
        offset: [
            "start start",
            "end end",
        ],
    });

    const progress = useSpring(
        scrollYProgress,
        {
            stiffness: 95,
            damping: 26,
            mass: 0.35,
        }
    );


    /* =========================================================
       STORY TIMING
    ========================================================= */

    /* STATE 01 — MULTILINE */

    const storyOneOpacity =
        useTransform(
            progress,
            [0, 0.13, 0.22],
            [1, 1, 0]
        );


    /* STATE 02 — CLEAN */

    const storyTwoOpacity =
        useTransform(
            progress,
            [0.18, 0.28, 0.40, 0.48],
            [0, 1, 1, 0]
        );


    /* STATE 03 — DEDUPE */

    const storyThreeOpacity =
        useTransform(
            progress,
            [0.43, 0.53, 0.65, 0.73],
            [0, 1, 1, 0]
        );


    /* STATE 04 — TAILWIND ORDER */

    const storyFourOpacity =
        useTransform(
            progress,
            [0.68, 0.79, 1],
            [0, 1, 1]
        );


    /* =========================================================
       WORKSPACE STATE 01
       MULTILINE
    ========================================================= */

    const multilineOpacity =
        useTransform(
            progress,
            [0, 0.18, 0.27],
            [1, 1, 0]
        );

    const multilineBlur =
        useTransform(
            progress,
            [0.18, 0.27],
            [
                "blur(0px)",
                "blur(7px)",
            ]
        );

    const multilineY =
        useTransform(
            progress,
            [0, 0.18],
            [0, 0]
        );


    /* =========================================================
       WORKSPACE STATE 02
       CLEAN
    ========================================================= */

    const cleanOpacity =
        useTransform(
            progress,
            [0.20, 0.30, 0.43, 0.51],
            [0, 1, 1, 0]
        );

    const cleanY =
        useTransform(
            progress,
            [0.20, 0.30],
            [18, 0]
        );

    const cleanBlur =
        useTransform(
            progress,
            [0.20, 0.30, 0.43, 0.51],
            [
                "blur(7px)",
                "blur(0px)",
                "blur(0px)",
                "blur(7px)",
            ]
        );


    /* =========================================================
       WORKSPACE STATE 03
       DEDUPE
    ========================================================= */

    const dedupeOpacity =
        useTransform(
            progress,
            [0.45, 0.55, 0.68, 0.76],
            [0, 1, 1, 0]
        );

    const dedupeY =
        useTransform(
            progress,
            [0.45, 0.55],
            [18, 0]
        );

    const dedupeBlur =
        useTransform(
            progress,
            [0.45, 0.55, 0.68, 0.76],
            [
                "blur(7px)",
                "blur(0px)",
                "blur(0px)",
                "blur(7px)",
            ]
        );


    /* =========================================================
       WORKSPACE STATE 04
       TAILWIND ORDER
    ========================================================= */

    const orderingOpacity =
        useTransform(
            progress,
            [0.70, 0.80, 1],
            [0, 1, 1]
        );

    const orderingY =
        useTransform(
            progress,
            [0.70, 0.80],
            [18, 0]
        );

    const orderingBlur =
        useTransform(
            progress,
            [0.70, 0.80],
            [
                "blur(7px)",
                "blur(0px)",
            ]
        );


    /* =========================================================
       READY STATE
    ========================================================= */

    const readyOpacity =
        useTransform(
            progress,
            [0.92, 0.985],
            [0, 1]
        );

    const readyY =
        useTransform(
            progress,
            [0.92, 0.985],
            [10, 0]
        );


    /* =========================================================
       RENDER
    ========================================================= */

    return (
        <section
            ref={sectionRef}
            id="how-it-works"
            className="
                relative
                h-[420svh]

                bg-background
                dark:bg-dark-background
            "
        >
            {/* =====================================================
                STICKY VIEWPORT
            ===================================================== */}

            <div
                className="
                    sticky
                    md:top-0
                    top-3

                    flex
                    min-h-svh
                    w-full

                    overflow-hidden
                "
            >
                {/* =================================================
                    BACKGROUND
                ================================================= */}

                <SectionBackground
                    progress={progress}
                />

                {/* =================================================
                    CONTENT GRID
                ================================================= */}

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
                        items-center

                        gap-6

                        px-5
                        py-8

                        sm:gap-10
                        sm:px-8
                        sm:py-12

                        lg:grid-cols-[0.72fr_1.28fr]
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

                            min-h-[255px]

                            sm:min-h-[290px]
                            lg:min-h-[350px]
                        "
                    >
                        <SectionTitle
                            titleNum="01"
                            title="How it Works"
                        />

                        {/* STORY 01 */}

                        <motion.div
                            style={{
                                opacity:
                                    storyOneOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-9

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


                        {/* STORY 02 */}

                        <motion.div
                            style={{
                                opacity:
                                    storyTwoOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-9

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


                        {/* STORY 03 */}

                        <motion.div
                            style={{
                                opacity:
                                    storyThreeOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-9

                                sm:top-10
                            "
                        >
                            <StoryHeading>
                                Remove repeats.

                                <span className="mt-1 block w-fit">
                                    Keep the intent.
                                </span>
                            </StoryHeading>

                            <StoryParagraph className="mt-6">
                                Remove repeated utilities without
                                rewriting the rest of the component.
                                Keep the className you intended —
                                just without the unnecessary copies.
                            </StoryParagraph>
                        </motion.div>


                        {/* STORY 04 */}

                        <motion.div
                            style={{
                                opacity:
                                    storyFourOpacity,
                            }}
                            className="
                                absolute
                                left-0
                                top-9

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
                        RIGHT — WORKSPACE
                    ================================================= */}

                    <div
                        className="
                            relative
                            flex

                            min-h-[390px]
                            items-center

                            sm:min-h-[500px]
                            lg:min-h-[610px]
                        "
                    >
                        <div className="relative w-full">

                            {/* =================================================
                                WORKFLOW LABEL
                            ================================================= */}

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

                                        text-editor-text-muted
                                        dark:text-dark-editor-text-muted

                                        sm:text-[10px]
                                    "
                                >
                                    <span
                                        className="
                                            h-1.5
                                            w-1.5
                                            shrink-0

                                            rounded-full

                                            bg-editor-code-gold
                                            dark:bg-dark-editor-code-gold
                                        "
                                    />

                                    Tailwind workflow
                                </div>

                                <ScrollProgress
                                    progress={progress}
                                />
                            </div>


                            {/* =================================================
                                MAIN WORKSPACE
                            ================================================= */}

                            <div
                                className="
                                    relative

                                    min-h-[365px]

                                    overflow-hidden

                                    rounded-[18px]

                                    border
                                    border-editor-border

                                    bg-editor-surface

                                    shadow-[0_20px_70px_rgba(24,33,22,0.045),inset_0_1px_0_rgba(255,255,255,0.75)]

                                    dark:border-dark-editor-border
                                    dark:bg-dark-editor
                                    dark:shadow-none

                                    sm:min-h-[450px]
                                    sm:rounded-[20px]

                                    lg:min-h-[500px]
                                "
                            >
                                {/* =================================================
                                    GRID
                                ================================================= */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        pointer-events-none
                                        absolute
                                        inset-0

                                        opacity-[0.035]

                                        [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                                        [background-size:44px_44px]

                                        text-editor-text-muted

                                        dark:text-dark-editor-text
                                        dark:opacity-[0.025]
                                    "
                                />


                                {/* =================================================
                                    AMBIENT LIGHT
                                ================================================= */}

                                <div
                                    aria-hidden="true"
                                    className="
                                        pointer-events-none
                                        absolute

                                        left-[55%]
                                        top-[48%]

                                        h-[300px]
                                        w-[300px]

                                        -translate-x-1/2
                                        -translate-y-1/2

                                        rounded-full

                                        bg-brand-lime/[0.035]

                                        blur-[105px]

                                        dark:bg-brand-lime/[0.022]

                                        sm:h-[420px]
                                        sm:w-[420px]
                                    "
                                />


                                {/* =================================================
                                    TOP BAR
                                ================================================= */}

                                <div
                                    className="
                                        relative
                                        z-20

                                        flex
                                        h-10
                                        items-center
                                        justify-between

                                        border-b
                                        border-black/[0.04]

                                        bg-editor/[0.76]

                                        px-3

                                        backdrop-blur-sm

                                        dark:border-white/[0.045]
                                        dark:bg-dark-surface-subtle/[0.78]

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

                                                    bg-editor-border

                                                    dark:bg-white/15
                                                "
                                            />

                                            <span
                                                className="
                                                    h-1.5
                                                    w-1.5

                                                    rounded-full

                                                    bg-editor-border

                                                    dark:bg-white/15
                                                "
                                            />

                                            <span
                                                className="
                                                    h-1.5
                                                    w-1.5

                                                    rounded-full

                                                    bg-brand-lime
                                                "
                                            />
                                        </div>

                                        <span
                                            className="
                                                font-mono
                                                text-[9px]
                                                font-medium

                                                text-editor-text-muted
                                                dark:text-dark-editor-text-muted

                                                sm:text-[10px]
                                            "
                                        >
                                            className
                                        </span>
                                    </div>

                                    <WorkflowStatus
                                        progress={
                                            progress
                                        }
                                    />
                                </div>


                                {/* =================================================
                                    STATE 01
                                    MULTILINE
                                ================================================= */}

                                <motion.div
                                    style={{
                                        opacity:
                                            multilineOpacity,

                                        filter:
                                            multilineBlur,

                                        y:
                                            multilineY,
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

                                            text-editor-code-gold
                                            dark:text-dark-editor-code-gold

                                            sm:mb-5
                                            sm:text-[9px]
                                        "
                                    >
                                        Multiline input
                                    </div>


                                    {/* =================================================
                                        REAL COMPONENT CONTEXT
                                    ================================================= */}

                                    <div
                                        className="
                                            relative
                                            overflow-hidden

                                            rounded-lg

                                            border
                                            border-editor-border

                                            bg-editor-surface-subtle

                                            dark:border-dark-editor-border
                                            dark:bg-dark-editor-surface-subtle
                                        "
                                    >
                                        {/* COMPONENT OPENING */}

                                        <div
                                            className="
                                                relative
                                                z-10

                                                flex
                                                flex-wrap
                                                items-center

                                                gap-1.5

                                                px-3
                                                pt-3

                                                font-mono
                                                text-[8px]

                                                text-editor-text-muted
                                                dark:text-dark-editor-text-muted

                                                sm:px-4
                                                sm:pt-4
                                                sm:text-[9px]
                                            "
                                        >
                                            <span>
                                                &lt;motion.div
                                            </span>

                                            <span
                                                className="
                                                    text-editor-code-lime
                                                    dark:text-dark-editor-code-lime
                                                "
                                            >
                                                className=
                                            </span>

                                            <span
                                                className="
                                                    text-editor-code-gold
                                                    dark:text-dark-editor-code-gold
                                                "
                                            >
                                                &quot;
                                            </span>
                                        </div>


                                        {/* SCATTERED CLASSES */}

                                        <div
                                            className="
                                                relative

                                                h-[300px]

                                                sm:h-[325px]
                                            "
                                        >
                                            {INPUT_CLASSES.map(
                                                (
                                                    className,
                                                    index
                                                ) => (
                                                    <ScatteredClass
                                                        key={`${className}-${index}`}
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
                                        </div>


                                        {/* MOTION PROPS */}

                                        <div
                                            className="
                                                relative
                                                z-10

                                                flex
                                                flex-col
                                                gap-1

                                                border-t
                                                border-editor-border

                                                px-3
                                                pb-3
                                                pt-2

                                                font-mono
                                                text-[8px]
                                                leading-5

                                                text-editor-text-muted

                                                dark:border-dark-editor-border
                                                dark:text-dark-editor-text-muted

                                                sm:px-4
                                                sm:pb-4
                                                sm:text-[9px]
                                            "
                                        >
                                            <span>
                                                &quot;
                                            </span>

                                            <span>
                                                initial=
                                                {"{{ opacity: 0 }}"}
                                            </span>

                                            <span>
                                                animate=
                                                {"{{ opacity: 1 }}"}
                                            </span>

                                            <span>
                                                transition=
                                                {"{{ duration: 0.4 }}"}
                                            </span>

                                            <span>
                                                &gt;
                                            </span>
                                        </div>
                                    </div>


                                    {/* CONTEXT NOTE */}

                                    <div
                                        className="
                                            mt-3

                                            flex
                                            items-center
                                            gap-2

                                            font-mono
                                            text-[7px]
                                            font-medium

                                            text-editor-text-muted

                                            dark:text-dark-editor-text-muted

                                            sm:mt-4
                                            sm:text-[8px]
                                        "
                                    >
                                        <span
                                            className="
                                                h-1
                                                w-1
                                                shrink-0

                                                rounded-full

                                                bg-current
                                            "
                                        />

                                        component props stay untouched
                                    </div>
                                </motion.div>


                                {/* =================================================
                                    STATE 02
                                    CLEAN
                                ================================================= */}

                                <motion.div
                                    style={{
                                        opacity:
                                            cleanOpacity,

                                        y:
                                            cleanY,

                                        filter:
                                            cleanBlur,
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

                                    {/* COMPONENT CONTEXT */}

                                    <div
                                        className="
                                            mt-4

                                            rounded-lg

                                            border
                                            border-editor-border

                                            bg-editor-surface-subtle

                                            px-3
                                            py-3

                                            font-mono
                                            text-[8px]

                                            text-editor-text-muted

                                            sm:px-4
                                            sm:py-4
                                            sm:text-[9px]

                                            dark:border-dark-editor-border
                                            dark:bg-dark-editor-surface-subtle
                                            dark:text-dark-editor-text-muted
                                        "
                                    >
                                        <div>
                                            &lt;motion.div
                                        </div>

                                        <div
                                            className="
                                                mt-2

                                                text-editor-code-gold
                                                dark:text-dark-editor-code-gold
                                            "
                                        >
                                            className=
                                        </div>

                                        <div
                                            className="
                                                mt-1
                                                break-all

                                                text-editor-text
                                                dark:text-dark-editor-text
                                            "
                                        >
                                            &quot;
                                            {
                                                INPUT_CLASSES.join(
                                                    " "
                                                )
                                            }
                                            &quot;
                                        </div>

                                        <div
                                            className="
                                                mt-2

                                                text-editor-text-muted

                                                dark:text-dark-editor-text-muted
                                            "
                                        >
                                            initial=
                                            {"{{ opacity: 0 }}"}{" "}
                                            animate=
                                            {"{{ opacity: 1 }}"}
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <ResultSurface
                                            value={INPUT_CLASSES.join(
                                                " "
                                            )}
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
                                        "
                                    >
                                        <ResultCheck>
                                            line breaks removed
                                        </ResultCheck>

                                        <ResultCheck>
                                            extra spaces removed
                                        </ResultCheck>

                                        <ResultCheck>
                                            component untouched
                                        </ResultCheck>
                                    </div>
                                </motion.div>


                                {/* =================================================
                                    STATE 03
                                    DEDUPE
                                ================================================= */}

                                <motion.div
                                    style={{
                                        opacity:
                                            dedupeOpacity,

                                        y:
                                            dedupeY,

                                        filter:
                                            dedupeBlur,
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
                                                font-mono
                                                text-[8px]
                                                font-medium

                                                text-editor-text-muted
                                                dark:text-dark-editor-text-muted
                                            "
                                        >
                                            {
                                                INPUT_CLASSES.length -
                                                DEDUPED_CLASSES.length
                                            }{" "}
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
                                        <div
                                            className="
                                                h-px
                                                flex-1

                                                bg-editor-border

                                                dark:bg-dark-editor-border
                                            "
                                        />

                                        <TransformArrow />

                                        <div
                                            className="
                                                h-px
                                                flex-1

                                                bg-editor-border

                                                dark:bg-dark-editor-border
                                            "
                                        />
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

                                                text-editor-success
                                                dark:text-dark-editor-success
                                            "
                                        >
                                            Unique utilities
                                        </span>

                                        <span
                                            className="
                                                font-mono
                                                text-[8px]

                                                text-editor-text-muted
                                                dark:text-dark-editor-text-muted
                                            "
                                        >
                                            {
                                                DEDUPED_CLASSES.length
                                            }{" "}
                                            remain
                                        </span>
                                    </div>

                                    <ResultSurface
                                        value={
                                            DEDUPED_STRING
                                        }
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
                                            component props untouched
                                        </ResultCheck>
                                    </div>
                                </motion.div>


                                {/* =================================================
                                    STATE 04
                                    TAILWIND ORDER
                                ================================================= */}

                                <motion.div
                                    style={{
                                        opacity:
                                            orderingOpacity,

                                        y:
                                            orderingY,

                                        filter:
                                            orderingBlur,
                                    }}
                                    className="
                                        absolute
                                        inset-x-4
                                        top-[56px]

                                        sm:inset-x-8
                                        sm:top-1/2
                                        sm:-translate-y-1/2
                                    "
                                >
                                    <div
                                        className="
                                            mb-3

                                            flex
                                            items-center
                                            justify-between

                                            gap-3

                                            sm:mb-5
                                        "
                                    >
                                        <ResultLabel>
                                            Tailwind order
                                        </ResultLabel>

                                        <span
                                            className="
                                                font-mono
                                                text-[8px]
                                                font-medium

                                                text-editor-text-muted
                                                dark:text-dark-editor-text-muted

                                                sm:text-[9px]
                                            "
                                        >
                                            {
                                                ORDERED_CLASSES.length
                                            }{" "}
                                            utilities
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

                                                text-editor-text-muted
                                                dark:text-dark-editor-text-muted
                                            "
                                        >
                                            Before
                                        </span>

                                        <span
                                            className="
                                                font-mono
                                                text-[8px]

                                                text-editor-text-muted
                                                dark:text-dark-editor-text-muted
                                            "
                                        >
                                            deduplicated
                                        </span>
                                    </div>

                                    <ResultSurface
                                        value={
                                            DEDUPED_STRING
                                        }
                                        muted
                                    />

                                    {/* TRANSFORM */}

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

                                                bg-editor-border

                                                dark:bg-dark-editor-border
                                            "
                                        />

                                        <TransformArrow />

                                        <div
                                            className="
                                                h-px
                                                flex-1

                                                bg-editor-border

                                                dark:bg-dark-editor-border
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

                                                text-editor-success
                                                dark:text-dark-editor-success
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

                                                text-editor-success
                                                dark:text-dark-editor-success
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
                                        value={
                                            ORDERED_STRING
                                        }
                                        success
                                    />

                                    <div
                                        className="
                                            mt-3

                                            flex
                                            flex-wrap
                                            items-center

                                            gap-x-3
                                            gap-y-2

                                            sm:mt-4
                                            sm:gap-x-5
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


                                {/* =================================================
                                    READY
                                ================================================= */}

                                <motion.div
                                    style={{
                                        opacity:
                                            readyOpacity,

                                        y:
                                            readyY,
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
                                        border-editor-border-success

                                        bg-editor-surface-success

                                        px-2
                                        py-1.5

                                        font-mono
                                        text-[8px]
                                        font-semibold

                                        text-editor-success

                                        shadow-sm
                                        backdrop-blur-md

                                        dark:border-dark-editor-border-success
                                        dark:bg-dark-editor-surface-success
                                        dark:text-dark-editor-success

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
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}