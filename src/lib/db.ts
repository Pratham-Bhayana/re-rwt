import mongoose from "mongoose";

type Cache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalForDb = globalThis as typeof globalThis & { __rwtMongo?: Cache };

function cache(): Cache {
  if (!globalForDb.__rwtMongo) {
    globalForDb.__rwtMongo = { conn: null, promise: null };
  }
  return globalForDb.__rwtMongo;
}

export async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set");
  }

  const store = cache();
  if (store.conn) return store.conn;

  if (!store.promise) {
    store.promise = mongoose.connect(uri, {
      bufferCommands: false,
      maxPoolSize: 10,
      minPoolSize: 1,
      serverSelectionTimeoutMS: 8000,
      maxIdleTimeMS: 60_000,
    });
  }

  try {
    store.conn = await store.promise;
  } catch (error) {
    store.promise = null;
    throw error;
  }

  return store.conn;
}
