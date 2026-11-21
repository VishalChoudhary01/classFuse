import { NextResponse } from "next/server";

import {
    createSorter,
} from "prettier-plugin-tailwindcss/sorter";

import {
    twMerge,
} from "tailwind-merge";

import {
    isMarkupSource,
} from "@/app/lib/formatTailwindClasses";

export const runtime = "nodejs";

let sorterPromise = null;


/* =========================================================
   SORTER
========================================================= */

function getSorter() {
    if (!sorterPromise) {
        sorterPromise =
            createSorter({
                base: process.cwd(),

                // Tailwind v4 entry stylesheet
                stylesheetPath:
                    "./src/app/globals.css",

                preserveWhitespace:
                    false,

                /*
                 * IMPORTANT
                 *
                 * Do not let the sorter remove
                 * duplicates by itself.
                 *
                 * Duplicate/conflict removal
                 * belongs to twMerge() when
                 * the user enables the option.
                 */
                preserveDuplicates:
                    true,
            });
    }

    return sorterPromise;
}


/* =========================================================
   COUNT CLASSES
========================================================= */

function countClasses(
    classes
) {
    if (!classes) {
        return 0;
    }

    return classes
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .length;
}


/* =========================================================
   FORMAT ONE CLASS VALUE
========================================================= */

async function formatClassValue(
    value,
    {
        sorter,
        removeDuplicates,
    }
) {
    const normalized =
        value
            .trim()
            .replace(/\s+/g, " ");


    if (!normalized) {
        return {
            output: "",
            removedCount: 0,
        };
    }


    /*
     * Tailwind ordering
     */

    const [sorted] =
        sorter.sortClassAttributes([
            normalized,
        ]);


    /*
     * No duplicate removal.
     *
     * Return only sorted classes.
     */

    if (!removeDuplicates) {
        return {
            output: sorted,
            removedCount: 0,
        };
    }


    /*
     * Resolve duplicate/conflicting
     * Tailwind utilities.
     */

    const merged =
        twMerge(sorted);


    const beforeCount =
        countClasses(sorted);

    const afterCount =
        countClasses(merged);


    return {
        output: merged,

        removedCount:
            Math.max(
                0,
                beforeCount -
                afterCount
            ),
    };
}


/* =========================================================
   PROCESS HTML / JSX / MOTION
========================================================= */

/**
 * Finds:
 *
 * class="..."
 * className="..."
 *
 * and replaces ONLY the contents
 * inside the attribute.
 *
 * Everything else remains untouched.
 */
async function formatMarkup(
    source,
    {
        sorter,
        removeDuplicates,
    }
) {
    let removedCount = 0;


    /*
     * Supports:
     *
     * class="..."
     * className="..."
     *
     * including multiline values.
     */
    const attributeRegex =
        /(\b(?:className|class)\s*=\s*)(["'])([\s\S]*?)\2/g;


    const matches = [
        ...source.matchAll(
            attributeRegex
        ),
    ];


    /*
     * No class/className attributes.
     *
     * Treat the entire input as
     * a plain Tailwind class string.
     */

    if (matches.length === 0) {
        /*
         * Markup without static quoted class attributes must remain source
         * code. Never feed dynamic JSX expressions or Motion props to the
         * Tailwind sorter as if they were utility classes.
         */
        if (isMarkupSource(source)) {
            return {
                output: source,
                removedCount: 0,
            };
        }

        return formatClassValue(
            source,
            {
                sorter,
                removeDuplicates,
            }
        );
    }

    /*
     * Replace from the end so the
     * original indexes remain valid.
     */

    let output = source;


    for (
        let index =
            matches.length - 1;
        index >= 0;
        index--
    ) {
        const match =
            matches[index];


        const fullMatch =
            match[0];

        const prefix =
            match[1];

        const quote =
            match[2];

        const classValue =
            match[3];


        const result =
            await formatClassValue(
                classValue,
                {
                    sorter,
                    removeDuplicates,
                }
            );


        removedCount +=
            result.removedCount;


        const replacement =
            `${prefix}${quote}${result.output}${quote}`;


        const start =
            match.index;

        const end =
            start +
            fullMatch.length;


        output =
            output.slice(
                0,
                start
            ) +
            replacement +
            output.slice(end);
    }


    return {
        output,
        removedCount,
    };
}


/* =========================================================
   POST
========================================================= */

export async function POST(
    request
) {
    try {
        const body =
            await request.json();


        const classes =
            typeof body.classes ===
                "string"
                ? body.classes
                : "";


        const removeDuplicates =
            body.removeDuplicates ===
            true;


        /* =================================================
           EMPTY INPUT
        ================================================= */

        if (!classes.trim()) {
            return NextResponse.json({
                output: "",
                removedCount: 0,
            });
        }


        /* =================================================
           GET SORTER
        ================================================= */

        const sorter =
            await getSorter();


        /* =================================================
           PROCESS
        ================================================= */

        const result =
            await formatMarkup(
                classes,
                {
                    sorter,
                    removeDuplicates,
                }
            );


        /* =================================================
           RESPONSE
        ================================================= */

        return NextResponse.json({
            output:
                result.output,

            removedCount:
                result.removedCount,
        });

    } catch (error) {
        console.error(
            "[ClassFuse] Tailwind formatting failed:",
            error
        );


        return NextResponse.json(
            {
                error:
                    "Unable to format Tailwind classes.",
            },
            {
                status: 500,
            }
        );
    }
}