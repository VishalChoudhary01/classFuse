import { NextResponse } from "next/server";
import { createSorter } from "prettier-plugin-tailwindcss/sorter";

export const runtime = "nodejs";

let sorterPromise = null;

function getSorter() {
    if (!sorterPromise) {
        sorterPromise = createSorter({
            base: process.cwd(),

            // Your Tailwind v4 entry stylesheet
            stylesheetPath: "./src/app/globals.css",

            preserveWhitespace: false,
            preserveDuplicates: false,
        });
    }

    return sorterPromise;
}

export async function POST(request) {
    try {
        const body = await request.json();

        const classes =
            typeof body.classes === "string"
                ? body.classes.trim()
                : "";

        if (!classes) {
            return NextResponse.json({
                output: "",
            });
        }

        const sorter = await getSorter();

        const [sorted] =
            sorter.sortClassAttributes([
                classes,
            ]);

        return NextResponse.json({
            output: sorted,
        });
    } catch (error) {
        console.error(
            "[ClassFuse] Tailwind sorting failed:",
            error
        );

        return NextResponse.json(
            {
                error:
                    "Unable to sort Tailwind classes.",
            },
            {
                status: 500,
            }
        );
    }
}