export type Messages = Record<string, string>;

const cache = new WeakMap<Messages, WeakMap<object, unknown>>();

/**
 * 영어 원문을 키로 하는 사전으로 문자열·배열·객체를 번역한다.
 * 사전에 없는 문자열(URL, 코드, 블록 타입 등)은 그대로 둔다.
 */
export function localize<T>(value: T, messages: Messages): T {
  if (typeof value === "string") {
    return (Object.hasOwn(messages, value) ? messages[value] : value) as T;
  }
  if (value === null || typeof value !== "object") return value;

  let translated = cache.get(messages);
  if (!translated) cache.set(messages, (translated = new WeakMap()));
  if (translated.has(value)) return translated.get(value) as T;

  const result = Array.isArray(value)
    ? value.map((item) => localize(item, messages))
    : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, messages)]));
  translated.set(value, result);
  return result as T;
}
