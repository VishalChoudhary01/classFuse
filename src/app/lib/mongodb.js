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
 * Keep one connected client per warm serverless instance.
 *
 * A failed initial MongoDB connection closes the driver's topology. Do not
 * leave that failed client in globalThis: doing so makes every later request
 * reuse a permanently closed topology and fail with MongoTopologyClosedError.
 *
 * Share the connection promise so concurrent requests cannot race multiple
 * connection attempts against the same client.
 */
function createMongoClient(uri) {
  const client = new MongoClient(uri, {
    maxPoolSize: 10,
    minPoolSize: 0,
    maxIdleTimeMS: 60_000,
    connectTimeoutMS: 10_000,
    serverSelectionTimeoutMS: 10_000,
    appName: "ClassFuse",
  });

  const entry = {
    uri,
    client,
    promise: null,
  };

  // If the driver closes this topology after a later network failure, remove
  // only this exact cache entry. The next request will create a fresh client.
  client.on("topologyClosed", () => {
    if (globalForMongo[MONGO_CACHE_KEY] === entry) {
      delete globalForMongo[MONGO_CACHE_KEY];
    }
  });

  entry.promise = Promise.resolve()
    .then(() => client.connect())
    .then(() => client)
    .catch(async (error) => {
      if (globalForMongo[MONGO_CACHE_KEY] === entry) {
        delete globalForMongo[MONGO_CACHE_KEY];
      }

      // A failed connect closes the topology. Dispose this failed client so
      // it cannot be reused, while preserving the original connection error.
      await client.close().catch(() => {});
      throw error;
    });

  globalForMongo[MONGO_CACHE_KEY] = entry;
  return entry.promise;
}

/**
 * Returns a shared, connected MongoDB client. When a connection attempt fails,
 * its cache entry is discarded so a later request can retry with a fresh client.
 */
export function getMongoClient() {
  const uri = getMongoUri();
  const cached = globalForMongo[MONGO_CACHE_KEY];

  if (cached?.uri === uri && cached?.promise) {
    return cached.promise;
  }

  return createMongoClient(uri);
}

export const DATABASE_NAME = process.env.MONGODB_DB?.trim() || "classfuse";

export async function getDb() {
  const client = await getMongoClient();
  return client.db(DATABASE_NAME);
}
