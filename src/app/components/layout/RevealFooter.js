"use client";

import Image from "next/image";
import { motion } from "motion/react";

import {
    FiArrowUpRight,
    FiGithub,
} from "react-icons/fi";

import { LuLinkedin } from "react-icons/lu";

import logo from "../../../../public/images/classfuze-logo.png";


export default function RevealFooter() {
    const year = new Date().getFullYear();

    return (
        <>
            {/* =====================================================
                REVEAL SPACE
            ===================================================== */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none

                    h-[680px]

                    sm:h-[560px]
                    lg:h-[470px]

                    -z-10
                "
            />


            {/* =====================================================
                FOOTER
            ===================================================== */}

            <footer
                className="
                    fixed
                    bottom-0
                    left-0
                    right-0
                    z-0

                    h-[680px]

                    overflow-hidden

                    bg-[#0B0D0A]
                    text-white

                    sm:h-[560px]
                    lg:h-[470px]
                "
            >
                <FooterBackground />

                <div
                    className="
                        relative z-10

                        mx-auto

                        flex h-full
                        w-full
                        max-w-[1600px]
                        flex-col

                        px-5
                        pb-5
                        pt-8

                        sm:px-8
                        sm:pb-7
                        sm:pt-12

                        lg:px-10
                        lg:pb-8
                        lg:pt-16

                        xl:px-14
                        2xl:px-16
                    "
                >
                    {/* =================================================
                        TOP
                    ================================================= */}

                    <div
                        className="
                            grid
                            grid-cols-1
                            gap-7

                            sm:gap-9

                            lg:grid-cols-[1.25fr_0.75fr]
                            lg:gap-20
                        "
                    >
                        {/* =============================================
                            BRAND
                        ============================================= */}

                        <div>
                            <motion.a
                                href="/"
                                whileHover={{
                                    x: 2,
                                }}
                                className="
                                    inline-flex
                                    items-center
                                    gap-3
                                "
                            >
                                <div
                                    className="
                                        relative

                                        flex h-10
                                        w-10
                                        items-center
                                        justify-center
                                    "
                                >
                                    {/* LOGO GLOW */}

                                    <div
                                        className="
                                            pointer-events-none

                                            absolute
                                            inset-0

                                            rounded-full

                                            bg-brand-lime/10

                                            blur-xl
                                        "
                                    />

                                    <Image
                                        src={logo}
                                        alt=""
                                        className="
                                            relative z-10

                                            h-9
                                            w-9

                                            object-contain
                                        "
                                    />
                                </div>

                                <div>
                                    <div
                                        className="
                                            text-[17px]
                                            font-semibold
                                            tracking-[-0.025em]

                                            text-white
                                        "
                                    >
                                        ClassFuse
                                    </div>

                                    <div
                                        className="
                                            mt-0.5

                                            font-mono
                                            text-[8px]
                                            font-medium
                                            uppercase
                                            tracking-[0.12em]

                                            text-white/35
                                        "
                                    >
                                        Tailwind class utility
                                    </div>
                                </div>
                            </motion.a>


                            {/* =========================================
                                STATEMENT
                            ========================================= */}

                            <h2
                                className="
                                    mt-6
                                    max-w-[620px]

                                    text-[30px]
                                    font-semibold
                                    leading-[1.05]
                                    tracking-[-0.045em]

                                    text-white

                                    sm:mt-8
                                    sm:text-[36px]

                                    lg:text-[42px]
                                "
                            >
                                Clean the mess.

                                <span
                                    className="
                                        block
                                        text-white/35
                                    "
                                >
                                    Dedupe. Order when you want.
                                </span>
                            </h2>

                            <p
                                className="
                                    mt-4
                                    max-w-[500px]

                                    text-[12px]
                                    leading-6

                                    text-white/40

                                    sm:text-[13px]
                                "
                            >
                                Turn multiline Tailwind utilities
                                into one clean class string. Remove
                                duplicate utilities automatically,
                                then order only when you want to.
                            </p>
                        </div>


                        {/* =============================================
                            RIGHT
                        ============================================= */}

                        <div
                            className="
                                grid
                                grid-cols-2
                                gap-8

                                sm:grid-cols-[1fr_1fr]

                                lg:justify-self-end
                                lg:gap-16
                            "
                        >
                            {/* PRODUCT */}

                            <FooterColumn
                                title="Product"
                                links={[
                                    {
                                        label: "Formatter",
                                        href: "/tool",
                                    },
                                    {
                                        label: "How it works",
                                        href: "/#how-it-works",
                                    },
                                    {
                                        label: "FAQ",
                                        href: "/#faq",
                                    },
                                ]}
                            />


                            {/* ELSEWHERE */}

                            <div>
                                <div
                                    className="
                                        font-mono
                                        text-[13px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.14em]

                                        text-white/25
                                    "
                                >
                                    Elsewhere
                                </div>

                                <div
                                    className="
                                        mt-4

                                        flex
                                        flex-col
                                        items-start
                                        gap-3
                                    "
                                >
                                    <FooterExternalLink
                                        href="https://github.com/VishalChoudhary01"
                                        icon={
                                            <FiGithub />
                                        }
                                    >
                                        GitHub
                                    </FooterExternalLink>

                                    <FooterExternalLink
                                        href="https://www.linkedin.com/in/vishal-kumar-choudhary-frontend-developer/"
                                        icon={
                                            <LuLinkedin />
                                        }
                                    >
                                        Linkedin
                                    </FooterExternalLink>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* =================================================
                        CENTER WORKFLOW MOTIF
                    ================================================= */}

                    <div
                        className="
                            mt-auto
                            pt-6

                            sm:pt-8
                        "
                    >
                        <div
                            className="
                                relative

                                flex
                                items-center
                                gap-3

                                overflow-hidden

                                border-y
                                border-white/[0.06]

                                py-4
                            "
                        >
                            {/* =========================================
                                MULTILINE
                            ========================================= */}

                            <div
                                className="
                                    flex
                                    min-w-0
                                    flex-1
                                    items-center
                                    gap-2
                                "
                            >
                                <span
                                    className="
                                        shrink-0

                                        font-mono
                                        text-[10px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.12em]

                                        text-white/40
                                    "
                                >
                                    multiline
                                </span>

                                <div
                                    className="
                                        hidden
                                        min-w-0
                                        flex-1
                                        items-center
                                        gap-1.5

                                        sm:flex
                                    "
                                >
                                    {[
                                        30,
                                        22,
                                        36,
                                        18,
                                    ].map(
                                        (
                                            width,
                                            index
                                        ) => (
                                            <motion.span
                                                key={
                                                    index
                                                }
                                                animate={{
                                                    opacity:
                                                        [
                                                            0.2,
                                                            0.85,
                                                            0.2,
                                                        ],
                                                }}
                                                transition={{
                                                    duration:
                                                        2.5,

                                                    delay:
                                                        index *
                                                        0.15,

                                                    repeat:
                                                        Infinity,
                                                }}
                                                style={{
                                                    width,
                                                }}
                                                className="
                                                    h-px
                                                    shrink-0

                                                    bg-white
                                                "
                                            />
                                        )
                                    )}
                                </div>
                            </div>


                            {/* =========================================
                                TRANSFORM
                            ========================================= */}

                            <div
                                className="
                                    flex
                                    shrink-0
                                    items-center
                                    gap-2
                                "
                            >
                                <span
                                    className="
                                        h-px
                                        w-5

                                        bg-white/10
                                    "
                                />

                                <motion.div
                                    animate={{
                                        scale: [
                                            1,
                                            1.08,
                                            1,
                                        ],
                                    }}
                                    transition={{
                                        duration: 2.5,

                                        repeat:
                                            Infinity,

                                        ease:
                                            "easeInOut",
                                    }}
                                    className="
                                        flex h-7
                                        w-7
                                        items-center
                                        justify-center

                                        rounded-full

                                        border
                                        border-brand-lime/15

                                        bg-brand-lime/[0.06]

                                        font-mono
                                        text-[9px]
                                        font-semibold

                                        text-brand-lime
                                    "
                                >
                                    →
                                </motion.div>

                                <span
                                    className="
                                        h-px
                                        w-5

                                        bg-white/10
                                    "
                                />
                            </div>


                            {/* =========================================
                                CLEAN / DEDUPE / ORDER
                            ========================================= */}

                            <div
                                className="
                                    hidden
                                    shrink-0
                                    items-center
                                    gap-2

                                    md:flex
                                "
                            >
                                <span
                                    className="
                                        font-mono
                                        text-[12px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.12em]

                                        text-brand-lime/45
                                    "
                                >
                                    clean
                                </span>

                                <span
                                    className="
                                        font-mono
                                        text-[11px]

                                        text-white/15
                                    "
                                >
                                    /
                                </span>

                                <span
                                    className="
                                        font-mono
                                        text-[12px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.12em]

                                        text-brand-lime/45
                                    "
                                >
                                    dedupe
                                </span>

                                <span
                                    className="
                                        hidden

                                        font-mono
                                        text-[11px]

                                        text-white/15

                                        lg:inline
                                    "
                                >
                                    /
                                </span>

                                <span
                                    className="
                                        hidden

                                        font-mono
                                        text-[12px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.12em]

                                        text-white/25

                                        lg:inline
                                    "
                                >
                                    order?
                                </span>
                            </div>


                            {/* =========================================
                                ONE LINE
                            ========================================= */}

                            <div
                                className="
                                    flex
                                    min-w-0
                                    flex-1
                                    items-center
                                    justify-end
                                    gap-2
                                "
                            >
                                <motion.span
                                    initial={{
                                        scaleX: 0.25,
                                    }}
                                    whileInView={{
                                        scaleX: 1,
                                    }}
                                    viewport={{
                                        once: true,
                                    }}
                                    transition={{
                                        duration: 1,

                                        ease: [
                                            0.22,
                                            1,
                                            0.36,
                                            1,
                                        ],
                                    }}
                                    className="
                                        hidden
                                        h-px
                                        max-w-[180px]
                                        flex-1

                                        origin-left

                                        bg-brand-gradient

                                        sm:block
                                    "
                                />

                                <span
                                    className="
                                        shrink-0

                                        font-mono
                                        text-[10px]
                                        font-semibold
                                        uppercase
                                        tracking-[0.12em]

                                        text-brand-lime/70
                                    "
                                >
                                    one line
                                </span>
                            </div>
                        </div>


                        {/* =============================================
                            BOTTOM
                        ============================================= */}

                        <div
                            className="
                                flex
                                flex-col
                                gap-2

                                pt-4

                                sm:flex-row
                                sm:items-center
                                sm:justify-between
                                sm:gap-3
                                sm:pt-5
                            "
                        >
                            <p
                                className="
                                    font-mono
                                    text-[10px]
                                    leading-4
                                    tracking-[0.04em]

                                    text-white/40
                                "
                            >
                                © {year} ClassFuse.
                                Built for cleaner Tailwind
                                workflows.
                            </p>

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-2

                                    font-mono
                                    text-[10px]
                                    leading-4

                                    text-white/40
                                "
                            >
                                <span
                                    className="
                                        relative

                                        flex h-1.5
                                        w-1.5
                                        shrink-0
                                    "
                                >
                                    <span
                                        className="
                                            absolute
                                            inset-0

                                            animate-ping

                                            rounded-full

                                            bg-brand-green

                                            opacity-25
                                        "
                                    />

                                    <span
                                        className="
                                            relative

                                            h-1.5
                                            w-1.5

                                            rounded-full

                                            bg-brand-green
                                        "
                                    />
                                </span>

                                <span>
                                    Duplicates removed.
                                    Order on demand.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}


/* =============================================================
   FOOTER COLUMN
============================================================= */

function FooterColumn({
    title,
    links,
}) {
    return (
        <div>
            <div
                className="
                    font-mono
                    text-[13px]
                    font-semibold
                    uppercase
                    tracking-[0.14em]

                    text-white/25
                "
            >
                {title}
            </div>

            <nav
                className="
                    mt-4

                    flex
                    flex-col
                    items-start
                    gap-3
                "
            >
                {links.map((link) => (
                    <motion.a
                        key={link.label}
                        href={link.href}
                        whileHover={{
                            x: 3,
                        }}
                        transition={{
                            duration: 0.15,
                        }}
                        className="
                            group

                            flex
                            items-center
                            gap-1.5

                            text-[11px]
                            font-medium

                            text-white/45

                            transition-colors

                            hover:text-white
                        "
                    >
                        {link.label}

                        <FiArrowUpRight
                            className="
                                text-[10px]

                                opacity-0

                                transition-opacity

                                group-hover:opacity-50
                            "
                        />
                    </motion.a>
                ))}
            </nav>
        </div>
    );
}


/* =============================================================
   EXTERNAL LINK
============================================================= */

function FooterExternalLink({
    href,
    icon,
    children,
}) {
    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noreferrer"
            whileHover={{
                x: 3,
            }}
            transition={{
                duration: 0.15,
            }}
            className="
                group

                flex
                items-center
                gap-2

                text-[11px]
                font-medium

                text-white/45

                transition-colors

                hover:text-white
            "
        >
            <span
                className="
                    text-[13px]

                    text-white/30

                    transition-colors

                    group-hover:text-brand-lime
                "
            >
                {icon}
            </span>

            {children}

            <FiArrowUpRight
                className="
                    text-[10px]

                    opacity-0

                    transition-opacity

                    group-hover:opacity-50
                "
            />
        </motion.a>
    );
}


/* =============================================================
   BACKGROUND
============================================================= */

function FooterBackground() {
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

                    opacity-[0.025]

                    [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
                    [background-size:54px_54px]

                    text-white
                "
            />


            {/* BRAND GLOW */}

            <div
                className="
                    absolute
                    -left-[10%]
                    bottom-[-45%]

                    h-[550px]
                    w-[550px]

                    rounded-full

                    bg-brand-lime/[0.06]

                    blur-[170px]
                "
            />

            <div
                className="
                    absolute
                    right-[-10%]
                    top-[-35%]

                    h-[500px]
                    w-[500px]

                    rounded-full

                    bg-brand-yellow/[0.035]

                    blur-[160px]
                "
            />


            {/* HUGE CLASSNAME */}

            <div
                className="
                    absolute
                    -bottom-10
                    left-1/2

                    -translate-x-1/2

                    select-none
                    whitespace-nowrap

                    font-mono
                    text-[130px]
                    font-semibold
                    tracking-[-0.08em]

                    text-white/[0.008]

                    sm:text-[190px]
                    sm:text-white/[0.012]

                    lg:text-[260px]
                "
            >
                className
            </div>


            {/* TOP REFLECTION */}

            <div
                className="
                    absolute
                    inset-x-0
                    top-0

                    h-px

                    bg-gradient-to-r
                    from-transparent
                    via-brand-lime/20
                    to-transparent
                "
            />
        </div>
    );
}