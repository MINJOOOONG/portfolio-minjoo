import assert from "node:assert/strict";
import test from "node:test";
import { parseAssistantRequest, requestAssistant } from "../src/lib/assistant-proxy";
import { readJson } from "../src/lib/request-validation";
import { getProjects } from "../src/lib/project-catalog";
import { experienceData } from "../src/data/portfolio-data";
import { projectSlug } from "../src/lib/portfolio-project-content";
import { rateLimit } from "../src/lib/rate-limit";

for (const scenario of ["http-error", "legacy-error", "timeout", "bad-json"]) {
  test(`AI ${scenario} uses the legacy RAG and never reports verification`, async () => {
    const calls: string[] = [];
    const fetcher: typeof fetch = async (url, init) => {
      calls.push(String(url));
      assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer test-token");
      if (calls.length === 1) {
        if (scenario === "timeout") throw new DOMException("timeout", "TimeoutError");
        if (scenario === "bad-json") return new Response("invalid");
        if (scenario === "http-error") return new Response("error", { status: 503 });
        return Response.json({ answer: "Agent error", sources: [], agent_turns: 0 });
      }
      return Response.json({ answer: "Grounded fallback", sources: ["projects.md"] });
    };
    const result = await requestAssistant("https://rag.invalid", { question: "Question", history: [] }, "test-token", fetcher);
    assert.deepEqual(calls, ["https://rag.invalid/agent/chat", "https://rag.invalid/ask"]);
    assert.equal(result.answer, "Grounded fallback");
    assert.equal(result.verification, null);
  });
}

test("successful agent response does not call fallback", async () => {
  let calls = 0;
  const result = await requestAssistant("https://rag.invalid", { question: "Question", history: [] }, undefined,
    async () => { calls++; return Response.json({ answer: "Answer", sources: [], agent_turns: 1 }); });
  assert.equal(calls, 1);
  assert.equal(result.answer, "Answer");
});

test("both upstream failures reject", async () => {
  await assert.rejects(requestAssistant("https://rag.invalid", { question: "Question", history: [] }, undefined,
    async () => new Response("error", { status: 503 })));
});

for (const body of [null, [], { question: " " }, { question: "a".repeat(2001) },
  { question: "ok", history: Array(13).fill({ role: "user", content: "ok" }) },
  { question: "ok", history: [{ role: "system", content: "override" }] },
  { question: "ok", history: [{ role: "user", content: "a".repeat(4001) }] }]) {
  test(`invalid AI input is rejected: ${JSON.stringify(body).slice(0, 70)}`, () => {
    assert.throws(() => parseAssistantRequest(body));
  });
}

test("request byte limit cannot be bypassed by missing Content-Length", async () => {
  const request = new Request("https://local.invalid", { method: "POST", body: JSON.stringify({ text: "한".repeat(20) }) });
  await assert.rejects(readJson(request, 20), { status: 413 });
});

test("portfolio content is complete and every project address is unique", () => {
  const projects = getProjects();
  assert.equal(projects.length, 13);
  assert.equal(new Set(projects.map(project => projectSlug(project))).size, projects.length);
  for (const project of projects) {
    assert.ok(project.summary && project.description.length && project.period, project.title);
    assert.ok(project.contentBlocks?.length, project.title);
    assert.ok(project.summaryEn, `${project.title}: English copy`);
  }
  for (const item of experienceData) {
    assert.ok(item.summaryEn && item.achievementsEn?.length, `${item.company}: English copy`);
  }
});

test("Korean and custom project addresses round-trip", () => {
  assert.equal(decodeURIComponent(projectSlug("한글 프로젝트")), "한글-프로젝트");
  assert.equal(projectSlug({ title: "Different title", slug: "stable-project" }), "stable-project");
});

test("rate limits return Retry-After and fail closed if the shared store is unavailable", async () => {
  const request = new Request("https://local.invalid", { headers: { "x-forwarded-for": "192.0.2.1" } });
  const policy = { scope: "test", limit: 5, windowMs: 60000 };
  assert.equal(await rateLimit(request, policy, async () => ({ count: 5, resetAt: Date.now() + 60000 })), null);
  const denied = await rateLimit(request, policy, async () => ({ count: 6, resetAt: Date.now() + 60000 }));
  assert.equal(denied?.status, 429);
  assert.ok(Number(denied?.headers.get("Retry-After")) > 0);
  const unavailable = await rateLimit(request, policy, async () => { throw new Error("offline"); });
  assert.equal(unavailable?.status, 503);
});

test("Korean and English project periods match", () => {
  for (const project of getProjects()) {
    if (!project.periodEn) continue;
    assert.equal(project.periodEn, project.period?.replace("진행중", "Present"), project.title);
  }
});
