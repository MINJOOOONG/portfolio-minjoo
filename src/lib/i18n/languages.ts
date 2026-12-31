export type Lang = "en" | "ko" | "zh" | "ja";

export const DEFAULT_LANG: Lang = "en";

export const LANGUAGES: { code: Lang; label: string; name: string; htmlLang: string }[] = [
  { code: "en", label: "EN", name: "English", htmlLang: "en" },
  { code: "ko", label: "KR", name: "한국어", htmlLang: "ko" },
  { code: "zh", label: "中文", name: "简体中文", htmlLang: "zh-CN" },
  { code: "ja", label: "日本語", name: "日本語", htmlLang: "ja" },
];

export function isLang(value: unknown): value is Lang {
  return LANGUAGES.some((language) => language.code === value);
}
