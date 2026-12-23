/**
 * Hides unfinished content from visitors: anything after "TODO(content):" and any text
 * starting with "[placeholder]" in src/data and src/config stays private until it is filled in.
 */
const strip = (s: string) => s.replace(/\s*TODO\(content\):[\s\S]*$/, "").replace(/^\[placeholder\][\s\S]*$/, "");

const isEmpty = (v: unknown) =>
  v === "" || (typeof v === "object" && v !== null && (("answer" in v && v.answer === "") || ("text" in v && v.text === "")));

export function publish<T>(value: T): T {
  if (typeof value === "string") return strip(value) as T;
  if (Array.isArray(value)) return value.map(publish).filter((v) => !isEmpty(v)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, publish(v)])) as T;
  }
  return value;
}
