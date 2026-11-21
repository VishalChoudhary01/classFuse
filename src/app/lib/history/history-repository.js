import { ObjectId } from "mongodb";

import { getDb } from "@/app/lib/mongodb";
import {
    AUTH_COLLECTIONS,
    ensureAuthIndexes,
} from "@/app/lib/auth/auth-data";

export const MAX_HISTORY_RECORDS = 5;
export const MAX_HISTORY_SOURCE_LENGTH = 160_000;

let historyIndexesPromise;

function toUserObjectId(userId) {
    if (
        typeof userId !== "string" ||
        !/^[a-f\d]{24}$/i.test(userId)
    ) {
        throw new Error("The authenticated user ID is invalid.");
    }

    return new ObjectId(userId);
}

function toHistoryObjectId(historyId) {
    if (
        typeof historyId !== "string" ||
        !/^[a-f\d]{24}$/i.test(historyId)
    ) {
        return null;
    }

    return new ObjectId(historyId);
}

export async function ensureHistoryIndexes() {
    if (!historyIndexesPromise) {
        historyIndexesPromise = (async () => {
            await ensureAuthIndexes();

            const db = await getDb();
            const histories = db.collection(AUTH_COLLECTIONS.histories);

            await Promise.all([
                histories.createIndex(
                    { userId: 1, slot: 1 },
                    {
                        unique: true,
                        name: "formatting_histories_user_slot_unique",
                    }
                ),
                histories.createIndex(
                    { userId: 1, createdAt: -1 },
                    {
                        name: "formatting_histories_user_created",
                    }
                ),
            ]);
        })();
    }

    try {
        await historyIndexesPromise;
    } catch (error) {
        historyIndexesPromise = undefined;
        throw error;
    }
}

export async function createHistoryRecord({
    userId,
    title,
    originalInput,
    formattedOutput,
    options,
    removedCount,
    inputClassCount,
    outputClassCount,
}) {
    await ensureHistoryIndexes();

    const db = await getDb();
    const histories = db.collection(AUTH_COLLECTIONS.histories);
    const ownerId = toUserObjectId(userId);
    const now = new Date();

    /*
     * There is deliberately no count-then-insert check here. Each slot claim
     * is an insert protected by the unique { userId, slot } index. Concurrent
     * requests that collide on a slot retry the next slot.
     */
    for (
        let slot = 0;
        slot < MAX_HISTORY_RECORDS;
        slot += 1
    ) {
        const record = {
            userId: ownerId,
            slot,
            title,
            originalInput,
            formattedOutput,
            options,
            removedCount,
            inputClassCount,
            outputClassCount,
            createdAt: now,
            updatedAt: now,
        };

        try {
            const result = await histories.insertOne(record);

            return {
                id: result.insertedId.toString(),
                ...record,
            };
        } catch (error) {
            if (error?.code === 11000) {
                continue;
            }

            throw error;
        }
    }

    return null;
}

export async function listHistoryRecords(userId) {
    await ensureHistoryIndexes();

    const db = await getDb();
    const ownerId = toUserObjectId(userId);

    const records = await db
        .collection(AUTH_COLLECTIONS.histories)
        .find(
            { userId: ownerId },
            {
                projection: {
                    originalInput: 0,
                    formattedOutput: 0,
                },
            }
        )
        .sort({ createdAt: -1 })
        .limit(MAX_HISTORY_RECORDS)
        .toArray();

    return records.map((record) => ({
        id: record._id.toString(),
        title: record.title,
        slot: record.slot,
        options: record.options,
        removedCount: record.removedCount,
        inputClassCount: record.inputClassCount,
        outputClassCount: record.outputClassCount,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
        preview:
            typeof record.originalInput === "string"
                ? record.originalInput.slice(0, 180)
                : "",
    }));
}

export async function getHistoryRecord(userId, historyId) {
    const recordId = toHistoryObjectId(historyId);

    if (!recordId) {
        return null;
    }

    await ensureHistoryIndexes();

    const db = await getDb();

    const record = await db
        .collection(AUTH_COLLECTIONS.histories)
        .findOne({
            _id: recordId,
            userId: toUserObjectId(userId),
        });

    if (!record) {
        return null;
    }

    return {
        id: record._id.toString(),
        title: record.title,
        slot: record.slot,
        originalInput: record.originalInput,
        formattedOutput: record.formattedOutput,
        options: record.options,
        removedCount: record.removedCount,
        inputClassCount: record.inputClassCount,
        outputClassCount: record.outputClassCount,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
    };
}

export async function deleteHistoryRecord(userId, historyId) {
    const recordId = toHistoryObjectId(historyId);

    if (!recordId) {
        return false;
    }

    await ensureHistoryIndexes();

    const db = await getDb();
    const result = await db
        .collection(AUTH_COLLECTIONS.histories)
        .deleteOne({
            _id: recordId,
            userId: toUserObjectId(userId),
        });

    return result.deletedCount === 1;
}
