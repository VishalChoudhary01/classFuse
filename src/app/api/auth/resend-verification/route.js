import { NextResponse } from "next/server";

import { getDb } from "@/app/lib/mongodb";
import {
    AUTH_COLLECTIONS,
    ensureAuthIndexes,
    normalizeEmail,
} from "@/app/lib/auth/auth-data";
import { checkAuthRateLimit } from "@/app/lib/auth/rate-limit";
import { issueAuthActionToken } from "@/app/lib/auth/tokens";
import { sendVerificationEmail } from "@/app/lib/email/resend";

export const runtime = "nodejs";

const GENERIC_MESSAGE =
    "If the account needs verification, a new link will be sent.";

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

        const email = normalizeEmail(body?.email);

        if (
            !email ||
            email.length > 320 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            return NextResponse.json(
                { error: "Enter a valid email address." },
                { status: 400 }
            );
        }

        const limit = await checkAuthRateLimit({
            request,
            scope: "resend-verification",
            identifier: email,
            maxAttempts: 4,
            windowMs: 60 * 60 * 1000,
        });

        if (!limit.allowed) {
            return NextResponse.json(
                { message: GENERIC_MESSAGE },
                { status: 202 }
            );
        }

        await ensureAuthIndexes();

        const db = await getDb();
        const [user, credential] = await Promise.all([
            db.collection(AUTH_COLLECTIONS.users).findOne(
                { email, emailVerified: null },
                { projection: { _id: 1, name: 1, email: 1 } }
            ),
            db.collection(AUTH_COLLECTIONS.passwords).findOne(
                { emailNormalized: email },
                { projection: { authUserId: 1 } }
            ),
        ]);

        if (
            user &&
            credential &&
            String(user._id) === credential.authUserId
        ) {
            await db.collection(AUTH_COLLECTIONS.actionTokens).deleteMany({
                authUserId: credential.authUserId,
                purpose: "verify-email",
                consumedAt: null,
            });

            const token = await issueAuthActionToken({
                authUserId: credential.authUserId,
                purpose: "verify-email",
                expiresInMs: 30 * 60 * 1000,
            });

            await sendVerificationEmail({
                email: user.email,
                name: user.name,
                token,
            });
        }

        return NextResponse.json(
            { message: GENERIC_MESSAGE },
            { status: 202 }
        );
    } catch (error) {
        console.error(
            "[ClassFuse] Verification resend failed:",
            error?.name || "UnknownError"
        );

        return NextResponse.json(
            { error: "Verification email is temporarily unavailable." },
            { status: 503 }
        );
    }
}
