import { auth } from "@/auth";
import { getDb } from "@/app/lib/mongodb";
import {
    AUTH_COLLECTIONS,
    ensureAuthIndexes,
} from "@/app/lib/auth/auth-data";

export async function getCurrentActiveUser() {
    const session = await auth();
    const authUserId = session?.user?.id;

    if (!authUserId) {
        return null;
    }

    await ensureAuthIndexes();

    const db = await getDb();
    const profile = await db
        .collection(AUTH_COLLECTIONS.profiles)
        .findOne({ authUserId: String(authUserId) });

    if (
        !profile ||
        profile.status !== "active" ||
        profile.sessionVersion !== session.user.sessionVersion
    ) {
        return null;
    }

    return {
        id: profile.authUserId,
        email: session.user.email || null,
        name: profile.name || session.user.name || null,
        image: profile.avatar || session.user.image || null,
        role: profile.role,
        status: profile.status,
        sessionVersion: profile.sessionVersion,
    };
}

export async function requireActiveUser() {
    const user = await getCurrentActiveUser();

    if (!user) {
        const error = new Error("Authentication required.");
        error.code = "UNAUTHENTICATED";
        throw error;
    }

    return user;
}

export async function requireAdmin() {
    const user = await requireActiveUser();

    if (user.role !== "admin") {
        const error = new Error("Administrator access required.");
        error.code = "FORBIDDEN";
        throw error;
    }

    return user;
}
