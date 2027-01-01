import assert from "node:assert/strict";
import test from "node:test";
import { activityPhotos } from "../src/data/activity-photos";
import { appProjects } from "../src/data/app-projects";
import { aboutContentEn, educationData, experienceData, projectData, skillNamesEn } from "../src/data/portfolio-data";
import { projectLogs } from "../src/data/project-logs";
import { projectTranslations } from "../src/data/project-translations";
import { DEFAULT_LANG, LANGUAGES } from "../src/lib/i18n/languages";
import locale from "../src/lib/i18n/locale";
import { localize, type Messages } from "../src/lib/i18n/localize";
import ja from "../src/lib/i18n/messages/ja.json";
import zh from "../src/lib/i18n/messages/zh.json";

/** 화면에 번역하지 않고 그대로 쓰는 값 */
const UNTRANSLATED_KEYS = new Set(["url", "type", "language", "variant", "code"]);

function collectText(value: unknown, found = new Set<string>()): Set<string> {
  if (typeof value === "string") found.add(value);
  else if (Array.isArray(value)) value.forEach((item) => collectText(item, found));
  else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (typeof item !== "string" || !UNTRANSLATED_KEYS.has(key)) collectText(item, found);
    }
  }
  return found;
}

const english = collectText([
  aboutContentEn,
  Object.values(projectTranslations),
  appProjects.map((project) => Object.entries(project).flatMap(([key, value]) => (key.endsWith("En") ? [value] : []))),
  experienceData.map(({ summaryEn, achievementsEn, role, statusEn, period }) => [
    summaryEn, achievementsEn, role, statusEn, /[A-Za-z]/.test(period) ? period : [],
  ]),
  educationData.map(({ schoolEn, majorEn }) => [schoolEn, majorEn]),
  Object.values(skillNamesEn),
  activityPhotos.map(({ line }) => line.en),
  projectLogs.map(({ flow, entries }) => [
    flow?.steps.map(({ label }) => label.en),
    entries.map(({ date, title, notes }) => [
      date && /[A-Za-z]/.test(date.en) ? date.en : [], title.en, notes.map(({ en }) => en),
    ]),
  ]),
]);

test("English is the default of the four site languages", () => {
  assert.equal(DEFAULT_LANG, "en");
  assert.deepEqual(LANGUAGES.map(({ code }) => code), ["en", "ko", "zh", "ja"]);
});

test("English text contains no Korean", () => {
  const ui = Object.values(locale).map(({ en }) => en);
  assert.deepEqual([...english, ...ui].filter((text) => /[가-힣]/.test(text)), []);
});

for (const [lang, messages] of Object.entries({ zh, ja } as Record<string, Messages>)) {
  test(`every English text has a ${lang} translation`, () => {
    assert.deepEqual([...english].filter((text) => !messages[text]), []);
    assert.deepEqual(Object.values(messages).filter((text) => /[가-힣]/.test(text)), []);
  });
}

test("every log and photo belongs to a project on the site", () => {
  const titles = new Set(projectData.map(({ title }) => title));
  assert.deepEqual([...projectLogs, ...activityPhotos].filter(({ title }) => !titles.has(title)).map(({ title }) => title), []);
});

test("localize translates nested text and leaves addresses and code alone", () => {
  const block = { type: "code", title: "Hello", code: "const a = 1;", links: [{ url: "https://a.invalid" }] };
  const messages = { Hello: "你好" };
  const result = localize(block, messages);
  assert.deepEqual(result, { ...block, title: "你好" });
  assert.equal(localize(block, messages), result);
  assert.equal(localize("toString", messages), "toString");
});
