import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { consumeRateLimit } from "../src/lib/rate-limit";

// Exercise the actual PostgreSQL statements in an isolated embedded database.
// The adapter below covers only the Prisma operations used by these services.
function adapter(db: Pick<PGlite, "query">) {
  const siteSetting = {
    async deleteMany() { return { count: 0 }; },
  };
  const rawQuery = async (parts: TemplateStringsArray, ...values: unknown[]) => {
    const sql = parts.reduce((text, part, index) => text + (index ? `$${index}` : "") + part, "");
    return (await db.query(sql, values)).rows;
  };
  return { siteSetting, $queryRaw: rawQuery };
}

test("database-backed limits share persistent state safely", async () => {
  const db = new PGlite();
  await db.exec(`CREATE TABLE site_settings (
    id TEXT PRIMARY KEY, key TEXT UNIQUE NOT NULL, value TEXT NOT NULL,
    "createdAt" TIMESTAMP NOT NULL, "updatedAt" TIMESTAMP NOT NULL
  )`);
  const global = globalThis as typeof globalThis & { prisma?: unknown };
  const previous = global.prisma;
  global.prisma = adapter(db);
  try {
    const policy = { scope: "test", limit: 3, windowMs: 60_000 };
    const buckets = await Promise.all(Array.from({ length: 12 }, () => consumeRateLimit("one-client", policy)));
    assert.equal(buckets.filter(bucket => bucket.count <= 3).length, 3);
    assert.equal(new Set(buckets.map(bucket => bucket.resetAt)).size, 1);
    assert.equal((await consumeRateLimit("other-client", policy)).count, 1);
    await db.query("UPDATE site_settings SET value=$1 WHERE key=$2", [JSON.stringify({ count: 4, resetAt: 0 }), "_rate_limit:test:one-client"]);
    assert.equal((await consumeRateLimit("one-client", policy)).count, 1);
  } finally {
    global.prisma = previous;
    await db.close();
  }
});
