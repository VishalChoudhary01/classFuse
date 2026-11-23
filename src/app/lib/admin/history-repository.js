import { ObjectId } from "mongodb";
import { AUTH_COLLECTIONS, ensureAuthIndexes } from "@/app/lib/auth/auth-data";
import { ensureHistoryIndexes } from "@/app/lib/history/history-repository";
import { DATABASE_NAME, getDb, getMongoClient } from "@/app/lib/mongodb";

let adminHistoryIndexesPromise;

function toHistoryObjectId(value) {
  if (typeof value !== "string" || !/^[a-f\d]{24}$/i.test(value)) {
    return null;
  }

  return new ObjectId(value);
}

function toUserObjectId(value) {
  if (typeof value !== "string" || !/^[a-f\d]{24}$/i.test(value)) {
    return null;
  }

  return new ObjectId(value);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizePagination(value, fallback, maximum) {
  const number = Number(value);

  if (!Number.isInteger(number) || number < 1) {
    return fallback;
  }

  return Math.min(number, maximum);
}

export async function ensureAdminHistoryIndexes() {
  if (!adminHistoryIndexesPromise) {
    adminHistoryIndexesPromise = (async () => {
      await Promise.all([ensureAuthIndexes(), ensureHistoryIndexes()]);

      const db = await getDb();
      const histories = db.collection(AUTH_COLLECTIONS.histories);
      const auditLogs = db.collection(AUTH_COLLECTIONS.adminAuditLogs);

      await Promise.all([
        histories.createIndex(
          { createdAt: -1 },
          { name: "formatting_histories_admin_created" },
        ),
        histories.createIndex(
          { title: 1 },
          { name: "formatting_histories_admin_title" },
        ),
        auditLogs.createIndex(
          { targetHistoryId: 1, createdAt: -1 },
          { name: "admin_audit_history_created" },
        ),
      ]);
    })();
  }

  try {
    await adminHistoryIndexesPromise;
  } catch (error) {
    adminHistoryIndexesPromise = undefined;
    throw error;
  }
}

async function findMatchingOwnerIds(search) {
  if (!search) {
    return [];
  }

  const db = await getDb();
  const pattern = new RegExp(escapeRegExp(search), "i");
  const profiles = await db
    .collection(AUTH_COLLECTIONS.profiles)
    .find(
      {
        $or: [
          { name: pattern },
          { emailNormalized: pattern },
          { authUserId: pattern },
        ],
      },
      { projection: { authUserId: 1 } },
    )
    .limit(500)
    .toArray();

  return profiles
    .map((profile) => toUserObjectId(profile.authUserId))
    .filter(Boolean);
}

export async function listAdminHistoryRecords({
  search = "",
  userId = "",
  page = 1,
  limit = 20,
} = {}) {
  await ensureAdminHistoryIndexes();

  const db = await getDb();
  const histories = db.collection(AUTH_COLLECTIONS.histories);
  const safePage = normalizePagination(page, 1, 1_000_000);
  const safeLimit = normalizePagination(limit, 20, 50);
  const normalizedSearch =
    typeof search === "string" ? search.trim().slice(0, 100) : "";
  const normalizedUserId = typeof userId === "string" ? userId.trim() : "";

  const filter = {};
  const ownerId = normalizedUserId ? toUserObjectId(normalizedUserId) : null;

  if (normalizedUserId && !ownerId) {
    return {
      items: [],
      pagination: { page: safePage, limit: safeLimit, total: 0, totalPages: 0 },
      filters: { search: normalizedSearch, userId: normalizedUserId },
    };
  }

  if (ownerId) {
    filter.userId = ownerId;
  }

  if (normalizedSearch) {
    const pattern = new RegExp(escapeRegExp(normalizedSearch), "i");
    const matchingOwnerIds = await findMatchingOwnerIds(normalizedSearch);
    const alternatives = [{ title: pattern }];

    if (matchingOwnerIds.length) {
      alternatives.push({ userId: { $in: matchingOwnerIds } });
    }

    if (/^[a-f\d]{24}$/i.test(normalizedSearch)) {
      alternatives.push({ _id: new ObjectId(normalizedSearch) });
      alternatives.push({ userId: new ObjectId(normalizedSearch) });
    }

    filter.$or = alternatives;
  }

  const [records, total] = await Promise.all([
    histories
      .find(filter, {
        projection: {
          originalInput: 1,
          title: 1,
          slot: 1,
          options: 1,
          removedCount: 1,
          inputClassCount: 1,
          outputClassCount: 1,
          createdAt: 1,
          updatedAt: 1,
          userId: 1,
        },
      })
      .sort({ createdAt: -1 })
      .skip((safePage - 1) * safeLimit)
      .limit(safeLimit)
      .toArray(),
    histories.countDocuments(filter),
  ]);

  const ownerIds = [
    ...new Set(
      records.map((record) => record.userId?.toString()).filter(Boolean),
    ),
  ];
  const profiles = ownerIds.length
    ? await db
        .collection(AUTH_COLLECTIONS.profiles)
        .find(
          { authUserId: { $in: ownerIds } },
          { projection: { authUserId: 1, name: 1, emailNormalized: 1 } },
        )
        .toArray()
    : [];
  const profileMap = new Map(
    profiles.map((profile) => [profile.authUserId, profile]),
  );

  return {
    items: records.map((record) => {
      const owner = profileMap.get(record.userId?.toString());

      return {
        id: record._id.toString(),
        title: record.title || "Saved format",
        slot: record.slot,
        options: record.options || {},
        removedCount: record.removedCount || 0,
        inputClassCount: record.inputClassCount || 0,
        outputClassCount: record.outputClassCount || 0,
        createdAt: record.createdAt || null,
        updatedAt: record.updatedAt || null,
        preview:
          typeof record.originalInput === "string"
            ? record.originalInput.slice(0, 180)
            : "",
        owner: {
          id: record.userId?.toString() || null,
          name: owner?.name || "Deleted or unavailable user",
          email: owner?.emailNormalized || null,
        },
      };
    }),
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
    },
    filters: { search: normalizedSearch, userId: normalizedUserId },
  };
}

export async function getAdminHistoryRecord(historyId) {
  const recordId = toHistoryObjectId(historyId);

  if (!recordId) {
    return null;
  }

  await ensureAdminHistoryIndexes();

  const db = await getDb();
  const record = await db
    .collection(AUTH_COLLECTIONS.histories)
    .findOne({ _id: recordId });

  if (!record) {
    return null;
  }

  const profile = await db
    .collection(AUTH_COLLECTIONS.profiles)
    .findOne(
      { authUserId: record.userId?.toString() },
      { projection: { authUserId: 1, name: 1, emailNormalized: 1 } },
    );

  return {
    id: record._id.toString(),
    title: record.title || "Saved format",
    originalInput: record.originalInput || "",
    formattedOutput: record.formattedOutput || "",
    options: record.options || {},
    removedCount: record.removedCount || 0,
    inputClassCount: record.inputClassCount || 0,
    outputClassCount: record.outputClassCount || 0,
    slot: record.slot,
    createdAt: record.createdAt || null,
    updatedAt: record.updatedAt || null,
    owner: {
      id: record.userId?.toString() || null,
      name: profile?.name || "Deleted or unavailable user",
      email: profile?.emailNormalized || null,
    },
  };
}

export async function deleteAdminHistoryRecord({ actor, historyId }) {
  const recordId = toHistoryObjectId(historyId);

  if (!recordId) {
    return { ok: false, reason: "NOT_FOUND" };
  }

  await ensureAdminHistoryIndexes();

  const client = getMongoClient();
  const db = client.db(DATABASE_NAME);
  const session = client.startSession();
  let outcome = { ok: false, reason: "NOT_FOUND" };

  try {
    await session.withTransaction(async () => {
      const histories = db.collection(AUTH_COLLECTIONS.histories);
      const record = await histories.findOne({ _id: recordId }, { session });

      if (!record) {
        outcome = { ok: false, reason: "NOT_FOUND" };
        return;
      }

      const deleted = await histories.deleteOne({ _id: recordId }, { session });

      if (deleted.deletedCount !== 1) {
        outcome = { ok: false, reason: "CONFLICT" };
        return;
      }

      await db.collection(AUTH_COLLECTIONS.adminAuditLogs).insertOne(
        {
          actorUserId: String(actor.id),
          actorName: actor.name || null,
          action: "history.deleted",
          targetUserId: record.userId?.toString() || null,
          targetHistoryId: recordId.toString(),
          targetTestimonialId: null,
          metadata: {
            title: record.title || "Saved format",
            previousOwnerId: record.userId?.toString() || null,
          },
          createdAt: new Date(),
        },
        { session },
      );

      outcome = { ok: true };
    });
  } finally {
    await session.endSession();
  }

  return outcome;
}
