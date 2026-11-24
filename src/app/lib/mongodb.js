import { MongoClient } from "mongodb";

const globalForMongo = globalThis;
const MONGO_CACHE_KEY = "__classFuseMongoClient";

function getMongoUri() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new Error("MONGODB_URI is required to use ClassFuse authentication.");
  }

  return uri;
}

/*
 * Keep one client per warm serverless instance. The synchronous getter is
 * retained for existing API routes that use getMongoClient().db(...).
 */
function getMongoEntry() {
  const uri = getMongoUri();
  const cached = globalForMongo[MONGO_CACHE_KEY];

  if (cached?.uri === uri && cached?.client) {
    return cached;
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 10,
    minPoolSize: 0,
    maxIdleTimeMS: 60_000,
    connectTimeoutMS: 10_000,
    serverSelectionTimeoutMS: 10_000,
    appName: "ClassFuse",
  });

  const entry = { uri, client, promise: null };

  // If MongoDB closes this topology after a network failure, discard this
  // exact cache entry so the next request can create a fresh client.
  client.on("topologyClosed", () => {
    if (globalForMongo[MONGO_CACHE_KEY] === entry) {
      delete globalForMongo[MONGO_CACHE_KEY];
    }
  });

  globalForMongo[MONGO_CACHE_KEY] = entry;
  return entry;
}

/**
 * Synchronous client access for existing database routes.
 * The MongoDB driver connects lazily when an operation is first executed.
 */
export function getMongoClient() {
  return getMongoEntry().client;
}

/**
 * Auth.js adapter uses a shared connection promise so concurrent sign-in
 * requests do not race multiple connect() calls. A failed connection is
 * removed from the global cache, allowing a later request to retry cleanly.
 */
export function getConnectedMongoClient() {
  const entry = getMongoEntry();

  if (!entry.promise) {
    entry.promise = entry.client
      .connect()
      .then(() => entry.client)
      .catch(async (error) => {
        if (globalForMongo[MONGO_CACHE_KEY] === entry) {
          delete globalForMongo[MONGO_CACHE_KEY];
        }

        await entry.client.close().catch(() => {});
        throw error;
      });
  }

  return entry.promise;
}

export const DATABASE_NAME = process.env.MONGODB_DB?.trim() || "classfuse";

export async function getDb() {
  const client = await getConnectedMongoClient();
  return client.db(DATABASE_NAME);
}
