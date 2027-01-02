import assert from "node:assert/strict";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { addGuestbookEntry, listGuestbookEntries, parseGuestbookEntry, reportBoardFull } from "../src/lib/guestbook";

const note = (extra: object) => ({ name: "a", message: "", strokes: [], color: 0, x: 10, y: 1000, ...extra });

test("guestbook input is trimmed, limited, and refuses links and abuse", () => {
  const typed = note({ name: "민주", message: "반가워요 또 올게요" });
  assert.deepEqual(parseGuestbookEntry({ ...typed, name: "  민주\u202E ", message: "반가워요\n\n또 올게요", extra: 1 }), typed);
  const drawn = note({ strokes: [{ color: 4, points: [0, 0, 600, 400] }] });
  assert.deepEqual(parseGuestbookEntry(drawn), drawn);
  assert.equal(parseGuestbookEntry(note({ message: "Node.js가 시발점이었어요. 좋네요" })).name, "a");
  for (const [body, error] of [
    [null, "invalid"],
    [note({}), "invalid"],
    [note({ name: " ", message: "hi" }), "invalid"],
    [note({ name: "a".repeat(21), message: "hi" }), "invalid"],
    [note({ message: "b".repeat(121) }), "invalid"],
    [note({ message: "hi", x: 1001 }), "invalid"],
    [note({ message: "hi", y: "1" }), "invalid"],
    [note({ message: "hi", color: 5 }), "invalid"],
    [note({ message: "hi", strokes: drawn.strokes }), "invalid"],
    [note({ strokes: [{ color: 0, points: [1] }] }), "invalid"],
    [note({ strokes: [{ color: 0, points: [601, 0] }] }), "invalid"],
    [note({ strokes: [{ color: 0, points: Array(3002).fill(1) }] }), "invalid"],
    [note({ message: "see https://a.invalid" }), "link"],
    [note({ name: "spam.com", message: "hi" }), "link"],
    [note({ message: "fuck you" }), "words"],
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
  const topic = process.env.GUESTBOOK_ALERT_TOPIC;
  process.env.GUESTBOOK_ALERT_TOPIC = "test-topic";
  global.prisma = {
    siteSetting: {
      // 가끔 오래된 횟수를 치우는 요청({ startsWith })도 온다
      deleteMany: async ({ where }: { where: { key: string | { startsWith: string } } }) => {
        if (typeof where.key === "string") await db.query("DELETE FROM site_settings WHERE key = $1", [where.key]);
      },
    },
    $queryRaw: async (parts: TemplateStringsArray, ...values: unknown[]) =>
      (await db.query(parts.reduce((sql, part, index) => `${sql}${index ? `$${index}` : ""}${part}`, ""), values)).rows,
  };
  try {
    const first = await addGuestbookEntry(note({ name: "A", message: "it's a 'quoted' note" }));
    await new Promise((resolve) => setTimeout(resolve, 5)); // 같은 순간에 쓰면 순서를 정할 수 없다
    const second = await addGuestbookEntry(note({ name: "B", message: "<b>hi</b>" }));
    assert.deepEqual(await listGuestbookEntries([]), [second, first]);
    assert.deepEqual(await listGuestbookEntries([second.id]), [first]);
    assert.deepEqual(await listGuestbookEntries([], "2999-01-01"), []);

    const sent: string[] = [];
    const send = (ok: boolean) => (async (_url: unknown, init?: RequestInit) => {
      sent.push(String(init?.body));
      return new Response(null, { status: ok ? 200 : 500 });
    }) as typeof fetch;
    await assert.rejects(reportBoardFull(send(true)), { message: "invalid" });
    for (let i = 0; i < 13; i++) await addGuestbookEntry(note({ message: `hi ${i}` }));
    await assert.rejects(reportBoardFull(send(false)));
    await reportBoardFull(send(true));
    await reportBoardFull(send(true));
    assert.equal(sent.length, 2);
    assert.equal(JSON.parse(sent[1]).topic, "test-topic");
    assert.equal((await db.query("SELECT 1 FROM site_settings WHERE value = 'keep'")).rows.length, 2);
  } finally {
    global.prisma = previous;
    if (topic === undefined) delete process.env.GUESTBOOK_ALERT_TOPIC;
    else process.env.GUESTBOOK_ALERT_TOPIC = topic;
    await db.close();
  }
});
