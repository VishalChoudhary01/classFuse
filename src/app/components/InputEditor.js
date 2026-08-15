"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    AnimatePresence,
    motion,
} from "motion/react";

import { FiX } from "react-icons/fi";


export default function InputEditor({
    input,
    setInput,
    classCount,
}) {
    const [isClearing, setIsClearing] =
        useState(false);

    const clearTimeoutRef =
        useRef(null);


    /* =========================================================
       CLEAR
    ========================================================= */

    const handleClear = () => {
        if (!input || isClearing) {
            return;
        }

        setIsClearing(true);

        if (clearTimeoutRef.current) {
            clearTimeout(
                clearTimeoutRef.current
            );
        }

        clearTimeoutRef.current =
            setTimeout(() => {
                setInput("");
                setIsClearing(false);
            }, 160);
    };


    /* =========================================================
       CLEANUP
    ========================================================= */

    useEffect(() => {
        return () => {
            if (clearTimeoutRef.current) {
                clearTimeout(
                    clearTimeoutRef.current
                );
            }
        };
    }, []);


    return (
        <motion.section
            layout
            aria-labelledby="multiline-editor-title"
            className="
                flex
                min-h-[400px]
                flex-col
                overflow-hidden

                rounded-xl

                border
                border-editor-border

                bg-editor

                transition-colors
                duration-300

                dark:border-dark-editor-border
                dark:bg-dark-editor

                lg:min-h-0
            "
        >

            {/* =====================================================
                HEADER
            ===================================================== */}

            <div
                className="
                    flex
                    h-12
                    shrink-0
                    items-center
                    justify-between
                    gap-3

                    border-b
                    border-editor-border

                    bg-editor-surface

                    pl-4
                    pr-2

                    transition-colors
                    duration-300

                    dark:border-dark-editor-border
                    dark:bg-dark-editor-surface
                "
            >

                {/* =================================================
                    TITLE
                ================================================= */}

                <div
                    className="
                        flex
                        min-w-0
                        items-center
                        gap-2.5
                    "
                >

                    {/* BRAND STATUS */}

                    <span
                        aria-hidden="true"
                        className="
                            relative
                            flex
                            h-2
                            w-2
                            shrink-0
                            items-center
                            justify-center
                        "
                    >
                        {/* SOFT GLOW */}

                        <span
                            className="
                                absolute
                                h-3
                                w-3
                                rounded-full

                                bg-brand-lime-green/15

                                blur-[3px]

                                dark:bg-brand-lime/10
                            "
                        />

                        {/* DOT */}

                        <span
                            className="
                                relative
                                h-1.5
                                w-1.5
                                rounded-full

                                bg-brand-lime-green

                                shadow-[0_0_7px_rgba(145,200,38,0.24)]

                                dark:bg-brand-lime
                                dark:shadow-[0_0_8px_rgba(174,210,34,0.18)]
                            "
                        />
                    </span>


                    {/* TITLE */}

                    <h2
                        id="multiline-editor-title"
                        className="
                            truncate

                            text-[13px]
                            font-semibold
                            tracking-[-0.01em]

                            text-editor-text

                            dark:text-dark-editor-text
                        "
                    >
                        Multi-line
                    </h2>
                </div>


                {/* =================================================
                    RIGHT ACTIONS
                ================================================= */}

                <div
                    className="
                        flex
                        shrink-0
                        items-center
                        gap-2
                    "
                >

                    {/* =============================================
                        CLASS COUNT
                    ============================================= */}

                    <AnimatePresence mode="popLayout">
                        {classCount > 0 && (
                            <motion.span
                                key="class-count"

                                initial={{
                                    opacity: 0,
                                    scale: 0.94,
                                    y: -2,
                                }}

                                animate={{
                                    opacity:
                                        isClearing
                                            ? 0
                                            : 1,

                                    scale:
                                        isClearing
                                            ? 0.94
                                            : 1,

                                    y: 0,
                                }}

                                exit={{
                                    opacity: 0,
                                    scale: 0.94,
                                    y: -2,
                                }}

                                transition={{
                                    duration: 0.16,
                                    ease: "easeOut",
                                }}

                                className="
                                    rounded-md

                                    border
                                    border-editor-border

                                    bg-editor-surface-subtle

                                    px-2
                                    py-1

                                    text-[11px]
                                    font-medium
                                    leading-none

                                    text-editor-text-muted

                                    dark:border-dark-editor-border
                                    dark:bg-dark-editor-surface-subtle
                                    dark:text-dark-editor-text-muted
                                "
                            >
                                {classCount}{" "}
                                {classCount === 1
                                    ? "class"
                                    : "classes"}
                            </motion.span>
                        )}
                    </AnimatePresence>


                    {/* =============================================
                        CLEAR
                    ============================================= */}

                    <motion.button
                        type="button"

                        disabled={
                            !input ||
                            isClearing
                        }

                        onClick={handleClear}

                        whileHover={
                            input &&
                                !isClearing
                                ? {
                                    y: -1,
                                }
                                : undefined
                        }

                        whileTap={
                            input &&
                                !isClearing
                                ? {
                                    scale: 0.96,
                                }
                                : undefined
                        }

                        transition={{
                            duration: 0.15,
                        }}

                        aria-label="Clear multi-line editor"
                        title="Clear editor"

                        className="
                            flex
                            h-8
                            items-center
                            justify-center
                            gap-1.5

                            rounded-md

                            border
                            border-editor-border

                            bg-editor-surface-subtle

                            px-2.5

                            text-[11px]
                            font-medium

                            text-editor-text-muted

                            transition-colors
                            duration-200

                            hover:border-editor-border-success
                            hover:bg-editor-surface
                            hover:text-editor-text

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-brand-lime-green/20

                            disabled:pointer-events-none
                            disabled:opacity-40

                            dark:border-dark-editor-border
                            dark:bg-dark-editor-surface-subtle
                            dark:text-dark-editor-text-muted

                            dark:hover:border-dark-editor-border-success
                            dark:hover:bg-dark-editor-surface
                            dark:hover:text-dark-editor-text

                            dark:focus-visible:ring-brand-lime/20
                        "
                    >
                        <motion.span
                            animate={{
                                rotate:
                                    isClearing
                                        ? 90
                                        : 0,
                            }}

                            transition={{
                                duration: 0.16,
                                ease: "easeOut",
                            }}

                            className="
                                flex
                            "
                        >
                            <FiX
                                aria-hidden="true"
                                className="text-[13px]"
                            />
                        </motion.span>

                        <span className="hidden sm:inline">
                            Clear
                        </span>
                    </motion.button>
                </div>
            </div>


            {/* =====================================================
                EDITOR
            ===================================================== */}

            <div
                className="
                    group/editor

                    relative

                    flex
                    min-h-[350px]
                    flex-1

                    bg-editor

                    transition-colors
                    duration-300

                    dark:bg-dark-editor

                    lg:min-h-0
                "
            >

                {/* =================================================
                    DOUBLE-CLICK TOOLTIP
                ================================================= */}

                <AnimatePresence>
                    {input && !isClearing && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 4,
                                scale: 0.97,
                            }}

                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}

                            exit={{
                                opacity: 0,
                                y: 4,
                                scale: 0.97,
                            }}

                            transition={{
                                duration: 0.18,
                                ease: "easeOut",
                            }}

                            className="
                                pointer-events-none

                                absolute
                                bottom-3
                                right-3

                                z-10

                                flex
                                items-center
                                gap-2

                                translate-y-1

                                rounded-lg

                                border
                                border-editor-border-success

                                bg-editor-surface-success

                                px-3
                                py-2

                                font-mono
                                text-[11.5px]
                                font-medium
                                leading-none

                                text-editor-success

                                opacity-0

                                shadow-[0_4px_18px_rgba(52,118,41,0.07)]

                                backdrop-blur-xl

                                transition-all
                                duration-200

                                group-hover/editor:translate-y-0
                                group-hover/editor:opacity-100

                                group-focus-within/editor:translate-y-0
                                group-focus-within/editor:opacity-100

                                dark:border-dark-editor-border-success
                                dark:bg-dark-editor-surface-success
                                dark:text-dark-editor-success

                                dark:shadow-none
                            "
                        >

                            {/* BRAND INDICATOR */}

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
                                        h-2.5
                                        w-2.5

                                        rounded-full

                                        bg-editor-success/15

                                        blur-[2px]

                                        dark:bg-dark-editor-success/15
                                    "
                                />

                                <span
                                    className="
                                        relative
                                        h-1.5
                                        w-1.5

                                        rounded-full

                                        bg-editor-success

                                        dark:bg-dark-editor-success
                                    "
                                />
                            </span>


                            <span>
                                Double-click to clear
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>


                {/* =================================================
                    TEXTAREA
                ================================================= */}

                <motion.textarea
                    data-lenis-prevent

                    value={input}

                    onChange={(event) =>
                        setInput(
                            event.target.value
                        )
                    }

                    onDoubleClick={
                        handleClear
                    }

                    animate={{
                        opacity:
                            isClearing
                                ? 0
                                : 1,

                        filter:
                            isClearing
                                ? "blur(2px)"
                                : "blur(0px)",

                        y:
                            isClearing
                                ? -2
                                : 0,
                    }}

                    transition={{
                        duration: 0.16,
                        ease: "easeOut",
                    }}

                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    autoFocus

                    aria-label="Multi-line Tailwind classes"

                    placeholder={`Paste Tailwind classes here...

-right-[20%]
absolute
top-[8%]
h-[65vw]
w-[65vw]
rounded-full
bg-red-500
blur-[80px]
max-md:-right-[55%]
[&>span]:text-white`}

                    className="
                        classfuse-scrollbar

                        min-h-[350px]
                        w-full
                        flex-1

                        resize-none

                        bg-transparent

                        p-5

                        font-mono
                        text-[13.5px]
                        font-normal
                        leading-7
                        tracking-[-0.01em]

                        text-editor-text

                        caret-editor-success

                        outline-none

                        placeholder:text-editor-text-muted

                        selection:bg-brand-lime/20
                        selection:text-editor-text

                        focus-visible:outline-none

                        dark:text-dark-editor-text
                        dark:caret-dark-editor-success

                        dark:placeholder:text-dark-editor-text-muted

                        dark:selection:bg-brand-lime/15
                        dark:selection:text-dark-editor-text

                        lg:min-h-0
                    "
                />
            </div>
        </motion.section>
    );
}