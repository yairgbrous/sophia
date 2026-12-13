import type { Lesson, Level } from "./types";

// ─── Lesson registry ──────────────────────────────────────────────────────────
// Add new lessons here as you create them. The key format is "{slug}-{level}".
// Each value is a dynamic import so only the requested lesson is loaded.
const LESSON_REGISTRY: Record<string, () => Promise<{ default: Lesson }>> = {
  "truth-and-knowledge-beginner":  () => import("@/content/lessons/truth-and-knowledge-beginner"),
  "truth-and-knowledge-advanced":  () => import("@/content/lessons/truth-and-knowledge-advanced"),
  // Add more lessons here as they are written:
  // "ethics-and-the-good-life-beginner": () => import("@/content/lessons/ethics-and-the-good-life-beginner"),
};

export async function getLesson(slug: string, level: Level): Promise<Lesson | null> {
  const key = `${slug}-${level}`;
  const loader = LESSON_REGISTRY[key];
  if (!loader) return null;
  try {
    const mod = await loader();
    return mod.default;
  } catch {
    return null;
  }
}

export function hasLesson(slug: string, level: Level): boolean {
  return `${slug}-${level}` in LESSON_REGISTRY;
}

export function getAvailableLessons(): Array<{ slug: string; level: Level }> {
  return Object.keys(LESSON_REGISTRY).map((key) => {
    const parts = key.split("-");
    const level = parts.pop() as Level;
    const slug = parts.join("-");
    return { slug, level };
  });
}
