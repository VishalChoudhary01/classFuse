import { createHash } from "node:crypto";

import { getDb } from "@/app/lib/mongodb";
import {
    AUTH_COLLECTIONS,
    ensureAuthIndexes,
} from "@/app/lib/auth/auth-data";

function hashRateLimitKey(value) {
    return createHash("sha256")
        .update(value)
        .digest("hex");
}

function getClientAddress(request) {
    const forwarded =
        request?.headers?.get("x-vercel-forwarded-for") ||
        request?.headers?.get("x-forwarded-for") ||
        request?.headers?.get("x-real-ip") ||
        "unknown";

    return forwarded.split(",")[0].trim().slice(0, 128);
}

export async function checkAuthRateLimit({
    request,
    scope,
    identifier = "",
    maxAttempts = 5,
    windowMs = 15 * 60 * 1000,
}) {
    await ensureAuthIndexes();

    const db = await getDb();
    const now = Date.now();
    const windowStart = Math.floor(now / windowMs);
    const expiresAt = new Date((windowStart + 1) * windowMs);
    const key = hashRateLimitKey([
        scope,
        String(identifier).toLowerCase(),
        getClientAddress(request),
        String(windowStart),
    ].join(":"));

    const collection = db.collection(AUTH_COLLECTIONS.rateLimits);

    await collection.updateOne(
        { _id: key },
        {
            $inc: { count: 1 },
            $setOnInsert: { expiresAt },
        },
        { upsert: true }
    );

    const record = await collection.findOne(
        { _id: key },
        { projection: { count: 1, expiresAt: 1 } }
    );

    const retryAfter = Math.max(
        1,
        Math.ceil((new Date(record?.expiresAt || expiresAt).getTime() - now) / 1000)
    );

    return {
        allowed: (record?.count || 0) <= maxAttempts,
        retryAfter,
    };
}
