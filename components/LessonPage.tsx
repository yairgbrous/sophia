"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  BookOpen, GraduationCap, Clock, Target, Lightbulb,
  MessageCircle, BookMarked, Users, ArrowRight, GitMerge,
  ChevronDown, ChevronUp, ChevronLeft, ArrowUp, CheckCircle2, Loader2,
  Layers, Printer,
} from "lucide-react";
import type { Lesson, KeyConcept, ReadingItem, Tradition } from "@/lib/types";
import type { Level } from "@/lib/types";
import { useApp, useT } from "@/lib/i18n";
import TraditionBadge from "./TraditionBadge";
import LevelBadge from "./LevelBadge";
import ModeToggle from "./ModeToggle";
import { getLesson, hasNativeLesson } from "@/lib/content";
import { getAdjacentLessons, getTopicBySlug } from "@/lib/curriculum";
import { markRead } from "@/lib/progress";
import { getCachedTranslation, translateLesson } from "@/lib/translate";

// ─── Tradition colour palette ──────────────────────────────────────────────────
const TRAD_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  jewish:      { bg: "rgba(192,57,43,0.08)",   border: "rgba(192,57,43,0.3)",   text: "var(--jewish-color)" },
  greek:       { bg: "rgba(41,128,185,0.08)",  border: "rgba(41,128,185,0.3)",  text: "var(--greek-color)" },
  modern:      { bg: "rgba(39,174,96,0.08)",   border: "rgba(39,174,96,0.3)",   text: "var(--modern-color)" },
  analytic:    { bg: "rgba(142,68,173,0.08)",  border: "rgba(142,68,173,0.3)",  text: "#b97ed9" },
  continental: { bg: "rgba(241,196,15,0.08)",  border: "rgba(241,196,15,0.3)",  text: "var(--gold)" },
  eastern:     { bg: "rgba(230,126,34,0.08)",  border: "rgba(230,126,34,0.3)",  text: "#e67e22" },
  islamic:     { bg: "rgba(26,188,156,0.08)",  border: "rgba(26,188,156,0.3)",  text: "#1abc9c" },
  african:     { bg: "rgba(211,84,0,0.08)",    border: "rgba(211,84,0,0.3)",    text: "#d35400" },
  other:       { bg: "rgba(127,140,141,0.08)", border: "rgba(127,140,141,0.3)", text: "#7f8c8d" },
};

// ─── Markdown renderer ────────────────────────────────────────────────────────
function renderMd(text: string) {
  const lines = text.split("\n");
  const out: React.ReactNode[] = [];
  let k = 0;
  for (const line of lines) {
    if (line.startsWith("## "))       out.push(<h2 key={k++}>{inline(line.slice(3))}</h2>);
    else if (line.startsWith("### ")) out.push(<h3 key={k++}>{inline(line.slice(4))}</h3>);
    else if (line.startsWith("> "))   out.push(<blockquote key={k++}><p>{inline(line.slice(2))}</p></blockquote>);
    else if (line.trim() === "---")   out.push(<hr key={k++} />);
    else if (line.trim() !== "")      out.push(<p key={k++}>{inline(line)}</p>);
  }
  return out;
}
function inline(text: string): React.ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("*")  && p.endsWith("*"))  return <em key={i}>{p.slice(1, -1)}</em>;
    return p;
  });
}

// ─── Concept card ─────────────────────────────────────────────────────────────
function ConceptCard({ c }: { c: KeyConcept }) {
  const [open, setOpen] = useState(false);
  const col = c.tradition ? (TRAD_COLORS[c.tradition] ?? TRAD_COLORS.other) : null;
  return (
    <button
      className="card p-4 w-full text-start transition-all"
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      style={col ? { borderInlineStart: `3px solid ${col.border}` } : undefined}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--cream)", fontWeight: 600 }}>
            {c.term}
          </span>
          {c.tradition && <TraditionBadge tradition={c.tradition} />}
        </div>
        {open
          ? <ChevronUp size={15} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 3 }} />
          : <ChevronDown size={15} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: 3 }} />}
      </div>
      {open && (
        <div className="mt-3 pt-3 text-start" style={{ borderTop: "1px solid var(--border-color)" }}>
          <p className="text-sm leading-relaxed mb-2" style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "var(--text-secondary)" }}>
            {c.definition}
          </p>
          {c.sourceText && (
            <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>— {c.sourceText}</p>
          )}
        </div>
      )}
    </button>
  );
}

// ─── Tradition grid (interactive diagram) ────────────────────────────────────
function TraditionGrid({ concepts }: { concepts: KeyConcept[] }) {
  const t = useT();
  const [activeTrad, setActiveTrad] = useState<Tradition | null>(null);

  // Collect distinct traditions present in concepts
  const traditionsInLesson = Array.from(
    new Set(concepts.map((c) => c.tradition).filter(Boolean) as Tradition[])
  );

  if (traditionsInLesson.length < 2) return null;

  const filtered = activeTrad
    ? concepts.filter((c) => c.tradition === activeTrad)
    : concepts;

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border-color)", background: "var(--bg-card)" }}>
      {/* Header */}
      <div className="px-5 py-4" style={{ borderBottom: "1px solid var(--border-color)", background: "var(--gold-faint)" }}>
        <div className="flex items-center gap-2">
          <GitMerge size={16} style={{ color: "var(--gold)" }} />
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--gold)", fontWeight: 600 }}>
            {t.lesson.traditionMap}
          </span>
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>{t.lesson.traditionMapSub}</span>
        </div>
      </div>

      {/* Tradition filter tabs */}
      <div className="flex flex-wrap gap-2 px-5 py-3" style={{ borderBottom: "1px solid var(--border-color)" }}>
        <button
          onClick={() => setActiveTrad(null)}
          className="px-3 py-1 rounded-full text-xs font-medium transition-all"
          style={{
            background: activeTrad === null ? "var(--gold-faint)" : "transparent",
            border: `1px solid ${activeTrad === null ? "var(--border-hover)" : "var(--border-color)"}`,
            color: activeTrad === null ? "var(--gold)" : "var(--text-muted)",
          }}
        >
          {t.catalog.all}
        </button>
        {traditionsInLesson.map((tr) => {
          const col = TRAD_COLORS[tr] ?? TRAD_COLORS.other;
          const isActive = activeTrad === tr;
          return (
            <button
              key={tr}
              onClick={() => setActiveTrad(isActive ? null : tr)}
              className="px-3 py-1 rounded-full text-xs font-medium transition-all"
              style={{
                background: isActive ? col.bg : "transparent",
                border: `1px solid ${isActive ? col.border : "var(--border-color)"}`,
                color: isActive ? col.text : "var(--text-muted)",
              }}
            >
              {t.tradLabels[tr as keyof typeof t.tradLabels] ?? tr}
            </button>
          );
        })}
      </div>

      {/* Concept rows */}
      <div>
        {filtered.map((c, idx) => {
          const col = c.tradition ? (TRAD_COLORS[c.tradition] ?? TRAD_COLORS.other) : TRAD_COLORS.other;
          return (
            <div key={c.term} className="px-5 py-3 flex items-start gap-3"
              style={{ background: col.bg, borderTop: idx > 0 ? "1px solid var(--border-color)" : "none" }}>
              <div className="flex-shrink-0 mt-1">
                <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ background: col.bg, border: `1px solid ${col.border}`, color: col.text }}>
                  {c.tradition ? (t.tradLabels[c.tradition as keyof typeof t.tradLabels] ?? c.tradition) : "—"}
                </span>
              </div>
              <div>
                <p className="font-semibold text-sm" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)", fontSize: "1rem" }}>
                  {c.term}
                </p>
                <p className="text-xs leading-relaxed mt-0.5" style={{ color: "var(--text-secondary)" }}>
                  {c.definition.length > 160 ? c.definition.slice(0, 160) + "…" : c.definition}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Cross-tradition bridge panel (interactive) ───────────────────────────────
function CrossTraditionPanel({ lesson }: { lesson: Lesson }) {
  const t = useT();
  const [expanded, setExpanded] = useState(false);
  const bridge = lesson.teachingBlueprint.crossTraditionBridge;
  if (!bridge.connections.length) return null;

  return (
    <section>
      <SectionHead icon={<GitMerge size={17} />} label={t.lesson.crossBridgeLearn} />
      <div className="mt-4 space-y-4">
        {bridge.connections.map((conn, i) => (
          <div key={i} className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--border-color)" }}>
            {/* Connection visual */}
            <div className="p-4 flex flex-col sm:flex-row items-stretch gap-3" style={{ background: "var(--bg-card)" }}>
              {/* From */}
              <div className="flex-1 rounded-lg p-3 text-sm font-medium text-center"
                style={{ background: "rgba(41,128,185,0.08)", border: "1px solid rgba(41,128,185,0.25)", color: "var(--greek-color)" }}>
                {conn.from}
              </div>
              {/* Arrow */}
              <div className="flex items-center justify-center flex-shrink-0 self-center">
                <div className="flex items-center gap-1" style={{ color: "var(--gold)" }}>
                  <div style={{ width: 24, height: 1, background: "var(--gold)" }} />
                  <ArrowRight size={14} className="flip-rtl" />
                </div>
              </div>
              {/* To */}
              <div className="flex-1 rounded-lg p-3 text-sm font-medium text-center"
                style={{ background: "rgba(192,57,43,0.08)", border: "1px solid rgba(192,57,43,0.25)", color: "var(--jewish-color)" }}>
                {conn.to}
              </div>
            </div>
            {/* Link text — expandable */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="w-full px-4 py-3 text-start flex items-start gap-2 transition-all"
              style={{ background: "var(--gold-faint)", borderTop: "1px solid var(--border-color)" }}
              aria-expanded={expanded}
            >
              <span className="text-xs leading-relaxed flex-1" style={{ fontFamily: "'EB Garamond', serif", fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                {expanded ? conn.link : (conn.link.length > 180 ? conn.link.slice(0, 180) + "…" : conn.link)}
              </span>
              {conn.link.length > 180 && (
                expanded
                  ? <ChevronUp size={13} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: 2 }} />
                  : <ChevronDown size={13} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: 2 }} />
              )}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Reading card ─────────────────────────────────────────────────────────────
function ReadingCard({ r }: { r: ReadingItem }) {
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="font-semibold text-sm" style={{ color: "var(--cream)" }}>{r.title}</p>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>{r.author}</p>
        </div>
        <TraditionBadge tradition={r.tradition} />
      </div>
      {r.excerpt && <p className="text-xs leading-relaxed mb-2 italic" style={{ color: "var(--text-secondary)" }}>{r.excerpt}</p>}
      {r.note   && <p className="text-xs" style={{ color: "var(--gold-dim)" }}>→ {r.note}</p>}
    </div>
  );
}

// ─── Blueprint step ───────────────────────────────────────────────────────────
function Step({
  n, title, duration, color = "var(--gold)", defaultOpen = false, children,
}: {
  n: number; title: string; duration?: number; color?: string; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const borderCol = open
    ? color.includes("rgba") ? color : color.replace(")", ", 0.4)").replace("rgb", "rgba")
    : "var(--border-color)";

  return (
    <div
      className="rounded-xl p-5 cursor-pointer transition-all"
      style={{ background: "var(--bg-card)", border: `1px solid ${borderCol}`, boxShadow: open ? "var(--shadow-sm)" : "none" }}
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}>{n}</span>
          <div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", color: "var(--cream)", fontWeight: 600 }}>{title}</p>
            {duration && <p className="text-xs" style={{ color: "var(--text-muted)" }}>{duration} min</p>}
          </div>
        </div>
        {open
          ? <ChevronUp  size={14} style={{ color: "var(--text-muted)" }} />
          : <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />}
      </div>
      {open && <div className="mt-4 ps-10">{children}</div>}
    </div>
  );
}

// ─── Reading progress bar ─────────────────────────────────────────────────────
function ReadingProgressBar() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const height = el.scrollHeight - el.clientHeight;
      setPct(height > 0 ? (el.scrollTop / height) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div style={{ position: "fixed", top: 0, insetInlineStart: 0, insetInlineEnd: 0, height: 3, zIndex: 200, pointerEvents: "none" }}>
      <div style={{
        height: "100%",
        width: `${pct}%`,
        background: "linear-gradient(to right, var(--gold-dim), var(--gold), var(--gold-light))",
        transition: "width 0.1s linear",
        borderRadius: "0 2px 2px 0",
      }} />
    </div>
  );
}

// ─── Scroll-to-top button ─────────────────────────────────────────────────────
function ScrollToTop() {
  const t = useT();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t.lesson.backToTop}
      className="card"
      style={{
        position: "fixed",
        bottom: "1.75rem",
        insetInlineEnd: "1.75rem",
        zIndex: 50,
        width: 40,
        height: 40,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <ArrowUp size={16} style={{ color: "var(--gold)" }} />
    </button>
  );
}

// ─── Prev / Next lesson footer ────────────────────────────────────────────────
function LessonNavFooter({ slug, level }: { slug: string; level: Level }) {
  const t = useT();
  const { prev, next } = getAdjacentLessons(slug, level);
  if (!prev && !next) return null;
  return (
    <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "2rem" }}>
      <div className="grid sm:grid-cols-2 gap-4">
        {prev ? (
          <Link href={`/learn/${prev.level}/${prev.slug}`}
            className="card group p-4 flex flex-col gap-2">
            <span className="text-xs flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
              <ChevronLeft size={12} className="flip-rtl" />
              {t.lesson.prevLesson}
            </span>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--cream)", fontWeight: 600, lineHeight: 1.2 }}>
              {prev.title}
            </p>
            <LevelBadge level={prev.level} />
          </Link>
        ) : <div />}
        {next ? (
          <Link href={`/learn/${next.level}/${next.slug}`}
            className="card group p-4 flex flex-col gap-2 items-end text-end">
            <span className="text-xs flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
              {t.lesson.nextLesson}
              <ArrowRight size={12} className="flip-rtl" />
            </span>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--cream)", fontWeight: 600, lineHeight: 1.2 }}>
              {next.title}
            </p>
            <LevelBadge level={next.level} />
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
interface Props {
  slug: string;
  level: Level;
}

export default function LessonPage({ slug, level }: Props) {
  const { locale, t } = useApp();
  const [mode, setMode] = useState<"learn" | "teach">("learn");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [translating, setTranslating] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setTranslating(false);

    const needsTranslation = locale === "he" && !hasNativeLesson(slug, level, "he");

    if (needsTranslation) {
      // Check cache first (instant)
      const cached = getCachedTranslation(slug, level);
      if (cached) {
        setLesson(cached);
        markRead(slug, level);
        setLoading(false);
        return;
      }
      // Load English source then translate
      const enLesson = await getLesson(slug, level, "en");
      setLoading(false);
      if (!enLesson) { setLesson(null); return; }
      setTranslating(true);
      try {
        const translated = await translateLesson(slug, level, enLesson);
        setLesson(translated);
        markRead(slug, level);
      } catch {
        // Fall back to English on translation error
        setLesson(enLesson);
        markRead(slug, level);
      }
      setTranslating(false);
    } else {
      const l = await getLesson(slug, level, locale);
      setLesson(l);
      if (l) markRead(slug, level);
      setLoading(false);
    }
  }, [slug, level, locale]);

  useEffect(() => { load(); }, [load]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 size={28} className="animate-spin" style={{ color: "var(--gold)" }} />
      </div>
    );
  }

  if (translating) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4">
        <Loader2 size={28} className="animate-spin" style={{ color: "var(--gold)" }} />
        <p style={{ fontFamily: "'Frank Ruhl Libre', serif", color: "var(--text-secondary)", fontSize: "1.1rem" }}>
          {t.lesson.translating}
        </p>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{t.lesson.translatingNote}</p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="flex items-center justify-center py-24 px-6">
        <div className="text-center max-w-sm">
          <div style={{ fontSize: "3rem", fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}>✦</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", color: "var(--cream)", margin: "0.75rem 0" }}>
            {t.lesson.comingSoonTitle}
          </h2>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {t.lesson.comingSoonText}{" "}
            <strong style={{ color: "var(--cream)" }}>{slug.replace(/-/g, " ")}</strong>{" "}
            {t.lesson.comingSoonLevel}{" "}
            <strong style={{ color: "var(--cream)" }}>{t.levels[level]}</strong>{" "}
            {t.lesson.comingSoonLevel2}
          </p>
        </div>
      </div>
    );
  }

  const bp = lesson.teachingBlueprint;
  const topicMeta = getTopicBySlug(slug);
  const topicDisplay = topicMeta
    ? (locale === "he" ? (topicMeta.he?.title ?? topicMeta.title) : topicMeta.title)
    : slug.replace(/-/g, " ");

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "5rem" }}>
      <ReadingProgressBar />
      <ScrollToTop />
      {/* Header */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(to bottom, var(--gold-faint), transparent)",
          borderBottom: "1px solid var(--border-color)",
          paddingBottom: "2rem",
        }}
      >
        {/* Decorative radial */}
        <div className="absolute -top-20 -end-20 w-96 h-96 rounded-full pointer-events-none" style={{
          background: mode === "learn"
            ? "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(41,128,185,0.06) 0%, transparent 70%)",
          transition: "background 0.5s ease",
        }} />

        <div className="max-w-4xl mx-auto px-6 pt-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs mb-5" style={{ color: "var(--text-muted)" }}>
            <span>{t.lesson.breadcrumbPhilosophy}</span>
            <ArrowRight size={12} className="flip-rtl" />
            <span style={{ color: "var(--text-secondary)" }}>{topicDisplay}</span>
            <ArrowRight size={12} className="flip-rtl" />
            <LevelBadge level={lesson.level} />
          </div>

          {/* Title + toggle */}
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              {/* Hebrew topic title badge when locale=he */}
              {locale === "he" && topicMeta?.he?.title && (
                <div className="flex items-center gap-2 mb-2">
                  <p style={{
                    fontFamily: "'Frank Ruhl Libre', serif",
                    fontSize: "clamp(1.3rem, 3.5vw, 1.8rem)",
                    fontWeight: 700,
                    color: "var(--gold)",
                    lineHeight: 1.1,
                  }}>
                    {topicMeta.he.title}
                  </p>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-muted)",
                    fontFamily: "sans-serif",
                  }}>EN</span>
                </div>
              )}
              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: locale === "he" ? "clamp(1.4rem, 3.5vw, 2.2rem)" : "clamp(2rem, 5vw, 3rem)",
                fontWeight: 600,
                color: locale === "he" ? "var(--text-secondary)" : "var(--cream)",
                lineHeight: 1.1,
                marginBottom: "0.5rem",
              }}>
                {lesson.title}
              </h1>
              <p className="text-lg italic" style={{ fontFamily: "'EB Garamond', serif", color: "var(--text-secondary)" }}>
                {lesson.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0 mt-1">
              <Link href={`/flashcards/${slug}`}
                className="no-print flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105"
                style={{ background: "var(--gold-faint)", border: "1px solid var(--border-hover)", color: "var(--gold)" }}
                title={t.lesson.flashcardsBtn}>
                <Layers size={12} />
                {t.lesson.flashcardsBtn}
              </Link>
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mt-5">
            <div className="flex items-center gap-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
              <Clock size={13} style={{ color: "var(--gold)" }} />
              {mode === "learn" ? lesson.estimatedMinutes : bp.classTimeMinutes}{" "}
              {mode === "learn" ? t.lesson.min : t.lesson.classMin}
            </div>
            {lesson.traditions.map((tr) => <TraditionBadge key={tr} tradition={tr} size="md" />)}
          </div>

          {/* Mode banner */}
          <div className="mt-5 rounded-xl px-5 py-3 flex items-center gap-3 transition-all duration-300" style={{
            background: mode === "learn" ? "var(--gold-faint)" : "rgba(41,128,185,0.07)",
            border: mode === "learn" ? "1px solid var(--border-hover)" : "1px solid rgba(41,128,185,0.25)",
          }}>
            {mode === "learn"
              ? <BookOpen size={15} style={{ color: "var(--gold)", flexShrink: 0 }} />
              : <GraduationCap size={15} style={{ color: "var(--greek-color)", flexShrink: 0 }} />}
            <span className="text-sm" style={{ color: mode === "learn" ? "var(--gold)" : "var(--greek-color)" }}>
              {mode === "learn" ? t.lesson.learnBanner : t.lesson.teachBanner}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        {mode === "learn" ? <LearnView lesson={lesson} /> : <TeachView lesson={lesson} />}
      </div>
    </div>
  );
}

// ─── Learn view ───────────────────────────────────────────────────────────────
const FADE = (delay: number) => ({
  animation: "fadeUp 0.45s ease both",
  animationDelay: `${delay}s`,
});

function LearnView({ lesson }: { lesson: Lesson }) {
  const t = useT();
  return (
    <div className="space-y-10">
      {/* Goals */}
      <section style={FADE(0.05)}>
        <SectionHead icon={<Target size={17} />} label={t.lesson.learningGoals} />
        <div className="space-y-2 mt-4">
          {lesson.learningGoals.map((g, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg"
              style={{ background: "var(--gold-faint)", border: "1px solid var(--border-color)" }}>
              <CheckCircle2 size={15} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "var(--text-secondary)" }}>{g}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Concepts */}
      <section style={FADE(0.1)}>
        <SectionHead icon={<Lightbulb size={17} />} label={t.lesson.keyConcepts} sub={t.lesson.clickToExpand} />
        <div className="grid gap-3 sm:grid-cols-2 mt-4">
          {lesson.keyConcepts.map((c) => <ConceptCard key={c.term} c={c} />)}
        </div>
      </section>

      {/* Interactive: Tradition Grid */}
      <div style={FADE(0.15)}>
        <TraditionGrid concepts={lesson.keyConcepts} />
      </div>

      {/* Narrative */}
      <section style={FADE(0.2)}>
        <SectionHead icon={<BookOpen size={17} />} label={t.lesson.theLesson} />
        <div className="lesson-prose lesson-drop-cap mt-6">{renderMd(lesson.narrative)}</div>
      </section>

      {/* Discussion */}
      <section style={FADE(0.25)}>
        <SectionHead icon={<MessageCircle size={17} />} label={t.lesson.discussion} />
        <div className="space-y-3 mt-4">
          {lesson.discussionPrompts.map((q, i) => (
            <div key={i} className="p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "var(--gold-faint)", color: "var(--gold)" }}>{i + 1}</span>
                <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", color: "var(--text-secondary)" }}>{q}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive: Cross-Tradition Bridge */}
      <div style={FADE(0.3)}>
        <CrossTraditionPanel lesson={lesson} />
      </div>

      {/* Readings */}
      <section style={FADE(0.35)}>
        <SectionHead icon={<BookMarked size={17} />} label={t.lesson.readings} />
        <div className="grid gap-3 sm:grid-cols-2 mt-4">
          {lesson.readings.map((r, i) => <ReadingCard key={i} r={r} />)}
        </div>
      </section>

      {/* Prev / Next navigation */}
      <div style={FADE(0.4)}>
        <LessonNavFooter slug={lesson.topicSlug} level={lesson.level} />
      </div>
    </div>
  );
}

// ─── Teach view ───────────────────────────────────────────────────────────────
function TeachView({ lesson }: { lesson: Lesson }) {
  const t = useT();
  const bp = lesson.teachingBlueprint;
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const toggle = (i: number) => setChecked((p) => { const n = new Set(p); n.has(i) ? n.delete(i) : n.add(i); return n; });

  return (
    <div className="space-y-10">
      {/* Overview */}
      <div className="rounded-2xl p-6" style={{ background: "rgba(41,128,185,0.06)", border: "1px solid rgba(41,128,185,0.2)" }}>
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap size={20} style={{ color: "var(--greek-color)" }} />
          <h2 className="flex-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", color: "var(--cream)" }}>
            {t.lesson.blueprint}{lesson.title}
          </h2>
          <button
            onClick={() => window.print()}
            className="no-print flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105"
            style={{ background: "rgba(41,128,185,0.1)", border: "1px solid rgba(41,128,185,0.3)", color: "var(--greek-color)" }}
            title={t.lesson.printBtn}>
            <Printer size={12} />
            {t.lesson.printBtn}
          </button>
        </div>
        <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--text-secondary)" }}>
          <span className="flex items-center gap-1.5"><Clock size={13} style={{ color: "var(--greek-color)" }} />{bp.classTimeMinutes} {t.lesson.totalTime}</span>
          <span className="flex items-center gap-1.5"><Users size={13} style={{ color: "var(--greek-color)" }} />{bp.discussionPrompts.length} {t.lesson.activities}</span>
          <span className="flex items-center gap-1.5"><BookOpen size={13} style={{ color: "var(--greek-color)" }} />{bp.lectureOutline.length} {t.lesson.segments}</span>
        </div>
      </div>

      {/* Goals checklist */}
      <section>
        <h3 className="text-lg mb-3 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
          {t.lesson.goalTrack}
        </h3>
        <div className="space-y-2">
          {lesson.learningGoals.map((g, i) => (
            <label key={i} className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all"
              style={{
                background: checked.has(i) ? "rgba(39,174,96,0.08)" : "rgba(255,255,255,0.02)",
                border: checked.has(i) ? "1px solid rgba(39,174,96,0.3)" : "1px solid var(--border-color)",
              }}>
              <input type="checkbox" checked={checked.has(i)} onChange={() => toggle(i)} className="mt-0.5 accent-green-500" />
              <span className="text-sm" style={{ color: checked.has(i) ? "var(--modern-color)" : "var(--text-secondary)" }}>{g}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Session flow */}
      <section>
        <h3 className="text-lg mb-4 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
          {t.lesson.sessionFlow}
        </h3>
        <div className="space-y-3">
          <Step n={1} title={t.lesson.openingHook} duration={bp.openingHook.durationMinutes} color="var(--gold)" defaultOpen>
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{bp.openingHook.description}</p>
            <div className="rounded-xl p-4" style={{ background: "var(--gold-faint)", border: "1px solid var(--border-hover)" }}>
              <p className="text-sm font-medium mb-1" style={{ color: "var(--gold)" }}>{t.lesson.promptLabel}</p>
              <p className="text-sm italic" style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", color: "var(--text-primary)" }}>{bp.openingHook.prompt}</p>
            </div>
          </Step>

          {bp.lectureOutline.map((seg, i) => (
            <Step key={i} n={i + 2} title={seg.heading} duration={seg.durationMinutes} color="#b97ed9" defaultOpen={i === 0}>
              <ul className="space-y-2">
                {seg.points.map((pt, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                    <span style={{ color: "#b97ed9", flexShrink: 0 }}>▸</span>
                    <span style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem" }}>{pt}</span>
                  </li>
                ))}
              </ul>
            </Step>
          ))}

          <Step n={bp.lectureOutline.length + 2} title={t.lesson.textEncounter} duration={bp.textEncounter.durationMinutes} color="var(--modern-color)">
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{bp.textEncounter.description}</p>
            <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(39,174,96,0.05)", border: "1px solid rgba(39,174,96,0.2)", fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "var(--cream-dim)", lineHeight: 1.75 }}>
              {bp.textEncounter.passage}
              <p className="text-xs mt-2 italic not-italic" style={{ color: "var(--text-muted)" }}>— {bp.textEncounter.source}</p>
            </div>
            <p className="text-sm font-medium mb-2" style={{ color: "var(--modern-color)" }}>{t.lesson.readingQs}</p>
            <ol className="space-y-2 ps-4">
              {bp.textEncounter.readingQuestions.map((q, i) => (
                <li key={i} className="text-sm" style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "var(--text-secondary)" }}>
                  {i + 1}. {q}
                </li>
              ))}
            </ol>
          </Step>

          <Step n={bp.lectureOutline.length + 3} title={t.lesson.discussionActs} color="var(--greek-color)">
            <div className="space-y-3">
              {bp.discussionPrompts.map((dp, i) => (
                <div key={i} className="rounded-lg p-3" style={{ background: "rgba(41,128,185,0.07)", border: "1px solid rgba(41,128,185,0.2)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(41,128,185,0.15)", color: "var(--greek-color)", border: "1px solid rgba(41,128,185,0.3)" }}>
                      {dp.type === "pair" ? t.lesson.pair : dp.type === "small-group" ? t.lesson.smallGroup : t.lesson.fullClass}
                    </span>
                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{dp.depthLevel}</span>
                  </div>
                  <p className="text-sm italic" style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", color: "var(--text-secondary)" }}>{dp.prompt}</p>
                </div>
              ))}
            </div>
          </Step>

          <Step n={bp.lectureOutline.length + 4} title={t.lesson.crossBridge} duration={bp.crossTraditionBridge.durationMinutes} color="var(--jewish-color)">
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{bp.crossTraditionBridge.description}</p>
            <div className="space-y-3">
              {bp.crossTraditionBridge.connections.map((c, i) => (
                <div key={i} className="rounded-lg p-3" style={{ background: "rgba(192,57,43,0.06)", border: "1px solid rgba(192,57,43,0.2)" }}>
                  <div className="flex items-center gap-2 text-sm mb-2 flex-wrap">
                    <span className="font-medium" style={{ color: "var(--cream)" }}>{c.from}</span>
                    <ArrowRight size={11} style={{ color: "var(--gold)", flexShrink: 0 }} className="flip-rtl" />
                    <span className="font-medium" style={{ color: "var(--cream)" }}>{c.to}</span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{c.link}</p>
                </div>
              ))}
            </div>
          </Step>

          <Step n={bp.lectureOutline.length + 5} title={t.lesson.closingSynth} duration={bp.closingSynthesis.durationMinutes} color="var(--gold)">
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{bp.closingSynthesis.description}</p>
            <div className="rounded-xl p-4" style={{ background: "var(--gold-faint)", border: "1px solid var(--border-hover)" }}>
              <p className="text-sm font-medium mb-1" style={{ color: "var(--gold)" }}>{t.lesson.exitTicket}</p>
              <p className="text-sm italic" style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", color: "var(--text-primary)" }}>{bp.closingSynthesis.exitTicket}</p>
            </div>
          </Step>
        </div>
      </section>

      {/* Readings */}
      <section>
        <h3 className="text-lg mb-3 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
          {t.lesson.readingsAssign}
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {lesson.readings.map((r, i) => <ReadingCard key={i} r={r} />)}
        </div>
      </section>
    </div>
  );
}

// ─── Section heading helper ───────────────────────────────────────────────────
function SectionHead({ icon, label, sub }: { icon: React.ReactNode; label: string; sub?: string }) {
  return (
    <h2 className="flex items-center gap-2 text-xl" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}>
      <span style={{ color: "var(--gold)" }}>{icon}</span>
      {label}
      {sub && <span className="text-sm font-normal" style={{ color: "var(--text-muted)" }}>{sub}</span>}
    </h2>
  );
}
