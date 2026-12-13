import type { Level } from "@/lib/types";

const CONFIG: Record<Level, { label: string; cls: string }> = {
  beginner:     { label: "Beginner",     cls: "pill-beginner"     },
  intermediate: { label: "Intermediate", cls: "pill-intermediate" },
  advanced:     { label: "Advanced",     cls: "pill-advanced"     },
};

export default function LevelBadge({ level }: { level: Level }) {
  const { label, cls } = CONFIG[level];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>
      {label}
    </span>
  );
}
