const KEY = "sophia_progress";
type ProgressMap = Record<string, number>; // key="slug-level", value=timestamp

function load(): ProgressMap {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(KEY) ?? "{}") as ProgressMap; }
  catch { return {}; }
}

export function markRead(slug: string, level: string): void {
  if (typeof window === "undefined") return;
  const data = load();
  data[`${slug}-${level}`] = Date.now();
  localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("sophia:progress"));
}

export function isRead(slug: string, level: string): boolean {
  return !!load()[`${slug}-${level}`];
}

export function getLastRead(): { slug: string; level: string } | null {
  const data = load();
  const entries = Object.entries(data);
  if (!entries.length) return null;
  entries.sort(([, a], [, b]) => b - a);
  const [key] = entries[0];
  const parts = key.split("-");
  const level = parts.pop()!;
  return { slug: parts.join("-"), level };
}

export function getReadCount(): number {
  return Object.keys(load()).length;
}
