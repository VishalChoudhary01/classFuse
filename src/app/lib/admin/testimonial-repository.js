import { ObjectId } from "mongodb";
import { AUTH_COLLECTIONS } from "@/app/lib/auth/auth-data";
import { getDb } from "@/app/lib/mongodb";
import { ensureTestimonialIndexes } from "@/app/lib/testimonials/testimonial-repository";

export const ADMIN_TESTIMONIAL_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "hidden",
  "withdrawn",
];

const REVIEWABLE_STATUSES = new Set(["approved", "rejected", "hidden"]);
const FILTER_STATUSES = new Set(["all", ...ADMIN_TESTIMONIAL_STATUSES]);

let adminIndexesPromise;

function toTestimonialObjectId(value) {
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

async function writeAdminAuditLog({
  actor,
  action,
  targetUserId,
  targetTestimonialId,
  metadata,
}) {
  const db = await getDb();

  await db.collection(AUTH_COLLECTIONS.adminAuditLogs).insertOne({
    actorUserId: String(actor.id),
    actorName: actor.name || null,
    action,
    targetUserId: targetUserId || null,
    targetTestimonialId: targetTestimonialId || null,
    metadata: metadata || {},
    createdAt: new Date(),
  });
}

export async function ensureAdminTestimonialIndexes() {
  if (!adminIndexesPromise) {
    adminIndexesPromise = (async () => {
      await ensureTestimonialIndexes();

      const db = await getDb();
      const auditLogs = db.collection(AUTH_COLLECTIONS.adminAuditLogs);

      await Promise.all([
        auditLogs.createIndex(
          { actorUserId: 1, createdAt: -1 },
          { name: "admin_audit_actor_created" },
        ),
        auditLogs.createIndex(
          { targetTestimonialId: 1, createdAt: -1 },
          { name: "admin_audit_testimonial_created" },
        ),
      ]);
    })();
  }

  try {
    await adminIndexesPromise;
  } catch (error) {
    adminIndexesPromise = undefined;
    throw error;
  }
}

export async function listAdminTestimonials({
  status = "pending",
  search = "",
  page = 1,
  limit = 20,
} = {}) {
  await ensureAdminTestimonialIndexes();

  const db = await getDb();
  const testimonials = db.collection(AUTH_COLLECTIONS.testimonials);

  const safeStatus = FILTER_STATUSES.has(status) ? status : "pending";
  const safePage = normalizePagination(page, 1, 1_000_000);
  const safeLimit = normalizePagination(limit, 20, 50);
  const normalizedSearch =
    typeof search === "string" ? search.trim().slice(0, 100) : "";

  const filter = {};

  if (safeStatus !== "all") {
    filter.status = safeStatus;
  }

  if (normalizedSearch) {
    const pattern = new RegExp(escapeRegExp(normalizedSearch), "i");

    filter.$or = [
      { content: pattern },
      { "attribution.name": pattern },
      { "attribution.role": pattern },
      { "attribution.company": pattern },
    ];
  }

  const [records, total] = await Promise.all([
    testimonials
      .find(filter)
      .sort({ submittedAt: -1 })
      .skip((safePage - 1) * safeLimit)
      .limit(safeLimit)
      .toArray(),
    testimonials.countDocuments(filter),
  ]);

  const userIds = [
    ...new Set(
      records.map((record) => record.userId?.toString()).filter(Boolean),
    ),
  ];
  const userObjectIds = userIds
    .filter((userId) => ObjectId.isValid(userId))
    .map((userId) => new ObjectId(userId));

  const [profiles, linkedAccounts, passwordCredentials] = await Promise.all([
    userIds.length
      ? db
          .collection(AUTH_COLLECTIONS.profiles)
          .find(
            { authUserId: { $in: userIds } },
            {
              projection: {
                authUserId: 1,
                name: 1,
                emailNormalized: 1,
                avatar: 1,
              },
            },
          )
          .toArray()
      : [],
    userObjectIds.length
      ? db
          .collection(AUTH_COLLECTIONS.accounts)
          .find(
            { userId: { $in: userObjectIds } },
            { projection: { userId: 1, provider: 1 } },
          )
          .toArray()
      : [],
    userIds.length
      ? db
          .collection(AUTH_COLLECTIONS.passwords)
          .find(
            { authUserId: { $in: userIds } },
            { projection: { authUserId: 1 } },
          )
          .toArray()
      : [],
  ]);

  const profileMap = new Map(
    profiles.map((profile) => [profile.authUserId, profile]),
  );
  const authProvidersMap = new Map();

  for (const account of linkedAccounts) {
    const ownerId = account.userId?.toString();
    if (!ownerId || typeof account.provider !== "string") continue;

    const providers = authProvidersMap.get(ownerId) || [];
    if (!providers.includes(account.provider)) providers.push(account.provider);
    authProvidersMap.set(ownerId, providers);
  }

  for (const credential of passwordCredentials) {
    const ownerId = credential.authUserId;
    if (!ownerId) continue;

    const providers = authProvidersMap.get(ownerId) || [];
    if (!providers.includes("credentials")) providers.push("credentials");
    authProvidersMap.set(ownerId, providers);
  }

  const items = records.map((record) => {
    const ownerId = record.userId?.toString();
    const profile = profileMap.get(ownerId);

    return {
      id: record._id.toString(),
      content: record.content,
      status: record.status,
      attributionConsent: record.attributionConsent === true,
      attribution: record.attribution || null,
      submittedAt: record.submittedAt,
      updatedAt: record.updatedAt,
      reviewedAt: record.reviewedAt || null,
      reviewedBy: record.reviewedBy || null,
      moderationNote: record.moderationNote || null,
      withdrawnAt: record.withdrawnAt || null,
      owner: {
        id: ownerId || null,
        name: profile?.name || "ClassFuse user",
        email: profile?.emailNormalized || null,
        avatar: profile?.avatar || null,
        authProviders: authProvidersMap.get(ownerId) || [],
      },
    };
  });

  return {
    items,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
    },
    filters: {
      status: safeStatus,
      search: normalizedSearch,
    },
  };
}

export async function updateAdminTestimonialStatus({
  actor,
  testimonialId,
  status,
  moderationNote,
}) {
  const recordId = toTestimonialObjectId(testimonialId);

  if (!recordId || !REVIEWABLE_STATUSES.has(status)) {
    return null;
  }

  await ensureAdminTestimonialIndexes();

  const db = await getDb();
  const testimonials = db.collection(AUTH_COLLECTIONS.testimonials);

  const previous = await testimonials.findOne({
    _id: recordId,
    withdrawnAt: null,
  });

  if (!previous) {
    return null;
  }

  const now = new Date();
  const note =
    typeof moderationNote === "string"
      ? moderationNote.trim().slice(0, 500) || null
      : null;

  const result = await testimonials.updateOne(
    {
      _id: recordId,
      status: previous.status,
      withdrawnAt: null,
    },
    {
      $set: {
        status,
        reviewedAt: now,
        reviewedBy: String(actor.id),
        moderationNote: note,
        updatedAt: now,
      },
    },
  );

  if (result.matchedCount !== 1) {
    return null;
  }

  const updated = await testimonials.findOne({ _id: recordId });

  await writeAdminAuditLog({
    actor,
    action: `testimonial.${status}`,
    targetUserId: previous.userId?.toString(),
    targetTestimonialId: recordId.toString(),
    metadata: {
      previousStatus: previous.status,
      newStatus: status,
      moderationNote: note,
    },
  });

  return {
    id: updated._id.toString(),
    status: updated.status,
    reviewedAt: updated.reviewedAt,
    reviewedBy: updated.reviewedBy,
    moderationNote: updated.moderationNote,
    updatedAt: updated.updatedAt,
  };
}

export async function deleteAdminTestimonial({ actor, testimonialId }) {
  const recordId = toTestimonialObjectId(testimonialId);

  if (!recordId) {
    return false;
  }

  await ensureAdminTestimonialIndexes();

  const db = await getDb();
  const testimonials = db.collection(AUTH_COLLECTIONS.testimonials);

  const previous = await testimonials.findOne({ _id: recordId });

  if (!previous) {
    return false;
  }

  const result = await testimonials.deleteOne({ _id: recordId });

  if (result.deletedCount !== 1) {
    return false;
  }

  await writeAdminAuditLog({
    actor,
    action: "testimonial.deleted",
    targetUserId: previous.userId?.toString(),
    targetTestimonialId: recordId.toString(),
    metadata: {
      previousStatus: previous.status,
    },
  });

  return true;
}
