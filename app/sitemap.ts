import type { MetadataRoute } from "next";
import { TOPICS } from "@/lib/curriculum";

const BASE = "https://sophia-pied-pi.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const lessons: MetadataRoute.Sitemap = TOPICS.flatMap((t) =>
    t.levels.map((l) => ({
      url: `${BASE}/learn/${l}/${t.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );
  return [
    { url: BASE,                 lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/learn`,      lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/topics`,     lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/curriculum`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...lessons,
  ];
}
