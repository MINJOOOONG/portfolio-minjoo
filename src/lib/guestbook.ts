import { randomUUID } from "node:crypto";
import { hiddenGuestbookIds } from "@/data/guestbook";
import { GUESTBOOK_MESSAGE_MAX, GUESTBOOK_NAME_MAX, type GuestbookEntry } from "./guestbook-types";
import { prisma } from "./prisma";
import { isRecord, RequestError } from "./request-validation";

/** 요청 제한 카운터처럼 기존 site_settings 표에 저장해서 DB 구조를 바꾸지 않는다. */
const GUESTBOOK_PREFIX = "_guestbook:";
const SHOWN = 60;

const LINK = /https?:|www\.|[\w-]+\.(com|net|org|io|kr|co|me|ru|cn|info|biz|xyz|top|site|shop|link|ly|gg)\b/i;
const BLOCKED = /시발(?!점)|씨발|ㅅㅂ|병신|ㅂㅅ|개새끼|좆|\bfuck|\bshit|\bbitch|\bnigg|\bcunt|\bcasino\b|\bviagra\b/i;

/** 보이지 않는 글자와 줄바꿈을 지우고 빈칸을 하나로 줄인다. */
function clean(value: unknown) {
  if (typeof value !== "string") throw new RequestError("invalid");
  return value.normalize("NFC").replace(/[\p{Cc}\s]+/gu, " ").replace(/[\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, "").trim();
}

export function parseGuestbookEntry(body: unknown) {
  if (!isRecord(body)) throw new RequestError("invalid");
  const name = clean(body.name);
  const message = clean(body.message);
  if (!name || !message || [...name].length > GUESTBOOK_NAME_MAX || [...message].length > GUESTBOOK_MESSAGE_MAX) {
    throw new RequestError("invalid");
  }
  const text = `${name} ${message}`;
  if (LINK.test(text)) throw new RequestError("link");
  if (BLOCKED.test(text)) throw new RequestError("words");
  return { name, message };
}

export async function addGuestbookEntry({ name, message }: { name: string; message: string }): Promise<GuestbookEntry> {
  const entry = { id: randomUUID(), name, message, at: new Date().toISOString() };
  await prisma.$queryRaw`
    INSERT INTO site_settings (id, key, value, "createdAt", "updatedAt")
    VALUES (${entry.id}, ${GUESTBOOK_PREFIX + entry.id}, ${JSON.stringify(entry)}, NOW(), NOW())
  `;
  return entry;
}

/** 새로 쓴 글부터 */
export async function listGuestbookEntries(hidden: string[] = hiddenGuestbookIds): Promise<GuestbookEntry[]> {
  const rows = await prisma.$queryRaw<{ value: string }[]>`
    SELECT value FROM site_settings
    WHERE starts_with(key, ${GUESTBOOK_PREFIX})
    ORDER BY "createdAt" DESC
    LIMIT ${SHOWN + hidden.length}
  `;
  return rows
    .map(({ value }) => JSON.parse(value) as GuestbookEntry)
    .filter(({ id }) => !hidden.includes(id))
    .slice(0, SHOWN);
}
