import { NextResponse } from "next/server";

import { getCurrentActiveUser } from "@/app/lib/auth/session";
import {
    deleteHistoryRecord,
    getHistoryRecord,
} from "@/app/lib/history/history-repository";

export const runtime = "nodejs";

export async function GET(request, { params }) {
    try {
        const user = await getCurrentActiveUser();

        if (!user) {
            return NextResponse.json(
                { error: "Sign in to access your formatting history." },
                { status: 401 }
            );
        }

        const { id } = await params;
        const item = await getHistoryRecord(user.id, id);

        if (!item) {
            return NextResponse.json(
                { error: "This history item was not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({ item });
    } catch (error) {
        console.error(
            "[ClassFuse] History detail failed:",
            error?.name || "UnknownError"
        );

        return NextResponse.json(
            { error: "This history item could not be loaded." },
            { status: 503 }
        );
    }
}

export async function DELETE(request, { params }) {
    try {
        const user = await getCurrentActiveUser();

        if (!user) {
            return NextResponse.json(
                { error: "Sign in to manage your formatting history." },
                { status: 401 }
            );
        }

        const { id } = await params;
        const deleted = await deleteHistoryRecord(user.id, id);

        if (!deleted) {
            return NextResponse.json(
                { error: "This history item was not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            deleted: true,
            id,
        });
    } catch (error) {
        console.error(
            "[ClassFuse] History delete failed:",
            error?.name || "UnknownError"
        );

        return NextResponse.json(
            { error: "This history item could not be deleted." },
            { status: 503 }
        );
    }
}
