"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    FiArrowRight,
    FiCheck,
    FiCopy,
    FiMoon,
    FiSun,
    FiZap,
} from "react-icons/fi";

const multiline = [
    "flex",
    "items-center",
    "justify-between",
    "gap-4",
];

export default function BentoFeatures() {
    return (
        <section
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
                lg:py-32
            "
        >
            <SectionBackground />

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
                    INTRO
                ================================================= */}

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-8

                        lg:grid-cols-[0.72fr_1.28fr]
                        lg:items-end
                        lg:gap-16
                    "
                >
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
                            03
                        </span>

                        <span
                            className="
                                h-px
                                w-7

                                bg-border-strong
                                dark:bg-dark-border-strong
                            "
                        />

                        Built to stay out of your way
                    </motion.div>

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
                                max-w-[760px]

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
                            One tiny job.

                            <span
                                className="
                                    mt-1
                                    block

                                    text-foreground-muted
                                    dark:text-dark-foreground-muted
                                "
                            >
                                Done properly.
                            </span>
                        </motion.h2>

                        <motion.p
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
                            ClassFuse doesn&apos;t try to become
                            your IDE, formatter, or AI assistant.
                            Paste your Tailwind classes, clean the
                            whitespace, copy the result, and keep
                            building.
                        </motion.p>
                    </div>
                </div>

                {/* =================================================
                    BENTO
                ================================================= */}

                <div
                    className="
                        mt-14

                        grid
                        grid-cols-1
                        gap-3

                        md:grid-cols-2

                        lg:mt-20
                        lg:grid-cols-12
                        lg:grid-rows-[260px_260px]
                    "
                >
                    {/* LARGE WORKFLOW */}

                    <FeatureCard
                        className="
                            min-h-[430px]

                            md:col-span-2

                            lg:col-span-7
                            lg:row-span-2
                            lg:min-h-0
                        "
                    >
                        <WorkflowDemo />
                    </FeatureCard>

                    {/* INSTANT */}

                    <FeatureCard
                        className="
                            min-h-[250px]

                            lg:col-span-5
                            lg:min-h-0
                        "
                    >
                        <InstantFeature />
                    </FeatureCard>

                    {/* PRESERVES */}

                    <FeatureCard
                        className="
                            min-h-[250px]

                            lg:col-span-3
                            lg:min-h-0
                        "
                    >
                        <PreserveFeature />
                    </FeatureCard>

                    {/* COPY */}

                    <FeatureCard
                        className="
                            min-h-[250px]

                            lg:col-span-2
                            lg:min-h-0
                        "
                    >
                        <CopyFeature />
                    </FeatureCard>
                </div>

                {/* =================================================
                    SMALL FEATURE STRIP
                ================================================= */}

                <div
                    className="
                        mt-3

                        grid
                        grid-cols-1
                        gap-3

                        sm:grid-cols-2
                        lg:grid-cols-3
                    "
                >
                    <SmallFeature
                        index="01"
                        title="No signup"
                        description="Open ClassFuse and start formatting."
                    />

                    <SmallFeature
                        index="02"
                        title="Tailwind-friendly"
                        description="Variants and arbitrary values stay exactly where you put them."
                    />

                    <ThemeFeature />
                </div>
            </div>
        </section>
    );
}

/* =============================================================
   FEATURE CARD
============================================================= */

function FeatureCard({
    children,
    className = "",
}) {
    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 18,
                filter: "blur(5px)",
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}
            viewport={{
                once: true,
                amount: 0.2,
            }}
            whileHover={{
                y: -3,
            }}
            transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={`
                group
                relative

                overflow-hidden

                rounded-[20px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                shadow-[0_16px_55px_rgba(24,33,22,0.055),inset_0_1px_0_rgba(255,255,255,0.9)]

                transition-[border-color,box-shadow]
                duration-300

                hover:border-[#CCD5C8]
                hover:shadow-[0_22px_70px_rgba(24,33,22,0.075),inset_0_1px_0_rgba(255,255,255,0.95)]

                dark:border-dark-border
                dark:bg-dark-editor
                dark:shadow-none

                dark:hover:border-dark-border-strong

                ${className}
            `}
        >
            <CardGrid />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    absolute
                    inset-[1px]

                    rounded-[19px]

                    ring-1
                    ring-white/50

                    dark:ring-white/[0.02]
                "
            />

            {children}
        </motion.article>
    );
}

/* =============================================================
   LARGE — PASTE / FUSE / COPY
============================================================= */

function WorkflowDemo() {
    const [fused, setFused] = useState(false);

    return (
        <div
            className="
                relative z-10

                flex h-full
                flex-col

                p-6

                sm:p-7
                lg:p-8
            "
        >
            {/* HEADER */}

            <div
                className="
                    flex
                    items-start
                    justify-between
                    gap-6
                "
            >
                <div>
                    <div
                        className="
                            font-mono
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-[0.14em]

                            text-[#668000]
                            dark:text-brand-lime
                        "
                    >
                        Core workflow
                    </div>

                    <h3
                        className="
                            mt-3

                            text-[24px]
                            font-semibold
                            tracking-[-0.035em]

                            text-foreground
                            dark:text-dark-foreground

                            sm:text-[28px]
                        "
                    >
                        Paste. Fuse. Copy.
                    </h3>

                    <p
                        className="
                            mt-2
                            max-w-[430px]

                            text-[13px]
                            leading-6

                            text-foreground-muted
                            dark:text-dark-foreground-muted
                        "
                    >
                        No configuration screen between you and
                        the result.
                    </p>
                </div>

                <span
                    className="
                        hidden

                        rounded-full

                        border
                        border-[#D5DDD1]

                        bg-white/45

                        px-2.5
                        py-1.5

                        font-mono
                        text-[8px]
                        font-semibold
                        uppercase
                        tracking-[0.1em]

                        text-[#778273]

                        dark:border-dark-border
                        dark:bg-white/[0.025]
                        dark:text-dark-foreground-subtle

                        sm:block
                    "
                >
                    Interactive
                </span>
            </div>

            {/* WORKSPACE */}

            <div
                className="
                    mt-8

                    grid
                    flex-1
                    grid-cols-1
                    gap-3

                    sm:grid-cols-[1fr_auto_1fr]
                    sm:items-stretch
                "
            >
                {/* INPUT */}

                <div
                    className="
                        relative

                        min-h-[200px]

                        overflow-hidden

                        rounded-xl

                        border
                        border-[#D6DDD2]

                        bg-[#E8ECE5]/80

                        p-5

                        dark:border-white/[0.06]
                        dark:bg-black/15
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
                        Multiline
                    </span>

                    <div
                        className="
                            mt-5

                            flex
                            flex-col
                            gap-3
                        "
                    >
                        {multiline.map(
                            (item, index) => (
                                <motion.span
                                    key={item}
                                    animate={
                                        fused
                                            ? {
                                                opacity:
                                                    0.35,
                                                x: 10,
                                                filter:
                                                    "blur(2px)",
                                            }
                                            : {
                                                opacity: 1,
                                                x: 0,
                                                filter:
                                                    "blur(0px)",
                                            }
                                    }
                                    transition={{
                                        duration: 0.35,
                                        delay:
                                            index * 0.025,
                                    }}
                                    className={`
                                        w-fit

                                        font-mono
                                        text-[11px]
                                        font-semibold

                                        ${index === 0
                                            ? "text-[#9A6B00] dark:text-brand-gold"
                                            : index === 1
                                                ? "ml-4 text-[#667D00] dark:text-brand-lime"
                                                : index === 2
                                                    ? "ml-8 text-[#557E13] dark:text-brand-lime-green"
                                                    : "ml-3 text-[#317A27] dark:text-brand-green"
                                        }
                                    `}
                                >
                                    {item}
                                </motion.span>
                            )
                        )}
                    </div>
                </div>

                {/* FUSE BUTTON */}

                <div
                    className="
                        relative

                        flex
                        items-center
                        justify-center

                        py-1

                        sm:px-1
                        sm:py-0
                    "
                >
                    <div
                        className="
                            absolute

                            h-full
                            w-px

                            bg-border

                            dark:bg-dark-border

                            sm:h-px
                            sm:w-full
                        "
                    />

                    <motion.button
                        type="button"
                        onClick={() =>
                            setFused((current) => !current)
                        }
                        whileHover={{
                            scale: 1.05,
                        }}
                        whileTap={{
                            scale: 0.94,
                        }}
                        className="
                            relative z-10

                            flex h-10
                            w-10
                            items-center
                            justify-center

                            rounded-full

                            border
                            border-[#CDD7C9]

                            bg-[#F8FAF6]

                            text-[#557E13]

                            shadow-sm

                            dark:border-dark-border
                            dark:bg-[#151815]
                            dark:text-brand-lime
                        "
                        aria-label="Toggle ClassFuse demo"
                    >
                        <FiArrowRight
                            className="
                                hidden
                                text-[14px]

                                sm:block
                            "
                        />

                        <FiZap
                            className="
                                text-[14px]

                                sm:hidden
                            "
                        />
                    </motion.button>
                </div>

                {/* OUTPUT */}

                <div
                    className="
                        relative

                        min-h-[200px]

                        overflow-hidden

                        rounded-xl

                        border
                        border-[#D2DFCE]

                        bg-[#E6EEE3]/85

                        p-5

                        dark:border-brand-green/10
                        dark:bg-brand-green/[0.025]
                    "
                >
                    <div
                        className="
                            flex
                            items-center
                            justify-between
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
                            One line
                        </span>

                        <motion.span
                            animate={{
                                opacity: fused
                                    ? 1
                                    : 0.35,
                            }}
                            className="
                                h-1.5
                                w-1.5

                                rounded-full

                                bg-[#39852C]

                                dark:bg-brand-green
                            "
                        />
                    </div>

                    <AnimatePresence mode="wait">
                        {fused ? (
                            <motion.div
                                key="result"
                                initial={{
                                    opacity: 0,
                                    y: 8,
                                    filter:
                                        "blur(5px)",
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    filter:
                                        "blur(0px)",
                                }}
                                exit={{
                                    opacity: 0,
                                }}
                                className="
                                    mt-5

                                    font-mono
                                    text-[11px]
                                    font-medium
                                    leading-6

                                    text-[#43513F]

                                    dark:text-dark-foreground
                                "
                            >
                                flex items-center
                                justify-between gap-4
                            </motion.div>
                        ) : (
                            <motion.p
                                key="waiting"
                                initial={{
                                    opacity: 0,
                                }}
                                animate={{
                                    opacity: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                }}
                                className="
                                    mt-5

                                    max-w-[180px]

                                    font-mono
                                    text-[10px]
                                    leading-5

                                    text-foreground-subtle
                                    dark:text-dark-foreground-subtle
                                "
                            >
                                Press the fuse button to
                                collapse the whitespace.
                            </motion.p>
                        )}
                    </AnimatePresence>

                    <motion.div
                        animate={{
                            scaleX: fused ? 1 : 0,
                        }}
                        transition={{
                            duration: 0.55,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="
                            absolute
                            bottom-5
                            left-5
                            right-5

                            h-px

                            origin-left

                            bg-brand-gradient
                        "
                    />
                </div>
            </div>
        </div>
    );
}

/* =============================================================
   INSTANT FEATURE
============================================================= */

function InstantFeature() {
    return (
        <div
            className="
                relative z-10

                flex h-full
                flex-col
                justify-between

                p-6
            "
        >
            <div
                className="
                    flex
                    items-start
                    justify-between
                "
            >
                <div>
                    <div
                        className="
                            font-mono
                            text-[9px]
                            font-semibold
                            uppercase
                            tracking-[0.13em]

                            text-[#668000]
                            dark:text-brand-lime
                        "
                    >
                        Instant conversion
                    </div>

                    <h3
                        className="
                            mt-2

                            text-[22px]
                            font-semibold
                            tracking-[-0.035em]

                            text-foreground
                            dark:text-dark-foreground
                        "
                    >
                        Paste it. It&apos;s ready.
                    </h3>
                </div>

                <FiZap
                    className="
                        text-[17px]

                        text-[#667D00]
                        dark:text-brand-lime
                    "
                />
            </div>

            <div
                className="
                    relative

                    mt-8

                    overflow-hidden

                    rounded-lg

                    border
                    border-[#D7DED3]

                    bg-[#E8ECE5]/75

                    px-4
                    py-3

                    dark:border-white/[0.05]
                    dark:bg-black/15
                "
            >
                <motion.div
                    animate={{
                        x: ["-5%", "105%"],
                    }}
                    transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        repeatDelay: 1.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                        absolute
                        bottom-0
                        top-0

                        w-12

                        bg-gradient-to-r
                        from-transparent
                        via-brand-lime/[0.08]
                        to-transparent
                    "
                />

                <div
                    className="
                        font-mono
                        text-[10px]
                        leading-5

                        text-[#4D5949]

                        dark:text-dark-foreground-muted
                    "
                >
                    flex items-center justify-between
                    gap-4
                </div>
            </div>
        </div>
    );
}

/* =============================================================
   PRESERVE FEATURE
============================================================= */

function PreserveFeature() {
    return (
        <div
            className="
                relative z-10

                flex h-full
                flex-col
                justify-between

                p-6
            "
        >
            <div>
                <div
                    className="
                        font-mono
                        text-[9px]
                        font-semibold
                        uppercase
                        tracking-[0.13em]

                        text-[#668000]
                        dark:text-brand-lime
                    "
                >
                    No rewriting
                </div>

                <h3
                    className="
                        mt-2

                        text-[21px]
                        font-semibold
                        tracking-[-0.035em]

                        text-foreground
                        dark:text-dark-foreground
                    "
                >
                    Your utilities stay yours.
                </h3>
            </div>

            <div
                className="
                    mt-8

                    space-y-2
                "
            >
                {[
                    "Order preserved",
                    "Values preserved",
                    "Variants preserved",
                ].map((item) => (
                    <div
                        key={item}
                        className="
                            flex
                            items-center
                            gap-2

                            font-mono
                            text-[9px]
                            font-medium

                            text-[#596555]

                            dark:text-dark-foreground-muted
                        "
                    >
                        <span
                            className="
                                flex h-4
                                w-4
                                items-center
                                justify-center

                                rounded-full

                                bg-[#DCE8D8]

                                text-[#347629]

                                dark:bg-brand-green/10
                                dark:text-brand-green
                            "
                        >
                            <FiCheck className="text-[9px]" />
                        </span>

                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* =============================================================
   COPY FEATURE
============================================================= */

function CopyFeature() {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        setCopied(true);

        window.setTimeout(() => {
            setCopied(false);
        }, 1200);
    };

    return (
        <div
            className="
                relative z-10

                flex h-full
                flex-col
                justify-between

                p-6
            "
        >
            <div>
                <div
                    className="
                        font-mono
                        text-[9px]
                        font-semibold
                        uppercase
                        tracking-[0.13em]

                        text-[#668000]
                        dark:text-brand-lime
                    "
                >
                    One click
                </div>

                <h3
                    className="
                        mt-2

                        text-[21px]
                        font-semibold
                        tracking-[-0.035em]

                        text-foreground
                        dark:text-dark-foreground
                    "
                >
                    Copy and move on.
                </h3>
            </div>

            <motion.button
                type="button"
                onClick={handleCopy}
                whileHover={{
                    y: -2,
                }}
                whileTap={{
                    scale: 0.96,
                }}
                className="
                    mt-8

                    flex h-10
                    w-full
                    items-center
                    justify-center
                    gap-2

                    rounded-lg

                    border
                    border-[#CDD8C9]

                    bg-[#E7EDE4]

                    text-[11px]
                    font-semibold

                    text-[#3D5137]

                    transition-colors

                    hover:bg-[#DEE8DA]

                    dark:border-dark-border
                    dark:bg-white/[0.035]
                    dark:text-dark-foreground

                    dark:hover:bg-white/[0.06]
                "
            >
                <AnimatePresence mode="wait">
                    {copied ? (
                        <motion.span
                            key="copied"
                            initial={{
                                opacity: 0,
                                scale: 0.8,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                            }}
                            className="
                                flex
                                items-center
                                gap-2

                                text-[#347629]

                                dark:text-brand-green
                            "
                        >
                            <FiCheck />

                            Copied
                        </motion.span>
                    ) : (
                        <motion.span
                            key="copy"
                            initial={{
                                opacity: 0,
                            }}
                            animate={{
                                opacity: 1,
                            }}
                            exit={{
                                opacity: 0,
                            }}
                            className="
                                flex
                                items-center
                                gap-2
                            "
                        >
                            <FiCopy />

                            Copy
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}

/* =============================================================
   SMALL FEATURES
============================================================= */

function SmallFeature({
    index,
    title,
    description,
}) {
    return (
        <motion.article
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
                amount: 0.4,
            }}
            whileHover={{
                y: -2,
            }}
            transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="
                relative

                min-h-[150px]

                overflow-hidden

                rounded-[18px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                p-6

                dark:border-dark-border
                dark:bg-dark-editor
            "
        >
            <CardGrid />

            <div className="relative z-10">
                <span
                    className="
                        font-mono
                        text-[8px]
                        font-semibold

                        text-[#668000]
                        dark:text-brand-lime
                    "
                >
                    {index}
                </span>

                <h3
                    className="
                        mt-4

                        text-[17px]
                        font-semibold
                        tracking-[-0.025em]

                        text-foreground
                        dark:text-dark-foreground
                    "
                >
                    {title}
                </h3>

                <p
                    className="
                        mt-2

                        max-w-[330px]

                        text-[12px]
                        leading-5

                        text-foreground-muted
                        dark:text-dark-foreground-muted
                    "
                >
                    {description}
                </p>
            </div>
        </motion.article>
    );
}

/* =============================================================
   THEME FEATURE
============================================================= */

function ThemeFeature() {
    return (
        <motion.article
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
                amount: 0.4,
            }}
            whileHover={{
                y: -2,
            }}
            transition={{
                duration: 0.45,
            }}
            className="
                relative

                min-h-[150px]

                overflow-hidden

                rounded-[18px]

                border
                border-[#DCE2D8]

                bg-[#F0F3ED]

                p-6

                dark:border-dark-border
                dark:bg-dark-editor
            "
        >
            <CardGrid />

            <div
                className="
                    relative z-10

                    flex
                    h-full
                    items-center
                    justify-between
                    gap-6
                "
            >
                <div>
                    <span
                        className="
                            font-mono
                            text-[8px]
                            font-semibold

                            text-[#668000]
                            dark:text-brand-lime
                        "
                    >
                        03
                    </span>

                    <h3
                        className="
                            mt-4

                            text-[17px]
                            font-semibold
                            tracking-[-0.025em]

                            text-foreground
                            dark:text-dark-foreground
                        "
                    >
                        Light or dark.
                    </h3>

                    <p
                        className="
                            mt-2

                            text-[12px]
                            leading-5

                            text-foreground-muted
                            dark:text-dark-foreground-muted
                        "
                    >
                        Use the workspace your way.
                    </p>
                </div>

                <div
                    className="
                        relative

                        flex h-12
                        w-[78px]
                        items-center
                        justify-between

                        rounded-full

                        border
                        border-[#D3DBCF]

                        bg-[#E6ECE3]

                        px-2

                        dark:border-dark-border
                        dark:bg-black/20
                    "
                >
                    <FiSun
                        className="
                            text-[13px]

                            text-[#9A6B00]
                        "
                    />

                    <FiMoon
                        className="
                            text-[13px]

                            text-[#687564]

                            dark:text-brand-lime
                        "
                    />

                    <motion.span
                        animate={{
                            x: [0, 30, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="
                            absolute
                            left-[7px]

                            h-8
                            w-8

                            rounded-full

                            border
                            border-white/70

                            bg-white/80

                            shadow-sm

                            dark:border-white/[0.05]
                            dark:bg-[#202420]
                        "
                    />
                </div>
            </div>
        </motion.article>
    );
}

/* =============================================================
   CARD GRID
============================================================= */

function CardGrid() {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none

                absolute
                inset-0

                opacity-[0.025]

                [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                [background-size:40px_40px]

                text-[#53604E]

                dark:text-white
                dark:opacity-[0.018]
            "
        />
    );
}

/* =============================================================
   BACKGROUND
============================================================= */

function SectionBackground() {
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
            {/* LARGE DECORATIVE CODE */}

            <div
                className="
                    absolute
                    -right-10
                    top-12

                    select-none

                    font-mono
                    text-[120px]
                    font-semibold
                    tracking-[-0.08em]

                    text-foreground/[0.018]

                    dark:text-dark-foreground/[0.025]

                    sm:text-[180px]
                    lg:text-[240px]
                "
            >
                className
            </div>

            {/* GRID */}

            <div
                className="
                    absolute
                    inset-0

                    opacity-[0.012]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:64px_64px]

                    text-foreground

                    dark:text-dark-foreground
                    dark:opacity-[0.025]
                "
            />

            {/* BRAND ATMOSPHERE */}

            <div
                className="
                    absolute
                    -left-[10%]
                    bottom-[5%]

                    h-[500px]
                    w-[500px]

                    rounded-full

                    bg-brand-lime/[0.025]

                    blur-[150px]

                    dark:bg-brand-lime/[0.018]
                "
            />

            <div
                className="
                    absolute
                    right-[-5%]
                    top-[35%]

                    h-[380px]
                    w-[380px]

                    rounded-full

                    bg-brand-yellow/[0.015]

                    blur-[130px]

                    dark:bg-brand-yellow/[0.012]
                "
            />
        </div>
    );
}