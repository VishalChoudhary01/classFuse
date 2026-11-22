import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";

import { getDb } from "@/app/lib/mongodb";
import { AUTH_COLLECTIONS } from "@/app/lib/auth/auth-data";
import { getCurrentActiveUser } from "@/app/lib/auth/session";
import AccountsClient from "./AccountsClient";

export const runtime = "nodejs";

export default async function AccountSettingsPage() {
    const user = await getCurrentActiveUser();

    if (!user) {
        redirect("/?auth=login&callbackUrl=%2Fsettings%2Faccounts");
    }

    const db = await getDb();
    const userId = ObjectId.isValid(user.id)
        ? new ObjectId(user.id)
        : user.id;

    const [accounts, passwordCredential] = await Promise.all([
        db.collection(AUTH_COLLECTIONS.accounts)
            .find(
                { userId },
                { projection: { provider: 1, _id: 0 } }
            )
            .toArray(),
        db.collection(AUTH_COLLECTIONS.passwords).findOne(
            { authUserId: String(user.id) },
            { projection: { _id: 1 } }
        ),
    ]);

    const linkedProviders = accounts
        .map((account) => account.provider)
        .filter((provider) => typeof provider === "string");

    const availableProviders = {
        github: Boolean(
            process.env.AUTH_GITHUB_ID &&
            process.env.AUTH_GITHUB_SECRET
        ),
        google: Boolean(
            process.env.AUTH_GOOGLE_ID &&
            process.env.AUTH_GOOGLE_SECRET
        ),
    };

    return (
        <AccountsClient
            user={{
                name: user.name,
                email: user.email,
            }}
            linkedProviders={linkedProviders}
            availableProviders={availableProviders}
            hasPassword={Boolean(passwordCredential)}
        />
    );
}
