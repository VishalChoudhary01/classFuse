import { getDb } from "@/app/lib/mongodb";

export const AUTH_COLLECTIONS = Object.freeze({
    users: "users",
    accounts: "accounts",
    profiles: "app_profiles",
    passwords: "password_credentials",
    actionTokens: "auth_action_tokens",
    rateLimits: "auth_rate_limits",
    histories: "formatting_histories",
});

export function normalizeEmail(value) {
    if (typeof value !== "string") {
        return "";
    }

    return value.trim().toLowerCase();
}

let indexesPromise;

export async function ensureAuthIndexes() {
    if (!indexesPromise) {
        indexesPromise = (async () => {
            const db = await getDb();

            await Promise.all([
                db.collection(AUTH_COLLECTIONS.users).createIndex(
                    { email: 1 },
                    {
                        unique: true,
                        partialFilterExpression: {
                            email: { $type: "string" },
                        },
                        name: "auth_users_email_unique",
                    }
                ),
                db.collection(AUTH_COLLECTIONS.accounts).createIndex(
                    { provider: 1, providerAccountId: 1 },
                    {
                        unique: true,
                        name: "auth_accounts_provider_identity_unique",
                    }
                ),
                db.collection(AUTH_COLLECTIONS.profiles).createIndex(
                    { authUserId: 1 },
                    {
                        unique: true,
                        name: "app_profiles_auth_user_unique",
                    }
                ),
                db.collection(AUTH_COLLECTIONS.passwords).createIndex(
                    { authUserId: 1 },
                    {
                        unique: true,
                        name: "password_credentials_user_unique",
                    }
                ),
                db.collection(AUTH_COLLECTIONS.passwords).createIndex(
                    { emailNormalized: 1 },
                    {
                        unique: true,
                        name: "password_credentials_email_unique",
                    }
                ),
                db.collection(AUTH_COLLECTIONS.actionTokens).createIndex(
                    { purpose: 1, tokenHash: 1 },
                    {
                        unique: true,
                        name: "auth_action_token_unique",
                    }
                ),
                db.collection(AUTH_COLLECTIONS.actionTokens).createIndex(
                    { expiresAt: 1 },
                    {
                        expireAfterSeconds: 0,
                        name: "auth_action_token_ttl",
                    }
                ),
                db.collection(AUTH_COLLECTIONS.rateLimits).createIndex(
                    { expiresAt: 1 },
                    {
                        expireAfterSeconds: 0,
                        name: "auth_rate_limit_ttl",
                    }
                ),
            ]);
        })();
    }

    try {
        await indexesPromise;
    } catch (error) {
        indexesPromise = undefined;
        throw error;
    }
}

export async function ensureApplicationProfile({
    authUserId,
    user,
    account,
}) {
    if (!authUserId) {
        throw new Error("An Auth.js user ID is required.");
    }

    await ensureAuthIndexes();

    const db = await getDb();
    const profiles = db.collection(AUTH_COLLECTIONS.profiles);
    const userId = String(authUserId);
    const now = new Date();

    const configuredAdminId = process.env.ADMIN_GITHUB_ID?.trim();
    const isConfiguredAdmin =
        account?.provider === "github" &&
        configuredAdminId &&
        String(account.providerAccountId) === configuredAdminId;

    const hasEmailVerification =
        user &&
        Object.prototype.hasOwnProperty.call(user, "emailVerified");

    await profiles.updateOne(
        { authUserId: userId },
        {
            $setOnInsert: {
                authUserId: userId,
                role: isConfiguredAdmin ? "admin" : "user",
                status: "active",
                ...(!hasEmailVerification ? { emailVerifiedAt: null } : {}),
                sessionVersion: 0,
                createdAt: now,
            },
            $set: {
                updatedAt: now,
                lastLoginAt: now,
                ...(user && Object.prototype.hasOwnProperty.call(user, "name")
                    ? { name: user.name || null }
                    : {}),
                ...(user && Object.prototype.hasOwnProperty.call(user, "image")
                    ? { avatar: user.image || null }
                    : {}),
                ...(user?.email
                    ? { emailNormalized: normalizeEmail(user.email) }
                    : {}),
                ...(hasEmailVerification
                    ? { emailVerifiedAt: user.emailVerified || null }
                    : {}),
            },
        },
        { upsert: true }
    );

    if (isConfiguredAdmin) {
        await profiles.updateOne(
            { authUserId: userId },
            {
                $set: {
                    role: "admin",
                    updatedAt: now,
                },
            }
        );
    }

    return profiles.findOne({ authUserId: userId });
}
