import WorkspaceGrid from "./WorkspaceGrid";
import AgentCodeLine from "./AgentCodeLine";
import WorkspaceHighlight from "./WorkspaceHighlight";

import {
    multilineClasses,
} from "@/app/constants/problemssection";

import { motion } from "motion/react";

import { HiMiniCpuChip } from "react-icons/hi2";
import { IoCheckmarkOutline } from "react-icons/io5";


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
                border-editor-border

                bg-editor-surface

                shadow-[0_20px_70px_rgba(24,33,22,0.045),inset_0_1px_0_rgba(255,255,255,0.65)]

                dark:border-dark-editor-border
                dark:bg-dark-editor
                dark:shadow-none
            "
        >
            <WorkspaceGrid />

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
                    border-black/[0.04]

                    bg-editor/[0.76]

                    px-4

                    backdrop-blur-sm

                    dark:border-dark-editor-border
                    dark:bg-dark-surface-subtle
                "
            >
                <div
                    className="
                        flex
                        items-center
                        gap-2.5
                    "
                >
                    <span
                        className="
                            flex
                            h-6
                            w-6
                            items-center
                            justify-center

                            rounded-md

                            border
                            border-editor-border

                            bg-editor-surface

                            text-editor-text-muted

                            dark:border-dark-editor-border
                            dark:bg-white/[0.03]
                            dark:text-dark-foreground-muted
                        "
                    >
                        <HiMiniCpuChip
                            className="text-[12px]"
                        />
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

                                text-editor-text-muted

                                dark:text-dark-editor-text-muted
                            "
                        >
                            Generated component
                        </div>
                    </div>
                </div>


                <span
                    className="
                        rounded-full

                        border
                        border-editor-border

                        bg-editor-surface

                        px-2
                        py-1

                        font-mono
                        text-[8px]
                        font-medium
                        uppercase
                        tracking-[0.08em]

                        text-editor-text-muted

                        dark:border-dark-editor-border
                        dark:bg-white/[0.025]
                        dark:text-dark-foreground-subtle
                    "
                >
                    JSX
                </span>
            </div>


            {/* =====================================================
                CODE AREA
            ===================================================== */}

            <div
                className="
                    relative
                    z-10

                    p-5
                    pb-16

                    sm:p-7
                    sm:pb-16
                "
            >
                <div
                    className="
                        overflow-hidden

                        rounded-xl

                        border
                        border-editor-border

                        bg-editor-surface-subtle

                        shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]

                        dark:border-white/[0.05]
                        dark:bg-white/[0.018]
                        dark:shadow-none
                    "
                >
                    {/* =================================================
                        COMPONENT OPEN
                    ================================================= */}

                    <div
                        className="
                            px-4
                            pt-4

                            font-mono
                            text-[10px]

                            text-editor-text-muted

                            dark:text-dark-editor-text-muted
                        "
                    >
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


                    {/* =================================================
                        CLASSNAME
                    ================================================= */}

                    <div
                        className="
                            px-4
                            pt-2

                            font-mono
                            text-[10px]
                            leading-6

                            sm:text-[11px]
                            sm:leading-7
                        "
                    >
                        <div
                            className="
                                text-editor-code-gold
                                dark:text-brand-gold
                            "
                        >
                            className=

                            <span
                                className="
                                    text-editor-code-gold
                                    dark:text-brand-yellow
                                "
                            >
                                &quot;
                            </span>
                        </div>


                        {/* =================================================
                            CLASS LIST

                            IMPORTANT:
                            Don't use bg-editor here.

                            bg-editor is #f2f2f0 and is lighter than
                            the surrounding editor. That was creating
                            the washed-out white rectangle.
                        ================================================= */}

                        <div
                            className="
                                relative
                                mt-1

                                max-h-[215px]

                                overflow-hidden

                                rounded-lg

                                border
                                border-editor-border

                                bg-editor-surface

                                px-3
                                py-2.5

                                dark:border-white/[0.04]
                                dark:bg-black/10
                            "
                        >
                            <div
                                className="
                                    flex
                                    flex-col
                                    gap-2
                                "
                            >
                                {multilineClasses.map(
                                    (
                                        className,
                                        index
                                    ) => {
                                        const duplicate =
                                            multilineClasses.indexOf(
                                                className
                                            ) !==
                                            index;

                                        return (
                                            <AgentCodeLine
                                                key={`${className}-${index}`}
                                                className={
                                                    className
                                                }
                                                index={
                                                    index
                                                }
                                                duplicate={
                                                    duplicate
                                                }
                                            />
                                        );
                                    }
                                )}
                            </div>
                        </div>


                        <div
                            className="
                                text-editor-code-gold
                                dark:text-brand-yellow
                            "
                        >
                            &quot;
                        </div>
                    </div>


                    {/* =================================================
                        OTHER COMPONENT PROPS
                    ================================================= */}

                    <div
                        className="
                            mt-3

                            border-t
                            border-editor-border

                            px-4
                            py-3

                            font-mono
                            text-[9px]
                            leading-6

                            text-editor-text-muted

                            dark:border-white/[0.04]
                            dark:text-white/30
                        "
                    >
                        <div>
                            {"initial={{ opacity: 0 }}"}
                        </div>

                        <div>
                            {"animate={{ opacity: 1 }}"}
                        </div>

                        <div>
                            {"transition={{ duration: 0.4 }}"}
                        </div>

                        <div
                            className="
                                pt-1

                                text-editor-text-muted

                                dark:text-white/20
                            "
                        >
                            &gt;
                        </div>
                    </div>
                </div>


                {/* =================================================
                    CONTEXT NOTE
                ================================================= */}

                <div
                    className="
                        mt-4

                        flex
                        flex-wrap
                        items-center
                        gap-2

                        font-mono
                        text-[8px]
                        font-medium

                        text-foreground-subtle

                        dark:text-dark-foreground-subtle
                    "
                >
                    <span
                        className="
                            flex
                            h-4
                            w-4
                            items-center
                            justify-center

                            rounded-full

                            bg-success/10

                            text-[8px]
                            text-success

                            dark:bg-dark-success/10
                            dark:text-dark-success
                        "
                    >
                        <IoCheckmarkOutline
                            aria-hidden="true"
                        />
                    </span>

                    <span>
                        className is messy
                    </span>

                    <span
                        className="
                            text-border-strong

                            dark:text-dark-border-strong
                        "
                    >
                        ·
                    </span>

                    <span>
                        component props stay untouched
                    </span>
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

                    flex
                    items-center
                    justify-between

                    border-t
                    border-black/[0.04]

                    bg-editor-surface-subtle/[0.82]

                    px-4
                    py-3

                    backdrop-blur-sm

                    dark:border-dark-editor-border
                    dark:bg-black/10
                "
            >
                <span
                    className="
                        font-mono
                        text-[9px]

                        text-editor-text-muted

                        dark:text-dark-editor-text-muted
                    "
                >
                    AI generated component
                </span>

                <span
                    className="
                        font-mono
                        text-[9px]

                        text-editor-text-muted

                        dark:text-dark-editor-text-muted
                    "
                >
                    className + props
                </span>
            </div>


            <WorkspaceHighlight />
        </motion.div>
    );
}

export default AgentOutput;