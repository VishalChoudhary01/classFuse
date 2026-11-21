import { NextResponse } from "next/server";

import { getMongoClient, DATABASE_NAME } from "@/app/lib/mongodb";
import {
    AUTH_COLLECTIONS,
    ensureAuthIndexes,
} from "@/app/lib/auth/auth-data";
import { checkAuthRateLimit } from "@/app/lib/auth/rate-limit";
import { hashPassword } from "@/app/lib/auth/passwords";
import {
    consumeAuthActionToken,
    findAuthActionToken,
} from "@/app/lib/auth/tokens";

export const runtime = "nodejs";

export async function POST(request) {
    try {
        const rawBody = await request.text();

        if (Buffer.byteLength(rawBody, "utf8") > 4096) {
            return NextResponse.json(
                { error: "Request body is too large." },
                { status: 413 }
            );
        }

        let body;
        try {
            body = JSON.parse(rawBody);
        } catch {
            return NextResponse.json(
                { error: "Invalid request body." },
                { status: 400 }
            );
        }

        const token =
            typeof body?.token === "string"
                ? body.token
                : "";
        const password = body?.password;

        if (
            typeof password !== "string" ||
            password.length < 12 ||
            Buffer.byteLength(password, "utf8") > 1024
        ) {
            return NextResponse.json(
                { error: "Use a password with at least 12 characters." },
                { status: 400 }
            );
        }

        const limit = await checkAuthRateLimit({
            request,
            scope: "reset-password",
            identifier: token,
            maxAttempts: 8,
            windowMs: 15 * 60 * 1000,
        });

        if (!limit.allowed) {
            return NextResponse.json(
                { error: "Too many attempts. Request a new reset link." },
                { status: 429 }
            );
        }

        await ensureAuthIndexes();

        const pendingToken = await findAuthActionToken({
            token,
            purpose: "reset-password",
        });

        if (!pendingToken) {
            return NextResponse.json(
                { error: "This reset link is invalid or has expired." },
                { status: 400 }
            );
        }

        const passwordHash = await hashPassword(password);
        const now = new Date();
        const client = getMongoClient();
        const db = client.db(DATABASE_NAME);
        const session = client.startSession();

        try {
            await session.withTransaction(async () => {
                const tokenRecord = await consumeAuthActionToken({
                    token,
                    purpose: "reset-password",
                    session,
                });

                if (!tokenRecord) {
                    const invalidTokenError = new Error("Reset token is invalid or expired.");
                    invalidTokenError.code = "INVALID_RESET_TOKEN";
                    throw invalidTokenError;
                }

                const updateCredential = await db
                    .collection(AUTH_COLLECTIONS.passwords)
                    .updateOne(
                        { authUserId: tokenRecord.authUserId },
                        {
                            $set: {
                                passwordHash,
                                passwordUpdatedAt: now,
                                updatedAt: now,
                            },
                        },
                        { session }
                    );

                if (updateCredential.matchedCount !== 1) {
                    throw new Error("Password credential no longer exists.");
                }

                const updateProfile = await db
                    .collection(AUTH_COLLECTIONS.profiles)
                    .updateOne(
                        { authUserId: tokenRecord.authUserId },
                        {
                            $inc: { sessionVersion: 1 },
                            $set: { updatedAt: now },
                        },
                        { session }
                    );

                if (updateProfile.matchedCount !== 1) {
                    throw new Error("User profile no longer exists.");
                }

                await db
                    .collection(AUTH_COLLECTIONS.actionTokens)
                    .updateMany(
                        {
                            authUserId: tokenRecord.authUserId,
                            purpose: "reset-password",
                            consumedAt: null,
                        },
                        {
                            $set: { consumedAt: now },
                        },
                        { session }
                    );
            });
        } finally {
            await session.endSession();
        }

        return NextResponse.json({
            message: "Your password has been updated. Sign in with your new password.",
        });
    } catch (error) {
        if (error?.code === "INVALID_RESET_TOKEN") {
            return NextResponse.json(
                { error: "This reset link is invalid or has expired." },
                { status: 400 }
            );
        }

        console.error(
            "[ClassFuse] Password reset failed:",
            error?.name || "UnknownError"
        );

        return NextResponse.json(
            { error: "Password reset could not be completed. Request a new link." },
            { status: 503 }
        );
    }
}
