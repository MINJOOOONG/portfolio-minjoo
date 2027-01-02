import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { countViewers } from "../src/lib/viewers";

test("viewers are counted once per tab, forgotten after a minute, and bots are ignored", async () => {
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
  const tab = (n: number) => `00000000-0000-4000-8000-00000000000${n}`;
  try {
    assert.equal(await countViewers("Chrome", tab(1)), 1);
    assert.equal(await countViewers("Chrome", tab(1)), 1);
    assert.equal(await countViewers("Chrome", tab(2)), 2);
    assert.equal(await countViewers("iPhone", tab(3)), 3);
    assert.equal(await countViewers("Googlebot/2.1", tab(4)), 3);
    assert.equal(await countViewers("Chrome", "not a tab id"), 3);
    assert.equal(await countViewers("Chrome", ""), 3);
    const stored = JSON.stringify((await db.query("SELECT * FROM site_settings")).rows);
    assert.ok(!/00000000-0000|Chrome|iPhone/.test(stored));

    await db.exec(`UPDATE site_settings SET "updatedAt" = NOW() - INTERVAL '2 minutes' WHERE starts_with(key, '_viewer:')`);
    assert.equal(await countViewers("Chrome", tab(1)), 1);
    assert.equal((await db.query("SELECT 1 FROM site_settings WHERE value = 'keep'")).rows.length, 2);
  } finally {
    global.prisma = previous;
    await db.close();
  }
});
