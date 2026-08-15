import { motion } from "motion/react";
import WorkspaceGrid from "./WorkspaceGrid";
import { FiCheck } from "react-icons/fi";
import ResultModeStep from "./ResultModeStep";
import { multilineClasses } from "@/app/constants/problemssection";
import WorkspaceHighlight from "./WorkspaceHighlight";
import { MdContentCopy } from "react-icons/md";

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

const oneLineClasses =
    orderedClasses.join(" ");

const uniqueClasses = [
    ...new Set(multilineClasses),
];

const duplicateCount =
    multilineClasses.length -
    uniqueClasses.length;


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
                ease: [
                    0.22,
                    1,
                    0.36,
                    1,
                ],
            }}
            className="
                relative
                min-h-[460px]
                overflow-hidden
                 h-full
                shrink-0
                rounded-[20px]

                border
                border-editor-border-success

                bg-editor-surface

                shadow-[0_20px_70px_rgba(24,33,22,0.045),inset_0_1px_0_rgba(255,255,255,0.65)]

                dark:border-brand-green/15
                dark:bg-[#101410]
                dark:shadow-none
            "
        >
            <WorkspaceGrid />

            {/* =====================================================
                GREEN AMBIENCE
            ===================================================== */}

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

                    bg-editor-success/[0.055]

                    blur-[100px]

                    dark:bg-brand-green/[0.035]
                "
            />


            {/* =====================================================
                HEADER
            ===================================================== */}

            <div
                className="
                    relative
                    z-10

                    flex
                    h-12
                    items-center
                    justify-between

                    border-b
                    border-editor-border-success/[0.65]

                    bg-editor-surface-success/[0.45]

                    px-4

                    backdrop-blur-sm

                    dark:border-brand-green/10
                    dark:bg-white/[0.015]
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

                            bg-editor-success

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

                            text-editor-success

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

                        text-editor-success

                        dark:text-brand-green
                    "
                >
                    <FiCheck
                        className="text-[10px]"
                    />

                    Cleaned
                </span>
            </div>


            {/* =====================================================
                RESULT
            ===================================================== */}

            <div
                className="
                    relative
                    z-10

                    flex
                    min-h-[350px]
                    flex-col
                    justify-center

                    p-5

                    sm:p-7
                "
            >
                {/* =================================================
                    COMPONENT CONTEXT
                ================================================= */}

                <div
                    className="
                        mb-4

                        rounded-xl

                        border
                        border-editor-border-success/[0.75]

                        bg-editor-surface-success/[0.55]

                        px-4
                        py-3

                        font-mono
                        text-[9px]
                        leading-6

                        text-editor-text-muted

                        dark:border-brand-green/10
                        dark:bg-brand-green/[0.025]
                        dark:text-white/35
                    "
                >
                    <div>
                        <span
                            className="
                                text-editor-code-lime
                                dark:text-brand-lime
                            "
                        >
                            &lt;
                        </span>

                        <span
                            className="
                                text-editor-code-green
                                dark:text-brand-green
                            "
                        >
                            motion.div
                        </span>
                    </div>

                    <div className="mt-1">
                        <span
                            className="
                                text-editor-code-green
                                dark:text-brand-green
                            "
                        >
                            className=
                        </span>

                        <span
                            className="
                                text-editor-code-lime
                                dark:text-brand-lime
                            "
                        >
                            &quot;
                        </span>

                        <span
                            className="
                                break-all

                                text-editor-text

                                dark:text-dark-foreground
                            "
                        >
                            {oneLineClasses}
                        </span>

                        <span
                            className="
                                text-editor-code-lime
                                dark:text-brand-lime
                            "
                        >
                            &quot;
                        </span>
                    </div>

                    <div
                        className="
                            mt-1

                            text-editor-text-muted

                            dark:text-white/20
                        "
                    >
                        {"initial={{ opacity: 0 }}"} ·{" "}
                        {"animate={{ opacity: 1 }}"}
                    </div>
                </div>


                {/* =================================================
                    LABEL + MODE
                ================================================= */}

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

                            text-editor-text-muted

                            dark:text-dark-foreground-subtle
                        "
                    >
                        className
                    </div>

                    <div
                        className="
                            flex
                            items-center
                            gap-1

                            rounded-md

                            border
                            border-editor-border-success/[0.7]

                            bg-editor-surface-success/[0.32]

                            p-0.5

                            dark:border-white/[0.06]
                            dark:bg-white/[0.025]
                        "
                    >
                        <ResultModeStep>
                            Clean
                        </ResultModeStep>

                        <ResultModeStep>
                            Dedupe
                        </ResultModeStep>

                        <span
                            className="
                                rounded-[4px]

                                bg-editor-surface-success

                                px-2
                                py-1

                                font-mono
                                text-[8px]
                                font-semibold
                                uppercase
                                tracking-[0.08em]

                                text-editor-success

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


                {/* =================================================
                    OUTPUT
                ================================================= */}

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
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1,
                        ],
                    }}
                    className="
                        relative
                        overflow-hidden

                        rounded-xl

                        border
                        border-editor-border-success

                        bg-editor-surface-success

                        p-5

                        shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]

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

                                text-editor-text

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
                            ease: [
                                0.22,
                                1,
                                0.36,
                                1,
                            ],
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


                {/* =================================================
                    DEDUPE PROOF
                ================================================= */}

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
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1,
                        ],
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
                    {[
                        "px-6",
                        "justify-center",
                        "flex",
                    ].map(
                        (value) => (
                            <span
                                key={value}
                                className="
                                    rounded-full

                                    border
                                    border-editor-code-danger/20

                                    bg-editor-code-danger/[0.07]

                                    px-2
                                    py-1

                                    text-editor-code-danger

                                    line-through

                                    dark:border-[#D98A7E]/15
                                    dark:bg-[#D98A7E]/[0.06]
                                    dark:text-[#D98A7E]
                                "
                            >
                                {value}
                            </span>
                        )
                    )}

                    <span
                        className="
                            flex
                            items-center
                            gap-1.5

                            text-editor-success

                            dark:text-brand-green
                        "
                    >
                        <FiCheck
                            className="text-[9px]"
                        />

                        {duplicateCount} duplicates removed
                    </span>
                </motion.div>


                {/* =================================================
                    META
                ================================================= */}

                <div
                    className="
                        mt-5

                        flex
                        flex-col
                        gap-3

                        sm:flex-row
                        sm:items-center
                        sm:justify-between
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

                            text-editor-text-muted

                            dark:text-dark-foreground-subtle
                        "
                    >
                        <span>
                            {orderedClasses.length} unique utilities
                        </span>

                        <span
                            aria-hidden="true"
                            className="
                                h-1
                                w-1

                                rounded-full

                                bg-editor-success

                                dark:bg-brand-green
                            "
                        />

                        <span
                            className="
                                text-editor-success

                                dark:text-brand-green
                            "
                        >
                            duplicates resolved
                        </span>

                        <span
                            aria-hidden="true"
                            className="
                                h-1
                                w-1

                                rounded-full

                                bg-editor-success

                                dark:bg-brand-green
                            "
                        />

                        <span
                            className="
                                text-editor-success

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
                            flex
                            h-8
                            w-fit
                            items-center
                            gap-1.5

                            rounded-md

                            border
                            border-editor-border-success

                            bg-editor-surface-success

                            px-2.5

                            text-[10px]
                            font-semibold

                            text-editor-success

                            shadow-sm

                            dark:border-brand-green/15
                            dark:bg-brand-green/[0.06]
                            dark:text-brand-green
                            dark:shadow-none
                        "
                    >
                        <MdContentCopy
                            className="text-[11px]"
                        />

                        Copy
                    </motion.div>
                </div>
            </div>


            {/* =====================================================
                FOOTER
            ===================================================== */}

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0
                    z-10

                    border-t
                    border-editor-border-success/[0.6]

                    bg-editor-surface-success/[0.42]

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
                        flex-wrap
                        items-center

                        gap-x-2
                        gap-y-1

                        font-mono
                        text-[8px]
                        font-medium

                        text-editor-success

                        dark:text-brand-green
                    "
                >
                    <FiCheck
                        className="text-[10px]"
                    />

                    className cleaned

                    <span
                        className="
                            text-editor-text-muted

                            dark:text-white/20
                        "
                    >
                        ·
                    </span>

                    props untouched

                    <span
                        className="
                            text-editor-text-muted

                            dark:text-white/20
                        "
                    >
                        ·
                    </span>

                    Tailwind order optional
                </div>
            </div>

            <WorkspaceHighlight />
        </motion.div>
    );
}

export default CleanOutput;