import { createHash, randomUUID } from "node:crypto";
import { prisma } from "./prisma";

/** 방명록처럼 기존 site_settings 표에 저장해서 DB 구조를 바꾸지 않는다. */
const VIEWER_PREFIX = "_viewer:";
const TAB_ID = /^[0-9a-f-]{36}$/;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview/i;

/** 이 탭이 사이트를 보고 있다고 적고, 최근 1분 안에 소식이 온 탭을 센다. */
export async function countViewers(agent: string, tab: unknown): Promise<number> {
  if (typeof tab === "string" && TAB_ID.test(tab) && !BOT.test(agent)) {
    // IP로 세면 주소가 자주 바뀌는 망에서 한 사람이 여러 명이 된다.
    const key = VIEWER_PREFIX + createHash("sha256").update(tab).digest("hex");
    await prisma.$queryRaw`
      INSERT INTO site_settings (id, key, value, "createdAt", "updatedAt")
      VALUES (${randomUUID()}, ${key}, '', NOW(), NOW())
      ON CONFLICT (key) DO UPDATE SET "updatedAt" = NOW()
    `;
  }
  await prisma.$queryRaw`
    DELETE FROM site_settings
    WHERE starts_with(key, ${VIEWER_PREFIX}) AND "updatedAt" < NOW() - INTERVAL '1 minute'
  `;
  const rows = await prisma.$queryRaw<{ count: number }[]>`
    SELECT COUNT(*)::int AS count FROM site_settings WHERE starts_with(key, ${VIEWER_PREFIX})
  `;
  return rows[0].count;
}
