import type { Lesson, Level } from "./types";
import type { Locale } from "./i18n";

// ─── Lesson registry ──────────────────────────────────────────────────────────
// Key: "{locale}/{slug}-{level}"
// Add new lessons by appending here — nothing else changes.
const REGISTRY: Record<string, () => Promise<{ default: Lesson }>> = {
  // ── Truth & Knowledge ──────────────────────────────────────────────────────
  "en/truth-and-knowledge-beginner":      () => import("@/content/lessons/truth-and-knowledge-beginner"),
  "en/truth-and-knowledge-intermediate":  () => import("@/content/lessons/truth-and-knowledge-intermediate"),
  "en/truth-and-knowledge-advanced":      () => import("@/content/lessons/truth-and-knowledge-advanced"),

  // ── God & Being ────────────────────────────────────────────────────────────
  "en/god-and-being-beginner":            () => import("@/content/lessons/god-and-being-beginner"),
  "en/god-and-being-intermediate":        () => import("@/content/lessons/god-and-being-intermediate"),
  "en/god-and-being-advanced":            () => import("@/content/lessons/god-and-being-advanced"),

  // ── Ethics & The Good Life ─────────────────────────────────────────────────
  "en/ethics-and-the-good-life-beginner":      () => import("@/content/lessons/ethics-and-the-good-life-beginner"),
  "en/ethics-and-the-good-life-intermediate":  () => import("@/content/lessons/ethics-and-the-good-life-intermediate"),
  "en/ethics-and-the-good-life-advanced":      () => import("@/content/lessons/ethics-and-the-good-life-advanced"),

  // ── Justice & Society ─────────────────────────────────────────────────────
  "en/justice-and-society-beginner":      () => import("@/content/lessons/justice-and-society-beginner"),
  "en/justice-and-society-intermediate":  () => import("@/content/lessons/justice-and-society-intermediate"),
  "en/justice-and-society-advanced":      () => import("@/content/lessons/justice-and-society-advanced"),

  // ── Self & Identity ───────────────────────────────────────────────────────
  "en/self-and-identity-beginner":        () => import("@/content/lessons/self-and-identity-beginner"),
  "en/self-and-identity-intermediate":    () => import("@/content/lessons/self-and-identity-intermediate"),
  "en/self-and-identity-advanced":        () => import("@/content/lessons/self-and-identity-advanced"),

  // ── Language & Meaning ────────────────────────────────────────────────────
  "en/language-and-meaning-beginner":     () => import("@/content/lessons/language-and-meaning-beginner"),
  "en/language-and-meaning-intermediate": () => import("@/content/lessons/language-and-meaning-intermediate"),
  "en/language-and-meaning-advanced":     () => import("@/content/lessons/language-and-meaning-advanced"),

  // ── Time & Eternity ───────────────────────────────────────────────────────
  "en/time-and-eternity-beginner":        () => import("@/content/lessons/time-and-eternity-beginner"),
  "en/time-and-eternity-intermediate":    () => import("@/content/lessons/time-and-eternity-intermediate"),
  "en/time-and-eternity-advanced":        () => import("@/content/lessons/time-and-eternity-advanced"),

  // ── Free Will & Determinism ───────────────────────────────────────────────
  "en/free-will-and-determinism-beginner":      () => import("@/content/lessons/free-will-and-determinism-beginner"),
  "en/free-will-and-determinism-intermediate":  () => import("@/content/lessons/free-will-and-determinism-intermediate"),
  "en/free-will-and-determinism-advanced":      () => import("@/content/lessons/free-will-and-determinism-advanced"),

  // ── Suffering & Theodicy ──────────────────────────────────────────────────
  "en/suffering-and-theodicy-beginner":      () => import("@/content/lessons/suffering-and-theodicy-beginner"),
  "en/suffering-and-theodicy-intermediate":  () => import("@/content/lessons/suffering-and-theodicy-intermediate"),
  "en/suffering-and-theodicy-advanced":      () => import("@/content/lessons/suffering-and-theodicy-advanced"),

  // ── Community & Covenant ──────────────────────────────────────────────────
  "en/community-and-covenant-beginner":      () => import("@/content/lessons/community-and-covenant-beginner"),
  "en/community-and-covenant-intermediate":  () => import("@/content/lessons/community-and-covenant-intermediate"),
  "en/community-and-covenant-advanced":      () => import("@/content/lessons/community-and-covenant-advanced"),

  // ── Beauty & Aesthetics ───────────────────────────────────────────────────
  "en/beauty-and-aesthetics-beginner":      () => import("@/content/lessons/beauty-and-aesthetics-beginner"),
  "en/beauty-and-aesthetics-intermediate":  () => import("@/content/lessons/beauty-and-aesthetics-intermediate"),
  "en/beauty-and-aesthetics-advanced":      () => import("@/content/lessons/beauty-and-aesthetics-advanced"),

  // ── Death & Afterlife ─────────────────────────────────────────────────────
  "en/death-and-afterlife-beginner":      () => import("@/content/lessons/death-and-afterlife-beginner"),
  "en/death-and-afterlife-intermediate":  () => import("@/content/lessons/death-and-afterlife-intermediate"),
  "en/death-and-afterlife-advanced":      () => import("@/content/lessons/death-and-afterlife-advanced"),

  // ── Hebrew translations ───────────────────────────────────────────────────
  "he/truth-and-knowledge-beginner": () => import("@/content/lessons/he/truth-and-knowledge-beginner"),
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

export function hasNativeLesson(slug: string, level: Level, locale: Locale): boolean {
  return `${locale}/${slug}-${level}` in REGISTRY;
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
