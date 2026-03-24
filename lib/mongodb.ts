import mongoose, { Mongoose } from 'mongoose';

/**
 * Global cache for the Mongoose connection to prevent multiple connections
 * during development hot reloads in Next.js.
 */
declare global {
  var mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  };
}

/**
 * Environment variable for MongoDB connection URI.
 * Ensure this is set in your .env.local file.
 */
const MONGODB_URI: string = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

/**
 * Cached connection object to reuse across requests.
 */
let cached: {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
} = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
  global.mongoose = cached;
}

/**
 * Connects to MongoDB using Mongoose with connection caching.
 * This function ensures a single connection is maintained across
 * hot reloads in development and handles connection reuse in production.
 *
 * @returns Promise<Mongoose> - The Mongoose connection instance
 */
async function connectToDatabase(): Promise<Mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log('Connected to MongoDB');
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectToDatabase;