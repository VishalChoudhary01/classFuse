import { createHash, randomBytes } from "node:crypto";

import { getDb } from "@/app/lib/mongodb";
import {
    AUTH_COLLECTIONS,
    ensureAuthIndexes,
} from "@/app/lib/auth/auth-data";

function hashToken(token) {
    return createHash("sha256")
        .update(token)
        .digest("hex");
}

export async function issueAuthActionToken({
    authUserId,
    purpose,
    expiresInMs,
}) {
    await ensureAuthIndexes();

    const token = randomBytes(32).toString("hex");
    const now = new Date();
    const expiresAt = new Date(now.getTime() + expiresInMs);
    const db = await getDb();

    await db.collection(AUTH_COLLECTIONS.actionTokens).insertOne({
        authUserId: String(authUserId),
        purpose,
        tokenHash: hashToken(token),
        expiresAt,
        consumedAt: null,
        createdAt: now,
    });

    return token;
}

export async function findAuthActionToken({
    token,
    purpose,
}) {
    if (
        typeof token !== "string" ||
        !/^[a-f0-9]{64}$/i.test(token)
    ) {
        return null;
    }

    await ensureAuthIndexes();

    const db = await getDb();

    return db.collection(AUTH_COLLECTIONS.actionTokens).findOne({
        purpose,
        tokenHash: hashToken(token),
        expiresAt: { $gt: new Date() },
        consumedAt: null,
    });
}

export async function consumeAuthActionToken({
    token,
    purpose,
    session,
}) {
    if (
        typeof token !== "string" ||
        !/^[a-f0-9]{64}$/i.test(token)
    ) {
        return null;
    }

    await ensureAuthIndexes();

    const now = new Date();
    const db = await getDb();
    const result = await db
        .collection(AUTH_COLLECTIONS.actionTokens)
        .findOneAndUpdate(
            {
                purpose,
                tokenHash: hashToken(token),
                expiresAt: { $gt: now },
                consumedAt: null,
            },
            {
                $set: { consumedAt: now },
            },
            {
                returnDocument: "before",
                ...(session ? { session } : {}),
            }
        );

    return result || null;
}
