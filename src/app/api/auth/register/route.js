import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import {
  AUTH_COLLECTIONS,
  ensureAuthIndexes,
  normalizeEmail,
} from "@/app/lib/auth/auth-data";
import { hashPassword } from "@/app/lib/auth/passwords";
import { checkAuthRateLimit } from "@/app/lib/auth/rate-limit";
import { issueAuthActionToken } from "@/app/lib/auth/tokens";
import { sendVerificationEmail } from "@/app/lib/email/gmail";
import { getDb } from "@/app/lib/mongodb";

export const runtime = "nodejs";

const GENERIC_ACCEPTED_MESSAGE =
  "If this email can be registered, a verification link will be sent.";

function jsonError(message, status) {
  return NextResponse.json({ error: message }, { status });
}

function logRegistrationFailure(label, error) {
  const rawMessage =
    typeof error?.message === "string" ? error.message : "Unknown error";

  const safeMessage = rawMessage
    .replace(/(mongodb(?:\+srv)?:\/\/)[^@\s]+@/gi, "$1[redacted]@")
    .replace(/(password|secret|token)=([^\s&]+)/gi, "$1=[redacted]")
    .slice(0, 500);

  console.error(`[ClassFuse] ${label}`, {
    name: error?.name || "UnknownError",
    code: error?.code ?? null,
    message: safeMessage,
  });
}

export async function POST(request) {
  try {
    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf8") > 8192) {
      return jsonError("Request body is too large.", 413);
    }

    let body;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonError("Invalid request body.", 400);
    }

    const email = normalizeEmail(body?.email);
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const password = body?.password;

    if (
      !email ||
      email.length > 320 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return jsonError("Enter a valid email address.", 400);
    }

    if (name.length < 2 || name.length > 80) {
      return jsonError("Enter a name between 2 and 80 characters.", 400);
    }

    if (
      typeof password !== "string" ||
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 1024
    ) {
      return jsonError("Use a password with at least 8 characters.", 400);
    }

    const limit = await checkAuthRateLimit({
      request,
      scope: "registration",
      identifier: email,
      maxAttempts: 5,
      windowMs: 60 * 60 * 1000,
    });

    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: "Too many attempts. Try again later.",
          retryAfter: limit.retryAfter,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(limit.retryAfter),
          },
        },
      );
    }

    await ensureAuthIndexes();

    const db = await getDb();
    const users = db.collection(AUTH_COLLECTIONS.users);
    const existingUser = await users.findOne(
      { email },
      {
        projection: {
          _id: 1,
          name: 1,
          email: 1,
          emailVerified: 1,
        },
      },
    );

    if (existingUser) {
      // A retry for an unverified password account should be able to deliver
      // another link. Keep the response identical so account existence is not
      // exposed to unauthenticated callers.
      if (!existingUser.emailVerified) {
        const existingAuthUserId = String(existingUser._id);
        const existingCredential = await db
          .collection(AUTH_COLLECTIONS.passwords)
          .findOne(
            {
              authUserId: existingAuthUserId,
              emailNormalized: email,
            },
            { projection: { authUserId: 1 } },
          );

        if (existingCredential) {
          try {
            const token = await issueAuthActionToken({
              authUserId: existingAuthUserId,
              purpose: "verify-email",
              expiresInMs: 30 * 60 * 1000,
            });

            await sendVerificationEmail({
              email: existingUser.email || email,
              name: existingUser.name || name,
              token,
            });
          } catch (error) {
            logRegistrationFailure(
              "Verification email resend failed:",
              error,
            );
          }
        }
      }

      return NextResponse.json(
        { message: GENERIC_ACCEPTED_MESSAGE },
        { status: 202 },
      );
    }

    const now = new Date();
    const passwordHash = await hashPassword(password);
    let authUserId;

    try {
      const userResult = await users.insertOne({
        name,
        email,
        emailVerified: null,
        image: null,
      });

      authUserId = String(userResult.insertedId);

      await db.collection(AUTH_COLLECTIONS.profiles).insertOne({
        authUserId,
        emailNormalized: email,
        name,
        avatar: null,
        role: "user",
        status: "active",
        emailVerifiedAt: null,
        sessionVersion: 0,
        createdAt: now,
        updatedAt: now,
        lastLoginAt: null,
      });

      await db.collection(AUTH_COLLECTIONS.passwords).insertOne({
        authUserId,
        emailNormalized: email,
        passwordHash,
        passwordUpdatedAt: now,
        createdAt: now,
        updatedAt: now,
      });

      const token = await issueAuthActionToken({
        authUserId,
        purpose: "verify-email",
        expiresInMs: 30 * 60 * 1000,
      });

      try {
        await sendVerificationEmail({
          email,
          name,
          token,
        });
      } catch (error) {
        // Keep the unverified account and token so the user can retry from
        // the resend-verification action. Only database/setup failures should
        // roll back the partially-created account records.
        logRegistrationFailure(
          "Verification email could not be delivered; pending account retained:",
          error,
        );
      }
    } catch (error) {
      if (authUserId) {
        await Promise.allSettled([
          users.deleteOne({ _id: new ObjectId(authUserId) }),
          db.collection(AUTH_COLLECTIONS.profiles).deleteOne({ authUserId }),
          db.collection(AUTH_COLLECTIONS.passwords).deleteOne({ authUserId }),
          db
            .collection(AUTH_COLLECTIONS.actionTokens)
            .deleteMany({ authUserId }),
        ]);
      }

      if (error?.code === 11000) {
        return NextResponse.json(
          { message: GENERIC_ACCEPTED_MESSAGE },
          { status: 202 },
        );
      }

      logRegistrationFailure("Registration could not be completed:", error);

      return jsonError(
        "Registration is temporarily unavailable. Try again later.",
        503,
      );
    }

    return NextResponse.json(
      { message: GENERIC_ACCEPTED_MESSAGE },
      { status: 202 },
    );
  } catch (error) {
    logRegistrationFailure("Registration request failed:", error);

    return jsonError(
      "Registration is temporarily unavailable. Try again later.",
      503,
    );
  }
}
