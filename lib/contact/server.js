import "server-only";
import { createHash } from "node:crypto";
import { getMongoDatabase } from "../mongodb/server";

const IP_WINDOW_MS = 60 * 60 * 1000;
const IP_MAX_ATTEMPTS = Number(process.env.CONTACT_MAX_ATTEMPTS_PER_IP_PER_HOUR) || 8;
const IP_COOLDOWN_MS = (Number(process.env.CONTACT_SUBMISSION_COOLDOWN_SECONDS) || 45) * 1000;
const globalIndexes = globalThis;

export function hashValue(value) {
  return createHash("sha256").update(value).digest("hex");
}

export function getClientAddress(request) {
  const direct = request.headers.get("x-real-ip") || request.headers.get("x-vercel-forwarded-for");
  if (direct) return direct.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",").at(-1).trim() : "unknown";
}

async function ensureContactIndexes(db) {
  const key = "portfolioContactIndexes:" + db.databaseName;
  if (!globalIndexes[key]) {
    globalIndexes[key] = Promise.all([
      db.collection("contact_messages").createIndex({ email: 1, createdAt: -1 }),
      db.collection("contact_rate_limits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    ]).catch((error) => {
      globalIndexes[key] = undefined;
      throw error;
    });
  }
  await globalIndexes[key];
}

async function ensureRateRecord(collection, id, start, windowMs) {
  try {
    await collection.updateOne(
      { _id: id },
      {
        $setOnInsert: {
          windowStart: start,
          count: 0,
          lastAttemptAt: null,
          expiresAt: new Date(start.getTime() + windowMs + 60 * 60 * 1000),
        },
      },
      { upsert: true }
    );
  } catch (error) {
    if (error.code !== 11000) throw error;
  }
}

async function reserveAttempt(db, identifier, now) {
  const collection = db.collection("contact_rate_limits");
  const id = "contact:" + hashValue(identifier);
  const start = new Date(Math.floor(now.getTime() / IP_WINDOW_MS) * IP_WINDOW_MS);
  await ensureRateRecord(collection, id, start, IP_WINDOW_MS);
  await collection.updateOne(
    { _id: id, windowStart: { $lt: start } },
    { $set: { windowStart: start, count: 0, lastAttemptAt: null, expiresAt: new Date(start.getTime() + IP_WINDOW_MS + 60 * 60 * 1000) } }
  );

  const result = await collection.updateOne(
    {
      _id: id,
      windowStart: start,
      count: { $lt: IP_MAX_ATTEMPTS },
      $or: [
        { lastAttemptAt: { $exists: false } },
        { lastAttemptAt: null },
        { lastAttemptAt: { $lte: new Date(now.getTime() - IP_COOLDOWN_MS) } },
      ],
    },
    { $inc: { count: 1 }, $set: { lastAttemptAt: now } }
  );
  return result.modifiedCount === 1;
}

export async function submitContactMessage(request, payload) {
  const db = await getMongoDatabase();
  await ensureContactIndexes(db);
  const now = new Date();
  const normalizedEmail = payload.email.toLowerCase();
  if (!(await reserveAttempt(db, "ip:" + getClientAddress(request), now))) return { limited: true };
  if (!(await reserveAttempt(db, "email:" + normalizedEmail, now))) return { limited: true };

  const record = {
    name: payload.name,
    email: normalizedEmail,
    subject: payload.subject,
    message: payload.message,
    createdAt: now,
  };
  const result = await db.collection("contact_messages").insertOne(record);
  return { limited: false, record: { ...record, _id: result.insertedId } };
}
