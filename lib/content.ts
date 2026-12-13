import type { Lesson, Level } from "./types";
import type { Locale } from "./i18n";

// ─── Lesson registry ──────────────────────────────────────────────────────────
// Key: "{locale}/{slug}-{level}"
// Add new lessons by appending here — nothing else changes.
const REGISTRY: Record<string, () => Promise<{ default: Lesson }>> = {
  // English
  "en/truth-and-knowledge-beginner":  () => import("@/content/lessons/truth-and-knowledge-beginner"),
  "en/truth-and-knowledge-advanced":  () => import("@/content/lessons/truth-and-knowledge-advanced"),

  // Hebrew
  "he/truth-and-knowledge-beginner":  () => import("@/content/lessons/he/truth-and-knowledge-beginner"),
  // "he/truth-and-knowledge-advanced": () => import("@/content/lessons/he/truth-and-knowledge-advanced"),
};

export async function getLesson(slug: string, level: Level, locale: Locale = "en"): Promise<Lesson | null> {
  // Try locale-specific first, fall back to English
  const localeKey = `${locale}/${slug}-${level}`;
  const enKey = `en/${slug}-${level}`;
  const loader = REGISTRY[localeKey] ?? REGISTRY[enKey];
  if (!loader) return null;
  try {
    const mod = await loader();
    return mod.default;
  } catch {
    return null;
  }
}

export function hasLesson(slug: string, level: Level, locale: Locale = "en"): boolean {
  const localeKey = `${locale}/${slug}-${level}`;
  const enKey = `en/${slug}-${level}`;
  return localeKey in REGISTRY || enKey in REGISTRY;
}

export function getAvailableLessons(): Array<{ slug: string; level: Level }> {
  const seen = new Set<string>();
  const result: Array<{ slug: string; level: Level }> = [];
  for (const key of Object.keys(REGISTRY)) {
    const parts = key.replace(/^(en|he)\//, "").split("-");
    const level = parts.pop() as Level;
    const slug = parts.join("-");
    const unique = `${slug}-${level}`;
    if (!seen.has(unique)) {
      seen.add(unique);
      result.push({ slug, level });
    }
  }
  return result;
}
