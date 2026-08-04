import { NextResponse } from "next/server";

import {
    createSorter,
} from "prettier-plugin-tailwindcss/sorter";

import {
    twMerge,
} from "tailwind-merge";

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

                preserveDuplicates:
                    false,
            });
    }

    return sorterPromise;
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
                ? body.classes.trim()
                : "";

        const removeDuplicates =
            body.removeDuplicates ===
            true;

        /* =================================================
           EMPTY INPUT
        ================================================= */

        if (!classes) {
            return NextResponse.json({
                output: "",
            });
        }

        /* =================================================
           STEP 1
           TAILWIND ORDER
        ================================================= */

        const sorter =
            await getSorter();

        const [sorted] =
            sorter.sortClassAttributes([
                classes,
            ]);

        /* =================================================
           STEP 2
           OPTIONAL CONFLICT RESOLUTION

           Important:
           We only do this when the user
           explicitly enables the option.
        ================================================= */

        const output =
            removeDuplicates
                ? twMerge(sorted)
                : sorted;

        /* =================================================
           RESPONSE
        ================================================= */

        return NextResponse.json({
            output,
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