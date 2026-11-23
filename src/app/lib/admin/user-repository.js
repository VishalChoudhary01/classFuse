import { ObjectId } from "mongodb";
import { AUTH_COLLECTIONS, ensureAuthIndexes } from "@/app/lib/auth/auth-data";
import { DATABASE_NAME, getDb, getMongoClient } from "@/app/lib/mongodb";

const USER_STATUSES = new Set(["all", "active", "suspended"]);
const USER_ROLES = new Set(["all", "user", "admin"]);

let adminUserIndexesPromise;

function toUserObjectId(userId) {
  if (typeof userId !== "string" || !/^[a-f\d]{24}$/i.test(userId)) {
    return null;
  }

  return new ObjectId(userId);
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

async function ensureAdminUserIndexes() {
  if (!adminUserIndexesPromise) {
    adminUserIndexesPromise = (async () => {
      await ensureAuthIndexes();

      const db = await getDb();

      await db
        .collection(AUTH_COLLECTIONS.profiles)
        .createIndex(
          { status: 1, createdAt: -1 },
          { name: "app_profiles_status_created" },
        );
      await db
        .collection(AUTH_COLLECTIONS.profiles)
        .createIndex(
          { emailNormalized: 1 },
          { name: "app_profiles_email_normalized" },
        );
    })();
  }

  try {
    await adminUserIndexesPromise;
  } catch (error) {
    adminUserIndexesPromise = undefined;
    throw error;
  }
}

async function getActivityMaps(userIds) {
  if (!userIds.length) {
    return {
      historyCounts: new Map(),
      testimonialCounts: new Map(),
      activityAvailable: true,
    };
  }

  const db = await getDb();
  const objectIds = userIds.map(toUserObjectId).filter(Boolean);

  if (!objectIds.length) {
    return {
      historyCounts: new Map(),
      testimonialCounts: new Map(),
      activityAvailable: false,
    };
  }

  const [historyResult, testimonialResult] = await Promise.allSettled([
    db
      .collection(AUTH_COLLECTIONS.histories)
      .aggregate([
        { $match: { userId: { $in: objectIds } } },
        { $group: { _id: "$userId", count: { $sum: 1 } } },
      ])
      .toArray(),
    db
      .collection(AUTH_COLLECTIONS.testimonials)
      .aggregate([
        { $match: { userId: { $in: objectIds } } },
        { $group: { _id: "$userId", count: { $sum: 1 } } },
      ])
      .toArray(),
  ]);

  const historyRows =
    historyResult.status === "fulfilled" ? historyResult.value : [];
  const testimonialRows =
    testimonialResult.status === "fulfilled" ? testimonialResult.value : [];

  return {
    historyCounts: new Map(
      historyRows.map((row) => [row._id.toString(), row.count]),
    ),
    testimonialCounts: new Map(
      testimonialRows.map((row) => [row._id.toString(), row.count]),
    ),
    activityAvailable:
      historyResult.status === "fulfilled" &&
      testimonialResult.status === "fulfilled",
  };
}

async function writeAdminAuditLog({
  actor,
  action,
  targetUserId,
  metadata,
  session,
}) {
  const db = await getDb();

  await db.collection(AUTH_COLLECTIONS.adminAuditLogs).insertOne(
    {
      actorUserId: String(actor.id),
      actorName: actor.name || null,
      action,
      targetUserId: targetUserId || null,
      targetHistoryId: null,
      targetTestimonialId: null,
      metadata: metadata || {},
      createdAt: new Date(),
    },
    session ? { session } : {},
  );
}

export async function listAdminUsers({
  status = "all",
  role = "all",
  search = "",
  page = 1,
  limit = 20,
} = {}) {
  await ensureAdminUserIndexes();

  const db = await getDb();
  const profiles = db.collection(AUTH_COLLECTIONS.profiles);

  const safeStatus = USER_STATUSES.has(status) ? status : "all";
  const safeRole = USER_ROLES.has(role) ? role : "all";
  const safePage = normalizePagination(page, 1, 1_000_000);
  const safeLimit = normalizePagination(limit, 20, 50);
  const normalizedSearch =
    typeof search === "string" ? search.trim().slice(0, 100) : "";

  const filter = {};

  if (safeStatus !== "all") {
    filter.status = safeStatus;
  }

  if (safeRole !== "all") {
    filter.role = safeRole;
  }

  if (normalizedSearch) {
    const pattern = new RegExp(escapeRegExp(normalizedSearch), "i");

    filter.$or = [
      { name: pattern },
      { emailNormalized: pattern },
      { authUserId: pattern },
    ];
  }

  const [records, total, totalUsers, activeUsers, suspendedUsers] =
    await Promise.all([
      profiles
        .find(filter, {
          projection: {
            authUserId: 1,
            name: 1,
            emailNormalized: 1,
            avatar: 1,
            role: 1,
            status: 1,
            createdAt: 1,
            updatedAt: 1,
            lastLoginAt: 1,
          },
        })
        .sort({ createdAt: -1 })
        .skip((safePage - 1) * safeLimit)
        .limit(safeLimit)
        .toArray(),
      profiles.countDocuments(filter),
      profiles.countDocuments({}),
      profiles.countDocuments({ status: "active" }),
      profiles.countDocuments({ status: "suspended" }),
    ]);

  const userIds = records.map((profile) => profile.authUserId).filter(Boolean);
  const { historyCounts, testimonialCounts, activityAvailable } =
    await getActivityMaps(userIds);

  const items = records.map((profile) => ({
    id: profile.authUserId,
    name: profile.name || "ClassFuse user",
    email: profile.emailNormalized || null,
    avatar: profile.avatar || null,
    role: profile.role || "user",
    status: profile.status || "unknown",
    createdAt: profile.createdAt || null,
    updatedAt: profile.updatedAt || null,
    lastLoginAt: profile.lastLoginAt || null,
    historyCount: activityAvailable
      ? historyCounts.get(profile.authUserId) || 0
      : null,
    testimonialCount: activityAvailable
      ? testimonialCounts.get(profile.authUserId) || 0
      : null,
  }));

  return {
    items,
    summary: {
      total: totalUsers,
      active: activeUsers,
      suspended: suspendedUsers,
      matches: total,
    },
    dataQuality: {
      activityAvailable,
    },
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
    },
    filters: {
      status: safeStatus,
      role: safeRole,
      search: normalizedSearch,
    },
  };
}

export async function getAdminUserDetail(userId) {
  const ownerId = toUserObjectId(userId);

  if (!ownerId) {
    return null;
  }

  await ensureAdminUserIndexes();

  const db = await getDb();

  const [profile, authUser, accounts, passwordCredential] = await Promise.all([
    db.collection(AUTH_COLLECTIONS.profiles).findOne({ authUserId: userId }),
    db
      .collection(AUTH_COLLECTIONS.users)
      .findOne(
        { _id: ownerId },
        { projection: { name: 1, email: 1, emailVerified: 1, image: 1 } },
      ),
    db
      .collection(AUTH_COLLECTIONS.accounts)
      .find({ userId: ownerId }, { projection: { provider: 1, type: 1 } })
      .toArray(),
    db
      .collection(AUTH_COLLECTIONS.passwords)
      .findOne({ authUserId: userId }, { projection: { authUserId: 1 } }),
  ]);

  if (!profile || !authUser) {
    return null;
  }

  const [historyCount, testimonialCount, recentHistories, recentTestimonials] =
    await Promise.all([
      db
        .collection(AUTH_COLLECTIONS.histories)
        .countDocuments({ userId: ownerId }),
      db
        .collection(AUTH_COLLECTIONS.testimonials)
        .countDocuments({ userId: ownerId }),
      db
        .collection(AUTH_COLLECTIONS.histories)
        .find(
          { userId: ownerId },
          {
            projection: {
              title: 1,
              slot: 1,
              createdAt: 1,
              inputClassCount: 1,
              outputClassCount: 1,
              removedCount: 1,
            },
          },
        )
        .sort({ createdAt: -1 })
        .limit(5)
        .toArray(),
      db
        .collection(AUTH_COLLECTIONS.testimonials)
        .find(
          { userId: ownerId },
          {
            projection: {
              content: 1,
              status: 1,
              attributionConsent: 1,
              submittedAt: 1,
              updatedAt: 1,
              withdrawnAt: 1,
            },
          },
        )
        .sort({ submittedAt: -1 })
        .limit(5)
        .toArray(),
    ]);

  return {
    id: userId,
    name: profile.name || authUser.name || "ClassFuse user",
    email: profile.emailNormalized || authUser.email || null,
    avatar: profile.avatar || authUser.image || null,
    emailVerified: Boolean(authUser.emailVerified),
    role: profile.role || "user",
    status: profile.status || "unknown",
    sessionVersion: profile.sessionVersion || 0,
    createdAt: profile.createdAt || null,
    updatedAt: profile.updatedAt || null,
    lastLoginAt: profile.lastLoginAt || null,
    authProviders: accounts.map((account) => account.provider),
    hasPasswordCredential: Boolean(passwordCredential),
    activity: { historyCount, testimonialCount },
    recentHistories: recentHistories.map((record) => ({
      id: record._id.toString(),
      title: record.title || "Saved format",
      slot: record.slot,
      createdAt: record.createdAt,
      inputClassCount: record.inputClassCount || 0,
      outputClassCount: record.outputClassCount || 0,
      removedCount: record.removedCount || 0,
    })),
    recentTestimonials: recentTestimonials.map((record) => ({
      id: record._id.toString(),
      content: record.content,
      status: record.status,
      attributionConsent: record.attributionConsent === true,
      submittedAt: record.submittedAt,
      updatedAt: record.updatedAt,
      withdrawnAt: record.withdrawnAt || null,
    })),
  };
}

export async function updateAdminUserStatus({ actor, userId, status }) {
  if (!["active", "suspended"].includes(status)) {
    return { ok: false, reason: "INVALID_STATUS" };
  }

  if (String(actor.id) === userId) {
    return { ok: false, reason: "CANNOT_CHANGE_SELF" };
  }

  const ownerId = toUserObjectId(userId);

  if (!ownerId) {
    return { ok: false, reason: "NOT_FOUND" };
  }

  await ensureAdminUserIndexes();

  const client = getMongoClient();
  const db = client.db(DATABASE_NAME);
  const session = client.startSession();
  let outcome = { ok: false, reason: "NOT_FOUND" };

  try {
    await session.withTransaction(async () => {
      const profiles = db.collection(AUTH_COLLECTIONS.profiles);
      const previous = await profiles.findOne(
        { authUserId: userId, role: "user" },
        { session },
      );

      if (!previous) {
        outcome = { ok: false, reason: "NOT_FOUND" };
        return;
      }

      if (previous.status === status) {
        outcome = { ok: true, unchanged: true, status };
        return;
      }

      const result = await profiles.updateOne(
        { authUserId: userId, role: "user", status: previous.status },
        {
          $inc: { sessionVersion: 1 },
          $set: { status, updatedAt: new Date() },
        },
        { session },
      );

      if (result.modifiedCount !== 1) {
        outcome = { ok: false, reason: "CONFLICT" };
        return;
      }

      await writeAdminAuditLog({
        actor,
        action: status === "suspended" ? "user.suspended" : "user.reactivated",
        targetUserId: userId,
        metadata: { previousStatus: previous.status, newStatus: status },
        session,
      });

      outcome = { ok: true, status };
    });
  } finally {
    await session.endSession();
  }

  return outcome;
}

export async function deleteAdminUser({ actor, userId }) {
  const ownerId = toUserObjectId(userId);

  if (!ownerId) {
    return { ok: false, reason: "NOT_FOUND" };
  }

  if (String(actor.id) === userId) {
    return { ok: false, reason: "CANNOT_DELETE_SELF" };
  }

  await ensureAdminUserIndexes();

  const client = getMongoClient();
  const db = client.db(DATABASE_NAME);
  const session = client.startSession();
  let outcome = { ok: false, reason: "NOT_FOUND" };

  try {
    await session.withTransaction(async () => {
      const profiles = db.collection(AUTH_COLLECTIONS.profiles);
      const profile = await profiles.findOne(
        { authUserId: userId, role: "user" },
        { session },
      );

      if (!profile) {
        outcome = { ok: false, reason: "NOT_FOUND" };
        return;
      }

      const now = new Date();

      await db
        .collection(AUTH_COLLECTIONS.histories)
        .deleteMany({ userId: ownerId }, { session });
      await db
        .collection(AUTH_COLLECTIONS.testimonials)
        .deleteMany({ userId: ownerId }, { session });
      await db
        .collection(AUTH_COLLECTIONS.accounts)
        .deleteMany({ userId: ownerId }, { session });
      await db
        .collection(AUTH_COLLECTIONS.passwords)
        .deleteMany({ authUserId: userId }, { session });
      await db
        .collection(AUTH_COLLECTIONS.actionTokens)
        .deleteMany({ authUserId: userId }, { session });
      await db
        .collection(AUTH_COLLECTIONS.users)
        .deleteOne({ _id: ownerId }, { session });
      await profiles.deleteOne({ _id: profile._id }, { session });

      await writeAdminAuditLog({
        actor,
        action: "user.deleted",
        targetUserId: userId,
        metadata: {
          deletedAt: now,
          removedProfile: true,
          relatedDataPurged: true,
        },
        session,
      });

      outcome = { ok: true };
    });
  } finally {
    await session.endSession();
  }

  return outcome;
}
