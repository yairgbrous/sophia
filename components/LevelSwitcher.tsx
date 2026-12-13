"use client";
import Link from "next/link";
import { ArrowLeft, PenLine } from "lucide-react";
import type { Level } from "@/lib/types";
import { useT } from "@/lib/i18n";
import LevelBadge from "./LevelBadge";

const LEVELS: Level[] = ["beginner", "intermediate", "advanced"];

export default function LevelSwitcher({ slug, currentLevel }: { slug: string; currentLevel: Level }) {
  const t = useT();
  return (
    <div className="sticky top-14 z-40 flex items-center justify-between px-6 py-2.5"
      style={{ background: "rgba(13,17,23,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border-color)" }}>
      <Link href="/learn" className="flex items-center gap-1.5 text-xs transition-colors hover:opacity-80"
        style={{ color: "var(--text-muted)" }}>
        <ArrowLeft size={12} className="flip-rtl" />
        {t.lesson.backCatalog}
      </Link>

      <div className="flex items-center gap-1.5">
        <span className="text-xs me-1" style={{ color: "var(--text-muted)" }}>{t.lesson.levelSwitcher}</span>
        {LEVELS.map((l) => (
          <Link key={l} href={`/learn/${l}/${slug}`}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${l === currentLevel ? `pill-${l}` : ""}`}
            style={l !== currentLevel ? { color: "var(--text-muted)", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-color)" } : {}}>
            {t.levels[l]}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
        <PenLine size={12} />
        <span className="hidden sm:inline">Switch mode on the lesson</span>
      </div>
    </div>
  );
}
