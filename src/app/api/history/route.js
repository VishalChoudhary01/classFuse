import { NextResponse } from "next/server";

import { getCurrentActiveUser } from "@/app/lib/auth/session";
import {
    createHistoryRecord,
    listHistoryRecords,
    MAX_HISTORY_RECORDS,
    MAX_HISTORY_SOURCE_LENGTH,
} from "@/app/lib/history/history-repository";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 512 * 1024;

function countUtilities(source) {
    if (typeof source !== "string" || !source.trim()) {
        return 0;
    }

    const attributePattern =
        /\b(?:className|class)\s*=\s*(["'])([\s\S]*?)\1/g;
    const values = [
        ...source.matchAll(attributePattern),
    ].map((match) => match[2]);

    const utilitySources = values.length
        ? values
        : [source];

    return utilitySources.reduce((total, value) => {
        return total + value.trim().split(/\s+/).filter(Boolean).length;
    }, 0);
}

function isSafeCount(value) {
    return Number.isInteger(value) &&
        value >= 0 &&
        value <= 100_000;
}

export async function GET() {
    try {
        const user = await getCurrentActiveUser();

        if (!user) {
            return NextResponse.json(
                { error: "Sign in to access your formatting history." },
                { status: 401 }
            );
        }

        const items = await listHistoryRecords(user.id);

        return NextResponse.json({
            items,
            quota: {
                used: items.length,
                limit: MAX_HISTORY_RECORDS,
                remaining: Math.max(0, MAX_HISTORY_RECORDS - items.length),
            },
        });
    } catch (error) {
        console.error(
            "[ClassFuse] History list failed:",
            error?.name || "UnknownError"
        );

        return NextResponse.json(
            { error: "Your history could not be loaded right now." },
            { status: 503 }
        );
    }
}

export async function POST(request) {
    try {
        const user = await getCurrentActiveUser();

        if (!user) {
            return NextResponse.json(
                { error: "Sign in to save formatting history." },
                { status: 401 }
            );
        }

        const rawBody = await request.text();

        if (Buffer.byteLength(rawBody, "utf8") > MAX_REQUEST_BYTES) {
            return NextResponse.json(
                { error: "The history item is too large to save." },
                { status: 413 }
            );
        }

        let body;

        try {
            body = JSON.parse(rawBody);
        } catch {
            return NextResponse.json(
                { error: "Invalid save request." },
                { status: 400 }
            );
        }

        const originalInput =
            typeof body?.originalInput === "string"
                ? body.originalInput
                : "";

        const formattedOutput =
            typeof body?.formattedOutput === "string"
                ? body.formattedOutput
                : "";

        if (
            !originalInput.trim() ||
            originalInput.length > MAX_HISTORY_SOURCE_LENGTH ||
            formattedOutput.length > MAX_HISTORY_SOURCE_LENGTH
        ) {
            return NextResponse.json(
                {
                    error: originalInput.trim()
                        ? "The source must be 160,000 characters or fewer."
                        : "Add some source before saving a history item.",
                },
                { status: 400 }
            );
        }

        const title =
            typeof body?.title === "string"
                ? body.title.trim().slice(0, 80)
                : "";

        const sortEnabled = body?.options?.sortEnabled === true;
        const removeDuplicates =
            sortEnabled &&
            body?.options?.removeDuplicates === true;

        const removedCount = isSafeCount(body?.removedCount)
            ? body.removedCount
            : 0;

        const record = await createHistoryRecord({
            userId: user.id,
            title: title || "Saved format",
            originalInput,
            formattedOutput,
            options: {
                sortEnabled,
                removeDuplicates,
            },
            removedCount,
            inputClassCount: countUtilities(originalInput),
            outputClassCount: countUtilities(formattedOutput),
        });

        if (!record) {
            return NextResponse.json(
                {
                    error: "Your history is full. Delete one saved item before adding another.",
                    code: "HISTORY_LIMIT_REACHED",
                    limit: MAX_HISTORY_RECORDS,
                },
                { status: 409 }
            );
        }

        const items = await listHistoryRecords(user.id);

        return NextResponse.json(
            {
                item: {
                    id: record.id,
                    title: record.title,
                    slot: record.slot,
                    options: record.options,
                    removedCount: record.removedCount,
                    inputClassCount: record.inputClassCount,
                    outputClassCount: record.outputClassCount,
                    createdAt: record.createdAt,
                    preview: record.originalInput.slice(0, 180),
                },
                quota: {
                    used: items.length,
                    limit: MAX_HISTORY_RECORDS,
                    remaining: Math.max(0, MAX_HISTORY_RECORDS - items.length),
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error(
            "[ClassFuse] History save failed:",
            error?.name || "UnknownError"
        );

        return NextResponse.json(
            { error: "This formatting result could not be saved." },
            { status: 503 }
        );
    }
}
