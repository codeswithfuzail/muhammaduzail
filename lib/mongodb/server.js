import "server-only";
import { MongoClient } from "mongodb";

const globalMongo = globalThis;

export async function getMongoDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MongoDB is not configured.");

  if (!globalMongo.portfolioMongoClientPromise) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
    globalMongo.portfolioMongoClientPromise = client.connect().catch((error) => {
      globalMongo.portfolioMongoClientPromise = undefined;
      throw error;
    });
  }

  const client = await globalMongo.portfolioMongoClientPromise;
  return process.env.MONGODB_DB ? client.db(process.env.MONGODB_DB) : client.db();
}
