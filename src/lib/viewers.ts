import { createHash, randomUUID } from "node:crypto";
import { prisma } from "./prisma";
import { clientKey } from "./rate-limit";

/** 방명록처럼 기존 site_settings 표에 저장해서 DB 구조를 바꾸지 않는다. */
const VIEWER_PREFIX = "_viewer:";
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview/i;

/** 이 요청을 보낸 브라우저가 보고 있다고 적고, 최근 1분 안에 소식이 온 브라우저를 센다. */
export async function countViewers(request: Request): Promise<number> {
  const agent = request.headers.get("user-agent") ?? "";
  if (!BOT.test(agent)) {
    // 같은 와이파이의 컴퓨터와 휴대폰은 따로 센다. IP는 저장하지 않고 해시만 둔다.
    const key = VIEWER_PREFIX + createHash("sha256").update(clientKey(request) + agent).digest("hex");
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
