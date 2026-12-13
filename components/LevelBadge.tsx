"use client";
import type { Level } from "@/lib/types";
import { useT } from "@/lib/i18n";

const CLS: Record<Level, string> = {
  beginner:     "pill-beginner",
  intermediate: "pill-intermediate",
  advanced:     "pill-advanced",
};

export default function LevelBadge({ level }: { level: Level }) {
  const t = useT();
  const label = t.levels[level];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${CLS[level]}`}>
      {label}
    </span>
  );
}
