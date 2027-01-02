import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { countViewers } from "../src/lib/viewers";

test("viewers are counted once per browser, forgotten after a minute, and bots are ignored", async () => {
  const db = new PGlite();
  await db.exec(`CREATE TABLE site_settings (
    id TEXT PRIMARY KEY, key TEXT UNIQUE NOT NULL, value TEXT NOT NULL,
    "createdAt" TIMESTAMP NOT NULL, "updatedAt" TIMESTAMP NOT NULL
  );
  INSERT INTO site_settings VALUES ('1', 'about', 'keep', '2020-01-01', '2020-01-01'), ('2', 'xviewer:1', 'keep', '2020-01-01', '2020-01-01')`);
  const global = globalThis as typeof globalThis & { prisma?: unknown };
  const previous = global.prisma;
  global.prisma = {
    $queryRaw: async (parts: TemplateStringsArray, ...values: unknown[]) =>
      (await db.query(parts.reduce((sql, part, index) => `${sql}${index ? `$${index}` : ""}${part}`, ""), values)).rows,
  };
  const visit = (ip: string, agent: string) =>
    countViewers(new Request("https://example.invalid", { headers: { "x-forwarded-for": ip, "user-agent": agent } }));
  try {
    assert.equal(await visit("192.0.2.1", "Chrome"), 1);
    assert.equal(await visit("192.0.2.1", "Chrome"), 1);
    assert.equal(await visit("192.0.2.1", "iPhone"), 2);
    assert.equal(await visit("192.0.2.2", "Chrome"), 3);
    assert.equal(await visit("192.0.2.3", "Googlebot/2.1"), 3);
    const stored = JSON.stringify((await db.query("SELECT * FROM site_settings")).rows);
    assert.ok(!/192\.0\.2|Chrome|iPhone/.test(stored));

    await db.exec(`UPDATE site_settings SET "updatedAt" = NOW() - INTERVAL '2 minutes' WHERE starts_with(key, '_viewer:')`);
    assert.equal(await visit("192.0.2.1", "Chrome"), 1);
    assert.equal((await db.query("SELECT 1 FROM site_settings WHERE value = 'keep'")).rows.length, 2);
  } finally {
    global.prisma = previous;
    await db.close();
  }
});
