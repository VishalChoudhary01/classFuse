import { MongoClient } from "mongodb";

const globalForMongo = globalThis;

function getMongoUri() {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error(
            "MONGODB_URI is required to use ClassFuse authentication."
        );
    }

    return uri;
}

/*
 * Reuse one unconnected MongoClient instance across serverless invocations
 * and Next.js hot reload. The Auth.js adapter connects only when it needs
 * to read or write authentication records.
 */
export function getMongoClient() {
    const uri = getMongoUri();
    const cached = globalForMongo.__classFuseMongoClient;

    if (cached?.uri === uri && cached.client) {
        return cached.client;
    }

    const client = new MongoClient(uri, {
        maxPoolSize: 10,
        minPoolSize: 0,
        serverSelectionTimeoutMS: 5000,
        appName: "ClassFuse",
    });

    globalForMongo.__classFuseMongoClient = {
        uri,
        client,
    };

    return client;
}

export const DATABASE_NAME =
    process.env.MONGODB_DB?.trim() || "classfuse";

export async function getDb() {
    return getMongoClient().db(DATABASE_NAME);
}
