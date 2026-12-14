"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Topic } from "@/lib/types";
import { useApp } from "@/lib/i18n";
import TraditionBadge from "./TraditionBadge";
import { isRead } from "@/lib/progress";

const ICONS: Record<string, string> = {
  "Epistemology": "◈",
  "Metaphysics / Theology": "✦",
  "Ethics": "⌬",
  "Political Philosophy": "⬡",
  "Philosophy of Mind / Existentialism": "◎",
  "Philosophy of Language": "≋",
  "Metaphysics": "⧫",
  "Metaphysics / Ethics": "⧖",
  "Philosophy of Religion / Ethics": "✶",
  "Political Philosophy / Ethics": "⊛",
  "Aesthetics": "❋",
  "Metaphysics / Existentialism": "⟁",
};

const TRAD_HEX: Record<string, string> = {
  jewish: "#e06c5a", greek: "#5ba3d9", modern: "#52c97f",
  analytic: "#b97ed9", continental: "#c9a84c", eastern: "#e67e22",
  islamic: "#1abc9c", african: "#d35400", other: "#7f8c8d",
};

const TRAD_GLYPHS: Record<string, string> = {
  jewish: "א", greek: "φ", modern: "∞",
  analytic: "∴", continental: "§", eastern: "禅",
  islamic: "٭", african: "☉", other: "◉",
};

interface Props {
  topic: Topic;
  defaultLevel?: string;
}

export default function TopicCard({ topic, defaultLevel = "beginner" }: Props) {
  const { locale, t } = useApp();
  const icon = ICONS[topic.domain] ?? "●";
  const primaryTrad = topic.traditions[0] ?? "other";
  const tradColor = TRAD_HEX[primaryTrad] ?? "#7f8c8d";
  const tradGlyph = TRAD_GLYPHS[primaryTrad] ?? "◉";

  const [readLevels, setReadLevels] = useState<Set<string>>(new Set());
  useEffect(() => {
    const update = () => setReadLevels(new Set(topic.levels.filter((l) => isRead(topic.slug, l))));
    update();
    window.addEventListener("sophia:progress", update);
    return () => window.removeEventListener("sophia:progress", update);
  }, [topic.slug, topic.levels]);
  const domainLabel = t.domains[topic.domain] ?? topic.domain;
  const levelLabel  = t.levels[defaultLevel as "beginner" | "intermediate" | "advanced"] ?? defaultLevel;

  // Locale-aware fields
  const isHe = locale === "he";
  const title = isHe ? (topic.he?.title ?? topic.title) : topic.title;
  const description = isHe ? (topic.he?.shortDescription ?? topic.shortDescription) : topic.shortDescription;
  const guidingQ = isHe
    ? (topic.he?.guidingQuestions?.[0]?.question ?? topic.guidingQuestions[0]?.question)
    : topic.guidingQuestions[0]?.question;

  void levelLabel; // used implicitly via t.levels display

  return (
    <Link href={`/learn/${defaultLevel}/${topic.slug}`} className="card group block p-6 relative overflow-hidden"
      style={{ borderTop: `3px solid ${tradColor}` }}>
      {/* Tradition glyph watermark */}
      <div className="absolute top-1 end-3 select-none pointer-events-none" style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "4.5rem",
        color: `${tradColor}18`,
        fontWeight: 700,
        lineHeight: 1,
      }}>
        {tradGlyph}
      </div>
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top right, ${tradColor}10 0%, transparent 60%)` }} />

      {/* Domain icon */}
      <div className="text-3xl mb-3" style={{ color: "var(--gold)", fontFamily: "monospace" }}>{icon}</div>

      {/* Domain */}
      <p className="text-xs font-medium uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
        {domainLabel}
      </p>

      {/* Title */}
      <h3 className="text-xl font-semibold mb-2 group-hover:text-[var(--gold)] transition-colors"
        style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {description}
      </p>

      {/* Traditions */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {topic.traditions.slice(0, 3).map((tr) => <TraditionBadge key={tr} tradition={tr} />)}
        {topic.traditions.length > 3 && (
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>+{topic.traditions.length - 3}</span>
        )}
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {topic.levels.map((l) => (
            <span key={l} className={`text-xs px-2 py-0.5 rounded-full pill-${l} flex items-center gap-1`}>
              {readLevels.has(l) && <CheckCircle2 size={9} />}
              {t.levels[l]}
            </span>
          ))}
        </div>
        <ArrowRight size={15} className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 flip-rtl"
          style={{ color: "var(--gold)" }} />
      </div>

      {/* Guiding question */}
      {guidingQ && (
        <div className="mt-4 pt-4 text-sm italic" style={{ borderTop: "1px solid var(--border-color)", color: "var(--text-muted)" }}>
          "{guidingQ}"
        </div>
      )}
    </Link>
  );
}
