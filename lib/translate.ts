import type { Lesson, Level } from "./types";

const cacheKey = (slug: string, level: Level) => `sophia_tr_${slug}_${level}`;

export function getCachedTranslation(slug: string, level: Level): Lesson | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(cacheKey(slug, level));
    return raw ? (JSON.parse(raw) as Lesson) : null;
  } catch {
    return null;
  }
}

function setCachedTranslation(slug: string, level: Level, lesson: Lesson): void {
  try {
    localStorage.setItem(cacheKey(slug, level), JSON.stringify(lesson));
  } catch {
    // localStorage full — silently skip
  }
}

export async function translateLesson(
  slug: string,
  level: Level,
  lesson: Lesson,
  signal?: AbortSignal,
): Promise<Lesson> {
  // Return from cache if available
  const cached = getCachedTranslation(slug, level);
  if (cached) return cached;

  const res = await fetch("/api/translate-lesson", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ lesson }),
    signal,
  });

  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: "Network error" }));
    throw new Error(error ?? "Translation failed");
  }

  const { lesson: translated }: { lesson: Lesson } = await res.json();
  setCachedTranslation(slug, level, translated);
  return translated;
}
