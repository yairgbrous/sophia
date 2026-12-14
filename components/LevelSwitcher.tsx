"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Level } from "@/lib/types";
import { useApp } from "@/lib/i18n";
import LevelBadge from "./LevelBadge";
import { getTopicBySlug } from "@/lib/curriculum";

const LEVELS: Level[] = ["beginner", "intermediate", "advanced"];

export default function LevelSwitcher({ slug, currentLevel }: { slug: string; currentLevel: Level }) {
  const { locale, t } = useApp();
  const isHe = locale === "he";
  const topic = getTopicBySlug(slug);
  const topicTitle = topic ? (isHe ? (topic.he?.title ?? topic.title) : topic.title) : slug.replace(/-/g, " ");

  return (
    <div className="sticky top-14 z-40 flex items-center justify-between px-6 py-2.5"
      style={{ background: "rgba(13,17,23,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border-color)" }}>
      <Link href="/learn" className="flex items-center gap-1.5 text-xs transition-colors hover:opacity-80"
        style={{ color: "var(--text-muted)" }}>
        <ArrowLeft size={12} className="flip-rtl" />
        {t.lesson.backCatalog}
      </Link>

      {/* Topic title — hidden on small screens */}
      <p className="hidden md:block text-sm font-medium truncate max-w-xs"
        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", color: "var(--cream-dim)" }}>
        {topicTitle}
      </p>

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
    </div>
  );
}
