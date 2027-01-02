import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { addGuestbookEntry, listGuestbookEntries, parseGuestbookEntry } from "../src/lib/guestbook";

test("guestbook input is trimmed, limited, and refuses links and abuse", () => {
  assert.deepEqual(parseGuestbookEntry({ name: "  민주\u202E ", message: "반가워요\n\n또 올게요", extra: 1 }), {
    name: "민주",
    message: "반가워요 또 올게요",
  });
  assert.equal(parseGuestbookEntry({ name: "a", message: "Node.js가 시발점이었어요. 좋네요" }).name, "a");
  for (const [body, error] of [
    [null, "invalid"],
    [{ name: "a" }, "invalid"],
    [{ name: " ", message: "hi" }, "invalid"],
    [{ name: "a".repeat(21), message: "hi" }, "invalid"],
    [{ name: "a", message: "b".repeat(121) }, "invalid"],
    [{ name: "a", message: "see https://a.invalid" }, "link"],
    [{ name: "spam.com", message: "hi" }, "link"],
    [{ name: "a", message: "fuck you" }, "words"],
  ] as const) {
    assert.throws(() => parseGuestbookEntry(body), { message: error });
  }
});

test("guestbook entries live beside other rows, newest first, and can be hidden", async () => {
  const db = new PGlite();
  await db.exec(`CREATE TABLE site_settings (
    id TEXT PRIMARY KEY, key TEXT UNIQUE NOT NULL, value TEXT NOT NULL,
    "createdAt" TIMESTAMP NOT NULL, "updatedAt" TIMESTAMP NOT NULL
  );
  INSERT INTO site_settings VALUES ('1', 'about', 'keep', NOW(), NOW()), ('2', 'xguestbook:1', 'keep', NOW(), NOW())`);
  const global = globalThis as typeof globalThis & { prisma?: unknown };
  const previous = global.prisma;
  global.prisma = {
    $queryRaw: async (parts: TemplateStringsArray, ...values: unknown[]) =>
      (await db.query(parts.reduce((sql, part, index) => `${sql}${index ? `$${index}` : ""}${part}`, ""), values)).rows,
  };
  try {
    const first = await addGuestbookEntry({ name: "A", message: "it's a 'quoted' note" });
    const second = await addGuestbookEntry({ name: "B", message: "<b>hi</b>" });
    assert.deepEqual(await listGuestbookEntries([]), [second, first]);
    assert.deepEqual(await listGuestbookEntries([second.id]), [first]);
    assert.equal((await db.query("SELECT 1 FROM site_settings WHERE value = 'keep'")).rows.length, 2);
  } finally {
    global.prisma = previous;
    await db.close();
  }
});
