"use client";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Topic } from "@/lib/types";
import TraditionBadge from "./TraditionBadge";

const DOMAIN_ICONS: Record<string, string> = {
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

interface Props {
  topic: Topic;
  defaultLevel?: string;
}

export default function TopicCard({ topic, defaultLevel = "beginner" }: Props) {
  const icon = DOMAIN_ICONS[topic.domain] ?? "●";

  return (
    <Link
      href={`/learn/${defaultLevel}/${topic.slug}`}
      className="card group block p-6 relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at top right, rgba(201,168,76,0.05) 0%, transparent 60%)",
        }}
      />

      {/* Domain icon */}
      <div
        className="text-3xl mb-3 font-display"
        style={{ color: "var(--gold)", fontFamily: "monospace" }}
      >
        {icon}
      </div>

      {/* Domain */}
      <p className="text-xs font-medium uppercase tracking-widest mb-1" style={{ color: "var(--text-muted)" }}>
        {topic.domain}
      </p>

      {/* Title */}
      <h3
        className="text-xl font-semibold mb-2 group-hover:text-[var(--gold-light)] transition-colors"
        style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
      >
        {topic.title}
      </h3>

      {/* Description */}
      <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {topic.shortDescription}
      </p>

      {/* Traditions */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {topic.traditions.slice(0, 3).map((t) => (
          <TraditionBadge key={t} tradition={t} />
        ))}
        {topic.traditions.length > 3 && (
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            +{topic.traditions.length - 3}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {topic.levels.map((l) => (
            <span
              key={l}
              className={`text-xs px-2 py-0.5 rounded-full pill-${l}`}
            >
              {l[0].toUpperCase() + l.slice(1)}
            </span>
          ))}
        </div>
        <ArrowRight
          size={16}
          className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1"
          style={{ color: "var(--gold)" }}
        />
      </div>

      {/* Top guiding question preview */}
      <div
        className="mt-4 pt-4 border-t text-sm italic"
        style={{ borderColor: "var(--border-color)", color: "var(--text-muted)" }}
      >
        "{topic.guidingQuestions[0].question}"
      </div>
    </Link>
  );
}
