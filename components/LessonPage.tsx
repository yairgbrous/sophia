"use client";
import { useState } from "react";
import {
  BookOpen, GraduationCap, Clock, Target, Lightbulb,
  MessageCircle, BookMarked, Users, ArrowRight, ChevronDown,
  ChevronUp, Play, Pause, CheckCircle2
} from "lucide-react";
import type { Lesson, KeyConcept, ReadingItem } from "@/lib/types";
import TraditionBadge from "./TraditionBadge";
import LevelBadge from "./LevelBadge";
import ModeToggle from "./ModeToggle";

// ─── Markdown-ish renderer (safe, no deps) ───────────────────────────────────
function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const result: React.ReactNode[] = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("## ")) {
      result.push(<h2 key={key++}>{inline(line.slice(3))}</h2>);
    } else if (line.startsWith("### ")) {
      result.push(<h3 key={key++}>{inline(line.slice(4))}</h3>);
    } else if (line.startsWith("> ")) {
      result.push(<blockquote key={key++}><p>{inline(line.slice(2))}</p></blockquote>);
    } else if (line.trim() === "---") {
      result.push(<hr key={key++} />);
    } else if (line.trim() === "") {
      // skip blank lines
    } else {
      result.push(<p key={key++}>{inline(line)}</p>);
    }
  }
  return result;
}

function inline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("*") && p.endsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
    return p;
  });
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function ConceptCard({ concept }: { concept: KeyConcept }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card p-4 cursor-pointer" onClick={() => setOpen(!open)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-semibold text-sm" style={{ color: "var(--cream)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>
            {concept.term}
          </span>
          {concept.tradition && (
            <span className="ml-2">
              <TraditionBadge tradition={concept.tradition} />
            </span>
          )}
        </div>
        {open ? <ChevronUp size={16} style={{ color: "var(--gold)", flexShrink: 0 }} /> : <ChevronDown size={16} style={{ color: "var(--gold-dim)", flexShrink: 0 }} />}
      </div>
      {open && (
        <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--border-color)" }}>
          <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--text-secondary)", fontFamily: "'EB Garamond', serif", fontSize: "1rem" }}>
            {concept.definition}
          </p>
          {concept.sourceText && (
            <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>
              — {concept.sourceText}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function ReadingCard({ reading }: { reading: ReadingItem }) {
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="font-semibold text-sm" style={{ color: "var(--cream)" }}>{reading.title}</p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{reading.author}</p>
        </div>
        <TraditionBadge tradition={reading.tradition} />
      </div>
      {reading.excerpt && (
        <p className="text-xs leading-relaxed mb-2 italic" style={{ color: "var(--text-secondary)" }}>
          {reading.excerpt}
        </p>
      )}
      {reading.note && (
        <p className="text-xs" style={{ color: "var(--gold-dim)" }}>
          → {reading.note}
        </p>
      )}
    </div>
  );
}

function BlueprintStep({
  number, title, duration, children, color = "var(--gold)"
}: {
  number: number;
  title: string;
  duration?: number;
  children: React.ReactNode;
  color?: string;
}) {
  const [open, setOpen] = useState(number <= 2);
  return (
    <div
      className="rounded-xl p-5 cursor-pointer transition-all"
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${open ? color.replace(")", ", 0.4)").replace("rgb", "rgba") : "var(--border-color)"}`,
      }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
          >
            {number}
          </span>
          <div>
            <p className="font-semibold text-sm" style={{ color: "var(--cream)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>{title}</p>
            {duration && <p className="text-xs" style={{ color: "var(--text-muted)" }}>{duration} min</p>}
          </div>
        </div>
        {open ? <ChevronUp size={15} style={{ color: "var(--text-muted)" }} /> : <ChevronDown size={15} style={{ color: "var(--text-muted)" }} />}
      </div>
      {open && (
        <div className="mt-4 pl-10">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function LessonPage({ lesson }: { lesson: Lesson }) {
  const [mode, setMode] = useState<"learn" | "teach">("learn");
  const bp = lesson.teachingBlueprint;

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "4rem" }}>
      {/* Header */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(to bottom, rgba(201,168,76,0.04), transparent)",
          borderBottom: "1px solid var(--border-color)",
          paddingBottom: "2rem",
        }}
      >
        {/* Decorative circle */}
        <div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: mode === "learn"
              ? "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(41,128,185,0.06) 0%, transparent 70%)",
            transition: "background 0.5s ease",
          }}
        />

        <div className="max-w-4xl mx-auto px-6 pt-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs mb-6" style={{ color: "var(--text-muted)" }}>
            <span>Philosophy</span>
            <ArrowRight size={12} />
            <span style={{ color: "var(--text-secondary)" }}>{lesson.topicSlug.replace(/-/g, " ")}</span>
            <ArrowRight size={12} />
            <LevelBadge level={lesson.level} />
          </div>

          {/* Title row */}
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1
                className="mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  fontWeight: 600,
                  color: "var(--cream)",
                  lineHeight: 1.1,
                }}
              >
                {lesson.title}
              </h1>
              <p className="text-lg italic" style={{ color: "var(--text-secondary)", fontFamily: "'EB Garamond', serif" }}>
                {lesson.subtitle}
              </p>
            </div>

            {/* Mode toggle */}
            <div className="flex-shrink-0 mt-2">
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <div className="flex items-center gap-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
              <Clock size={14} style={{ color: "var(--gold)" }} />
              {mode === "learn" ? lesson.estimatedMinutes : bp.classTimeMinutes} min
              {mode === "teach" && " class"}
            </div>
            {lesson.traditions.map((t) => <TraditionBadge key={t} tradition={t} size="md" />)}
          </div>

          {/* Mode indicator banner */}
          <div
            className="mt-5 rounded-xl px-5 py-3 flex items-center gap-3 transition-all duration-300"
            style={{
              background: mode === "learn"
                ? "rgba(201,168,76,0.07)"
                : "rgba(41,128,185,0.07)",
              border: mode === "learn"
                ? "1px solid rgba(201,168,76,0.2)"
                : "1px solid rgba(41,128,185,0.2)",
            }}
          >
            {mode === "learn"
              ? <BookOpen size={16} style={{ color: "var(--gold)", flexShrink: 0 }} />
              : <GraduationCap size={16} style={{ color: "#5ba3d9", flexShrink: 0 }} />
            }
            <span className="text-sm" style={{ color: mode === "learn" ? "var(--gold-light)" : "#7ab8e0" }}>
              {mode === "learn"
                ? "You are in Learn Mode — read, reflect, and explore."
                : "You are in Teach Mode — a complete blueprint to guide others through this lesson."}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        {mode === "learn" ? (
          <LearnView lesson={lesson} />
        ) : (
          <TeachView lesson={lesson} />
        )}
      </div>
    </div>
  );
}

// ─── Learn View ───────────────────────────────────────────────────────────────
function LearnView({ lesson }: { lesson: Lesson }) {
  return (
    <div className="space-y-10">
      {/* Learning Goals */}
      <section>
        <h2 className="flex items-center gap-2 text-xl mb-4" style={{ color: "var(--gold-light)", fontFamily: "'Cormorant Garamond', serif" }}>
          <Target size={18} style={{ color: "var(--gold)" }} />
          Learning Goals
        </h2>
        <div className="space-y-2">
          {lesson.learningGoals.map((g, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: "rgba(201,168,76,0.04)", border: "1px solid var(--border-color)" }}>
              <CheckCircle2 size={16} style={{ color: "var(--gold)", flexShrink: 0, marginTop: "2px" }} />
              <span className="text-sm" style={{ color: "var(--text-secondary)", fontFamily: "'EB Garamond', serif", fontSize: "1rem" }}>{g}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Key Concepts */}
      <section>
        <h2 className="flex items-center gap-2 text-xl mb-4" style={{ color: "var(--gold-light)", fontFamily: "'Cormorant Garamond', serif" }}>
          <Lightbulb size={18} style={{ color: "var(--gold)" }} />
          Key Concepts
          <span className="text-sm font-normal ml-1" style={{ color: "var(--text-muted)" }}>— click to expand</span>
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {lesson.keyConcepts.map((c) => (
            <ConceptCard key={c.term} concept={c} />
          ))}
        </div>
      </section>

      {/* Narrative */}
      <section>
        <h2 className="flex items-center gap-2 text-xl mb-6" style={{ color: "var(--gold-light)", fontFamily: "'Cormorant Garamond', serif" }}>
          <BookOpen size={18} style={{ color: "var(--gold)" }} />
          The Lesson
        </h2>
        <div className="lesson-prose">
          {renderMarkdown(lesson.narrative)}
        </div>
      </section>

      {/* Discussion */}
      <section>
        <h2 className="flex items-center gap-2 text-xl mb-4" style={{ color: "var(--gold-light)", fontFamily: "'Cormorant Garamond', serif" }}>
          <MessageCircle size={18} style={{ color: "var(--gold)" }} />
          Discussion Prompts
        </h2>
        <div className="space-y-3">
          {lesson.discussionPrompts.map((q, i) => (
            <div
              key={i}
              className="p-4 rounded-xl"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
              }}
            >
              <div className="flex gap-3">
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "rgba(201,168,76,0.15)", color: "var(--gold)" }}
                >
                  {i + 1}
                </span>
                <p style={{ color: "var(--text-secondary)", fontFamily: "'EB Garamond', serif", fontSize: "1.05rem" }}>{q}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Readings */}
      <section>
        <h2 className="flex items-center gap-2 text-xl mb-4" style={{ color: "var(--gold-light)", fontFamily: "'Cormorant Garamond', serif" }}>
          <BookMarked size={18} style={{ color: "var(--gold)" }} />
          Recommended Readings
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {lesson.readings.map((r, i) => <ReadingCard key={i} reading={r} />)}
        </div>
      </section>
    </div>
  );
}

// ─── Teach View ───────────────────────────────────────────────────────────────
function TeachView({ lesson }: { lesson: Lesson }) {
  const bp = lesson.teachingBlueprint;
  const [checkedGoals, setCheckedGoals] = useState<Set<number>>(new Set());

  const toggleGoal = (i: number) => {
    setCheckedGoals((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };

  return (
    <div className="space-y-10">
      {/* Teaching overview */}
      <div
        className="rounded-2xl p-6"
        style={{
          background: "rgba(41,128,185,0.06)",
          border: "1px solid rgba(41,128,185,0.2)",
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap size={20} style={{ color: "#5ba3d9" }} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", color: "var(--cream)" }}>
            Teaching Blueprint — {lesson.title}
          </h2>
        </div>
        <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--text-secondary)" }}>
          <span className="flex items-center gap-1.5"><Clock size={13} style={{ color: "#5ba3d9" }} />{bp.classTimeMinutes} minutes total</span>
          <span className="flex items-center gap-1.5"><Users size={13} style={{ color: "#5ba3d9" }} />{bp.discussionPrompts.length} discussion activities</span>
          <span className="flex items-center gap-1.5"><BookOpen size={13} style={{ color: "#5ba3d9" }} />{bp.lectureOutline.length} lecture segments</span>
        </div>
      </div>

      {/* Lesson goals checklist */}
      <section>
        <h3 className="text-lg mb-3 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
          Lesson Goals — Track Progress
        </h3>
        <div className="space-y-2">
          {lesson.learningGoals.map((g, i) => (
            <label
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all"
              style={{
                background: checkedGoals.has(i) ? "rgba(39,174,96,0.08)" : "rgba(255,255,255,0.02)",
                border: checkedGoals.has(i) ? "1px solid rgba(39,174,96,0.3)" : "1px solid var(--border-color)",
              }}
            >
              <input
                type="checkbox"
                checked={checkedGoals.has(i)}
                onChange={() => toggleGoal(i)}
                className="mt-0.5 accent-green-500"
              />
              <span className="text-sm" style={{ color: checkedGoals.has(i) ? "#52c97f" : "var(--text-secondary)" }}>
                {g}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* Step-by-step blueprint */}
      <section>
        <h3 className="text-lg mb-4 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
          Session Flow
        </h3>
        <div className="space-y-3">

          {/* Step 1: Opening Hook */}
          <BlueprintStep number={1} title="Opening Hook" duration={bp.openingHook.durationMinutes} color="#c9a84c">
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{bp.openingHook.description}</p>
            <div
              className="rounded-xl p-4"
              style={{ background: "rgba(201,168,76,0.07)", border: "1px solid rgba(201,168,76,0.2)" }}
            >
              <p className="text-sm font-medium mb-1" style={{ color: "var(--gold)" }}>Prompt to deliver:</p>
              <p className="text-sm italic" style={{ color: "var(--text-primary)", fontFamily: "'EB Garamond', serif", fontSize: "1.05rem" }}>
                {bp.openingHook.prompt}
              </p>
            </div>
          </BlueprintStep>

          {/* Steps 2–N: Lecture segments */}
          {bp.lectureOutline.map((seg, i) => (
            <BlueprintStep key={i} number={i + 2} title={seg.heading} duration={seg.durationMinutes} color="#8e44ad">
              <ul className="space-y-2">
                {seg.points.map((pt, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                    <span style={{ color: "#b97ed9", flexShrink: 0 }}>▸</span>
                    <span style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem" }}>{pt}</span>
                  </li>
                ))}
              </ul>
            </BlueprintStep>
          ))}

          {/* Text encounter */}
          <BlueprintStep
            number={bp.lectureOutline.length + 2}
            title="Text Encounter — Close Reading"
            duration={bp.textEncounter.durationMinutes}
            color="#27ae60"
          >
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{bp.textEncounter.description}</p>
            <div
              className="rounded-xl p-4 mb-4 font-body"
              style={{
                background: "rgba(39,174,96,0.05)",
                border: "1px solid rgba(39,174,96,0.2)",
                fontFamily: "'EB Garamond', serif",
                fontSize: "1rem",
                color: "var(--cream-dim)",
                lineHeight: 1.75,
              }}
            >
              {bp.textEncounter.passage}
              <p className="text-xs mt-2 italic not-italic" style={{ color: "var(--text-muted)" }}>
                — {bp.textEncounter.source}
              </p>
            </div>
            <p className="text-sm font-medium mb-2" style={{ color: "#52c97f" }}>Reading questions:</p>
            <ol className="space-y-2 pl-4">
              {bp.textEncounter.readingQuestions.map((q, i) => (
                <li key={i} className="text-sm" style={{ color: "var(--text-secondary)", fontFamily: "'EB Garamond', serif", fontSize: "1rem" }}>
                  {i + 1}. {q}
                </li>
              ))}
            </ol>
          </BlueprintStep>

          {/* Discussion prompts */}
          <BlueprintStep
            number={bp.lectureOutline.length + 3}
            title="Discussion Activities"
            color="#2980b9"
          >
            <div className="space-y-3">
              {bp.discussionPrompts.map((dp, i) => (
                <div key={i} className="rounded-lg p-3" style={{ background: "rgba(41,128,185,0.07)", border: "1px solid rgba(41,128,185,0.2)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(41,128,185,0.15)",
                        color: "#5ba3d9",
                        border: "1px solid rgba(41,128,185,0.3)",
                      }}
                    >
                      {dp.type === "pair" ? "👥 Pair" : dp.type === "small-group" ? "👥 Small group" : "🗣 Full class"}
                    </span>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{dp.depthLevel}</span>
                  </div>
                  <p className="text-sm italic" style={{ color: "var(--text-secondary)", fontFamily: "'EB Garamond', serif", fontSize: "1.05rem" }}>
                    {dp.prompt}
                  </p>
                </div>
              ))}
            </div>
          </BlueprintStep>

          {/* Cross-tradition bridge */}
          <BlueprintStep
            number={bp.lectureOutline.length + 4}
            title="Cross-Tradition Bridge"
            duration={bp.crossTraditionBridge.durationMinutes}
            color="#c0392b"
          >
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{bp.crossTraditionBridge.description}</p>
            <div className="space-y-3">
              {bp.crossTraditionBridge.connections.map((conn, i) => (
                <div key={i} className="rounded-lg p-3" style={{ background: "rgba(192,57,43,0.06)", border: "1px solid rgba(192,57,43,0.2)" }}>
                  <div className="flex items-center gap-2 text-sm mb-2">
                    <span className="font-medium" style={{ color: "var(--cream)" }}>{conn.from}</span>
                    <ArrowRight size={12} style={{ color: "var(--gold)", flexShrink: 0 }} />
                    <span className="font-medium" style={{ color: "var(--cream)" }}>{conn.to}</span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{conn.link}</p>
                </div>
              ))}
            </div>
          </BlueprintStep>

          {/* Closing */}
          <BlueprintStep
            number={bp.lectureOutline.length + 5}
            title="Closing Synthesis"
            duration={bp.closingSynthesis.durationMinutes}
            color="#c9a84c"
          >
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{bp.closingSynthesis.description}</p>
            <div
              className="rounded-xl p-4"
              style={{ background: "rgba(201,168,76,0.07)", border: "1px solid rgba(201,168,76,0.25)" }}
            >
              <p className="text-sm font-medium mb-1" style={{ color: "var(--gold)" }}>Exit Ticket:</p>
              <p className="text-sm italic" style={{ color: "var(--text-primary)", fontFamily: "'EB Garamond', serif", fontSize: "1.05rem" }}>
                {bp.closingSynthesis.exitTicket}
              </p>
            </div>
          </BlueprintStep>
        </div>
      </section>

      {/* Readings for teacher */}
      <section>
        <h3 className="text-lg mb-3 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
          Readings to Assign
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {lesson.readings.map((r, i) => <ReadingCard key={i} reading={r} />)}
        </div>
      </section>
    </div>
  );
}
