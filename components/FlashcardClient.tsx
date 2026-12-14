"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { getLesson } from "@/lib/content";
import type { KeyConcept } from "@/lib/types";
import TraditionBadge from "./TraditionBadge";

interface Props {
  slug: string;
  topicTitle: string;
  levels: string[];
}

export default function FlashcardClient({ slug, topicTitle, levels }: Props) {
  const [cards, setCards] = useState<KeyConcept[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load all concepts from every available level
  useEffect(() => {
    (async () => {
      const all: KeyConcept[] = [];
      for (const lv of levels) {
        const lesson = await getLesson(slug, lv as "beginner" | "intermediate" | "advanced", "en");
        if (lesson) all.push(...lesson.keyConcepts);
      }
      // Deduplicate by term
      const seen = new Set<string>();
      const unique = all.filter((c) => { if (seen.has(c.term)) return false; seen.add(c.term); return true; });
      setCards(unique);
      setLoading(false);
    })();
  }, [slug, levels]);

  const prev = useCallback(() => { setFlipped(false); setIndex((i) => (i > 0 ? i - 1 : cards.length - 1)); }, [cards.length]);
  const next = useCallback(() => { setFlipped(false); setIndex((i) => (i < cards.length - 1 ? i + 1 : 0)); }, [cards.length]);
  const flip = useCallback(() => setFlipped((f) => !f), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
      else if (e.key === "ArrowLeft")  prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flip, prev, next]);

  const card = cards[index];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div style={{ color: "var(--gold)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem" }}>
          Loading cards…
        </div>
      </div>
    );
  }

  if (!cards.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-6">
        <div style={{ fontSize: "3rem", fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}>✦</div>
        <p style={{ color: "var(--text-secondary)" }}>No flashcards found for this topic.</p>
        <Link href={`/learn/beginner/${slug}`} style={{ color: "var(--gold)" }}>← Back to lesson</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-primary)" }}>
      {/* Header */}
      <div className="no-print sticky top-0 z-10 nav-glass px-6 py-4 flex items-center justify-between">
        <Link href={`/learn/beginner/${slug}`} className="flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
          style={{ color: "var(--text-muted)" }}>
          <ArrowLeft size={15} className="flip-rtl" />
          Back to lesson
        </Link>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--cream)" }}>
          {topicTitle}
        </div>
        <div className="text-sm" style={{ color: "var(--text-muted)" }}>
          {index + 1} / {cards.length}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: "var(--bg-card)" }}>
        <div style={{
          height: "100%",
          width: `${((index + 1) / cards.length) * 100}%`,
          background: "linear-gradient(to right, var(--gold-dim), var(--gold))",
          transition: "width 0.3s ease",
        }} />
      </div>

      {/* Flashcard */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <div
          onClick={flip}
          className="cursor-pointer select-none w-full max-w-2xl"
          style={{ perspective: "1200px" }}
          aria-label={flipped ? "Click to see term" : "Click to see definition"}
        >
          <div style={{
            position: "relative",
            width: "100%",
            minHeight: 320,
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transition: "transform 0.45s ease",
          }}>
            {/* Front — term */}
            <div className="card absolute inset-0 flex flex-col items-center justify-center p-10 text-center"
              style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
              <div className="mb-4">
                {card.tradition && <TraditionBadge tradition={card.tradition} size="md" />}
              </div>
              <p style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
                fontWeight: 600,
                color: "var(--cream)",
                lineHeight: 1.2,
              }}>
                {card.term}
              </p>
              <p className="mt-6 text-sm" style={{ color: "var(--text-muted)" }}>
                tap or press Space to flip
              </p>
            </div>

            {/* Back — definition */}
            <div className="card absolute inset-0 flex flex-col items-center justify-center p-10 text-center"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background: "var(--bg-card-hover)",
              }}>
              <p style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
                color: "var(--text-primary)",
                lineHeight: 1.75,
                maxWidth: 520,
              }}>
                {card.definition}
              </p>
              {card.sourceText && (
                <p className="mt-4 text-sm italic" style={{ color: "var(--text-muted)" }}>
                  — {card.sourceText}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6 mt-10">
          <button onClick={prev} className="card p-3 rounded-full transition-all hover:scale-105"
            aria-label="Previous card">
            <ChevronLeft size={20} style={{ color: "var(--gold)" }} />
          </button>
          <button onClick={flip} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105"
            style={{ background: "var(--gold-faint)", border: "1px solid var(--border-hover)", color: "var(--gold)" }}>
            <RotateCcw size={14} />
            Flip
          </button>
          <button onClick={next} className="card p-3 rounded-full transition-all hover:scale-105"
            aria-label="Next card">
            <ChevronRight size={20} style={{ color: "var(--gold)" }} />
          </button>
        </div>

        {/* Keyboard hint */}
        <p className="mt-6 text-xs" style={{ color: "var(--text-muted)" }}>
          ← → navigate &nbsp;·&nbsp; Space flip
        </p>
      </div>
    </div>
  );
}
