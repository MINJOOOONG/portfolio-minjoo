import { randomUUID } from "node:crypto";
import { boardStartedAt, hiddenGuestbookIds } from "@/data/guestbook";
import {
  BOARD_FULL_MIN, CHALK_POINTS_MAX, CHALKS, GUESTBOOK_MESSAGE_MAX, GUESTBOOK_NAME_MAX, SLATE,
  type ChalkStroke, type GuestbookEntry, type GuestbookNote,
} from "./guestbook-types";
import { prisma } from "./prisma";
import { consumeRateLimit, resetRateLimit } from "./rate-limit";
import { isRecord, RequestError } from "./request-validation";

/** 요청 제한 카운터처럼 기존 site_settings 표에 저장해서 DB 구조를 바꾸지 않는다. */
const GUESTBOOK_PREFIX = "_guestbook:";
const SHOWN = 80;

const LINK = /https?:|www\.|[\w-]+\.(com|net|org|io|kr|co|me|ru|cn|info|biz|xyz|top|site|shop|link|ly|gg)\b/i;
const BLOCKED = /시발(?!점)|씨발|ㅅㅂ|병신|ㅂㅅ|개새끼|좆|\bfuck|\bshit|\bbitch|\bnigg|\bcunt|\bcasino\b|\bviagra\b/i;

/** 보이지 않는 글자와 줄바꿈을 지우고 빈칸을 하나로 줄인다. */
function clean(value: unknown) {
  if (typeof value !== "string") throw new RequestError("invalid");
  return value.normalize("NFC").replace(/[\p{Cc}\s]+/gu, " ").replace(/[\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, "").trim();
}

function integer(value: unknown, max: number) {
  if (!Number.isInteger(value) || (value as number) < 0 || (value as number) > max) throw new RequestError("invalid");
  return value as number;
}

function parseStrokes(value: unknown): ChalkStroke[] {
  if (!Array.isArray(value)) throw new RequestError("invalid");
  let count = 0;
  return value.map((stroke) => {
    if (!isRecord(stroke) || !Array.isArray(stroke.points) || stroke.points.length < 2 || stroke.points.length % 2) {
      throw new RequestError("invalid");
    }
    count += stroke.points.length / 2;
    if (count > CHALK_POINTS_MAX) throw new RequestError("invalid");
    return {
      color: integer(stroke.color, CHALKS.length - 1),
      points: stroke.points.map((point, i) => integer(point, i % 2 ? SLATE.height : SLATE.width)),
    };
  });
}

export function parseGuestbookEntry(body: unknown): GuestbookNote {
  if (!isRecord(body)) throw new RequestError("invalid");
  const name = clean(body.name);
  const message = clean(body.message);
  const strokes = parseStrokes(body.strokes);
  if (!name || Boolean(message) === strokes.length > 0 || [...name].length > GUESTBOOK_NAME_MAX || [...message].length > GUESTBOOK_MESSAGE_MAX) {
    throw new RequestError("invalid");
  }
  const text = `${name} ${message}`;
  if (LINK.test(text)) throw new RequestError("link");
  if (BLOCKED.test(text)) throw new RequestError("words");
  return { name, message, strokes, color: integer(body.color, CHALKS.length - 1), x: integer(body.x, 1000), y: integer(body.y, 1000) };
}

export async function addGuestbookEntry(note: GuestbookNote): Promise<GuestbookEntry> {
  const entry = { ...note, id: randomUUID(), at: new Date().toISOString() };
  await prisma.$queryRaw`
    INSERT INTO site_settings (id, key, value, "createdAt", "updatedAt")
    VALUES (${entry.id}, ${GUESTBOOK_PREFIX + entry.id}, ${JSON.stringify(entry)}, NOW(), NOW())
  `;
  return entry;
}

/** 새로 쓴 글부터 */
export async function listGuestbookEntries(hidden: string[] = hiddenGuestbookIds, since = boardStartedAt): Promise<GuestbookEntry[]> {
  const rows = await prisma.$queryRaw<{ value: string }[]>`
    SELECT value FROM site_settings
    WHERE starts_with(key, ${GUESTBOOK_PREFIX})
    ORDER BY "createdAt" DESC
    LIMIT ${SHOWN + hidden.length}
  `;
  return rows
    .map(({ value }) => JSON.parse(value) as GuestbookEntry)
    .filter(({ id, at }) => !hidden.includes(id) && at >= since)
    .slice(0, SHOWN);
}

export const canAlert = () => Boolean(process.env.GUESTBOOK_ALERT_TOPIC);

/** 칠판이 꽉 찼다고 주인의 휴대폰(ntfy 앱)에 알린다. 여러 명이 눌러도 알림은 하루에 한 번만 간다. */
export async function reportBoardFull(send: typeof fetch = fetch) {
  const topic = process.env.GUESTBOOK_ALERT_TOPIC;
  if (!topic) throw new Error("GUESTBOOK_ALERT_TOPIC is not set");
  if ((await listGuestbookEntries()).length < BOARD_FULL_MIN) throw new RequestError("invalid");
  const policy = { scope: "guestbook-full", limit: 1, windowMs: 86_400_000 };
  if ((await consumeRateLimit("board", policy)).count > policy.limit) return;
  try {
    const response = await send("https://ntfy.sh", {
      method: "POST",
      body: JSON.stringify({ topic, title: "방명록 칠판이 꽉 찼어요!", message: "방문자가 알려 줬어요. 새 칠판으로 바꿔 주세요.", tags: ["pencil2"] }),
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) throw new Error(`ntfy responded ${response.status}`);
  } catch (error) {
    await resetRateLimit("board", policy);
    throw error;
  }
}
