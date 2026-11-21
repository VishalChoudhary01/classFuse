import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

import { getDb } from "@/app/lib/mongodb";
import {
    AUTH_COLLECTIONS,
    ensureAuthIndexes,
} from "@/app/lib/auth/auth-data";
import { consumeAuthActionToken } from "@/app/lib/auth/tokens";

export const runtime = "nodejs";

function verificationRedirect(requestUrl, success) {
    const target = new URL("/", requestUrl);
    target.searchParams.set("auth", "login");
    target.searchParams.set("verified", success ? "1" : "0");

    return NextResponse.redirect(target);
}

export async function GET(request) {
    try {
        const requestUrl = new URL(request.url);
        const token = requestUrl.searchParams.get("token");

        if (!token) {
            return verificationRedirect(requestUrl, false);
        }

        const tokenRecord = await consumeAuthActionToken({
            token,
            purpose: "verify-email",
        });

        if (!tokenRecord) {
            return verificationRedirect(requestUrl, false);
        }

        await ensureAuthIndexes();

        const db = await getDb();
        const userId = new ObjectId(tokenRecord.authUserId);
        const now = new Date();

        const updateUser = await db
            .collection(AUTH_COLLECTIONS.users)
            .updateOne(
                {
                    _id: userId,
                    emailVerified: null,
                },
                {
                    $set: {
                        emailVerified: now,
                    },
                }
            );

        if (updateUser.matchedCount === 0) {
            const existing = await db
                .collection(AUTH_COLLECTIONS.users)
                .findOne(
                    { _id: userId },
                    { projection: { emailVerified: 1 } }
                );

            if (!existing?.emailVerified) {
                return verificationRedirect(requestUrl, false);
            }
        }

        await db.collection(AUTH_COLLECTIONS.profiles).updateOne(
            { authUserId: tokenRecord.authUserId },
            {
                $set: {
                    emailVerifiedAt: now,
                    updatedAt: now,
                },
            }
        );

        return verificationRedirect(requestUrl, true);
    } catch (error) {
        console.error(
            "[ClassFuse] Email verification failed:",
            error?.name || "UnknownError"
        );

        return verificationRedirect(new URL(request.url), false);
    }
}
