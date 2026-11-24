import { ObjectId } from "mongodb";
import { AUTH_COLLECTIONS, ensureAuthIndexes } from "@/app/lib/auth/auth-data";
import { getDb } from "@/app/lib/mongodb";

export const MIN_TESTIMONIAL_LENGTH = 20;
export const MAX_TESTIMONIAL_LENGTH = 1200;

let testimonialIndexesPromise;

function toUserObjectId(userId) {
  if (typeof userId !== "string" || !/^[a-f\d]{24}$/i.test(userId)) {
    throw new Error("The authenticated user ID is invalid.");
  }

  return new ObjectId(userId);
}

function toTestimonialObjectId(testimonialId) {
  if (
    typeof testimonialId !== "string" ||
    !/^[a-f\d]{24}$/i.test(testimonialId)
  ) {
    return null;
  }

  return new ObjectId(testimonialId);
}

function cleanOptionalText(value, maxLength = 80) {
  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.trim().slice(0, maxLength);

  return normalized || null;
}

function cleanAvatarUrl(value) {
  if (typeof value !== "string") {
    return null;
  }

  try {
    const url = new URL(value);

    return url.protocol === "https:" ? url.toString().slice(0, 2048) : null;
  } catch {
    return null;
  }
}

function buildAttribution(attribution, consent) {
  if (!consent) {
    return null;
  }

  return {
    name: cleanOptionalText(attribution?.name),
    avatarUrl: cleanAvatarUrl(attribution?.avatarUrl),
    role: cleanOptionalText(attribution?.role),
    company: cleanOptionalText(attribution?.company),
  };
}

function serializeOwnerTestimonial(record) {
  if (!record) {
    return null;
  }

  return {
    id: record._id.toString(),
    content: record.content,
    attributionConsent: record.attributionConsent === true,
    attribution: record.attribution || null,
    status: record.status,
    submittedAt: record.submittedAt,
    updatedAt: record.updatedAt,
    reviewedAt: record.reviewedAt || null,
    withdrawnAt: record.withdrawnAt || null,
  };
}

function serializePublicTestimonial(record) {
  const attribution =
    record.attributionConsent === true ? record.attribution : null;

  return {
    id: record._id.toString(),
    content: record.content,
    name: attribution?.name || "ClassFuse user",
    avatarUrl: attribution?.avatarUrl || null,
    role: attribution?.role || null,
    company: attribution?.company || null,
  };
}

export async function ensureTestimonialIndexes() {
  if (!testimonialIndexesPromise) {
    testimonialIndexesPromise = (async () => {
      await ensureAuthIndexes();

      const db = await getDb();
      const testimonials = db.collection(AUTH_COLLECTIONS.testimonials);

      await Promise.all([
        testimonials.createIndex(
          { userId: 1 },
          {
            unique: true,
            partialFilterExpression: { withdrawnAt: null },
            name: "testimonials_active_user_unique",
          },
        ),
        testimonials.createIndex(
          { status: 1, attributionConsent: 1, reviewedAt: -1 },
          { name: "testimonials_public_approved" },
        ),
        testimonials.createIndex(
          { status: 1, submittedAt: 1 },
          { name: "testimonials_moderation_queue" },
        ),
      ]);
    })();
  }

  try {
    await testimonialIndexesPromise;
  } catch (error) {
    testimonialIndexesPromise = undefined;
    throw error;
  }
}

export async function createTestimonialRecord({
  userId,
  content,
  attributionConsent,
  attribution,
}) {
  await ensureTestimonialIndexes();

  const db = await getDb();
  const testimonials = db.collection(AUTH_COLLECTIONS.testimonials);
  const now = new Date();
  const consent = attributionConsent === true;

  const record = {
    userId: toUserObjectId(userId),
    content,
    attributionConsent: consent,
    consentAt: consent ? now : null,
    attribution: buildAttribution(attribution, consent),
    status: "pending",
    submittedAt: now,
    createdAt: now,
    updatedAt: now,
    reviewedAt: null,
    reviewedBy: null,
    moderationNote: null,
    withdrawnAt: null,
  };

  const result = await testimonials.insertOne(record);

  return serializeOwnerTestimonial({
    ...record,
    _id: result.insertedId,
  });
}

export async function getOwnTestimonialRecord(userId) {
  await ensureTestimonialIndexes();

  const db = await getDb();
  const record = await db
    .collection(AUTH_COLLECTIONS.testimonials)
    .findOne({ userId: toUserObjectId(userId) }, { sort: { createdAt: -1 } });

  return serializeOwnerTestimonial(record);
}

export async function updateOwnTestimonialRecord({
  userId,
  testimonialId,
  content,
  attributionConsent,
  attribution,
}) {
  const recordId = toTestimonialObjectId(testimonialId);

  if (!recordId) {
    return null;
  }

  await ensureTestimonialIndexes();

  const db = await getDb();
  const testimonials = db.collection(AUTH_COLLECTIONS.testimonials);
  const now = new Date();
  const consent = attributionConsent === true;

  const result = await testimonials.updateOne(
    {
      _id: recordId,
      userId: toUserObjectId(userId),
      withdrawnAt: null,
    },
    {
      $set: {
        content,
        attributionConsent: consent,
        consentAt: consent ? now : null,
        attribution: buildAttribution(attribution, consent),
        status: "pending",
        submittedAt: now,
        updatedAt: now,
        reviewedAt: null,
        reviewedBy: null,
        moderationNote: null,
      },
    },
  );

  if (result.matchedCount !== 1) {
    return null;
  }

  const updatedRecord = await testimonials.findOne({ _id: recordId });

  return serializeOwnerTestimonial(updatedRecord);
}

export async function withdrawOwnTestimonialRecord({ userId, testimonialId }) {
  const recordId = toTestimonialObjectId(testimonialId);

  if (!recordId) {
    return false;
  }

  await ensureTestimonialIndexes();

  const db = await getDb();
  const result = await db.collection(AUTH_COLLECTIONS.testimonials).updateOne(
    {
      _id: recordId,
      userId: toUserObjectId(userId),
      withdrawnAt: null,
    },
    {
      $set: {
        status: "withdrawn",
        withdrawnAt: new Date(),
        updatedAt: new Date(),
      },
    },
  );

  return result.modifiedCount === 1;
}

export async function listPublicTestimonialRecords(limit = 12) {
  await ensureTestimonialIndexes();

  const db = await getDb();
  const safeLimit = Math.min(Math.max(Number(limit) || 12, 1), 24);

  const records = await db
    .collection(AUTH_COLLECTIONS.testimonials)
    .find(
      {
        status: "approved",
        withdrawnAt: null,
      },
      {
        projection: {
          content: 1,
          attribution: 1,
          attributionConsent: 1,
        },
      },
    )
    .sort({ reviewedAt: -1 })
    .limit(safeLimit)
    .toArray();

  return records.map(serializePublicTestimonial);
}
