"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Map, Sparkles, PlayCircle } from "lucide-react";
import { TOPICS, TRADITION_CONNECTIONS, getTopicBySlug } from "@/lib/curriculum";
import { useApp } from "@/lib/i18n";
import TopicCard from "@/components/TopicCard";
import TraditionBadge from "@/components/TraditionBadge";
import { getLastRead, getReadCount } from "@/lib/progress";

const TRAD_IDS = ["jewish", "greek", "modern"] as const;

export default function Home() {
  const { t, locale } = useApp();
  const isHe = locale === "he";
  const featured = TOPICS.slice(0, 6);
  const connection = TRADITION_CONNECTIONS[0];

  const [lastRead, setLastRead] = useState<{ slug: string; level: string } | null>(null);
  const [readCount, setReadCount] = useState(0);
  useEffect(() => {
    const update = () => { setLastRead(getLastRead()); setReadCount(getReadCount()); };
    update();
    window.addEventListener("sophia:progress", update);
    return () => window.removeEventListener("sophia:progress", update);
  }, []);

  const tradData = {
    jewish: t.traditions.jewish,
    greek:  t.traditions.greek,
    modern: t.traditions.modern,
  };

  const tradFigures = {
    jewish: ["Maimonides", "Yehuda Halevi", "Spinoza", "Buber", "Levinas"],
    greek:  ["Plato", "Aristotle", "Socrates", "Heraclitus", "Plotinus"],
    modern: ["Descartes", "Kant", "Hegel", "Nietzsche", "Heidegger"],
  };

  const tradGlyphs = { jewish: "א", greek: "φ", modern: "∞" };

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ padding: "6rem 1.5rem 5rem" }}>
        <div className="pointer-events-none absolute inset-0" style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 30%, rgba(201,168,76,0.07) 0%, transparent 60%)," +
            "radial-gradient(ellipse 50% 40% at 80% 70%, rgba(41,128,185,0.05) 0%, transparent 60%)",
        }} />

        {/* Watermark glyph */}
        <div className="pointer-events-none absolute -top-10 end-0 select-none" style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(14rem, 30vw, 28rem)",
          color: "rgba(201,168,76,0.03)",
          fontWeight: 700,
          lineHeight: 1,
        }}>σ</div>

        <div className="relative max-w-5xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium mb-6"
              style={{ background: "var(--gold-faint)", border: "1px solid var(--border-hover)", color: "var(--gold)" }}>
              <Sparkles size={12} />
              {t.home.badge}
            </div>

            <h1 className="mb-5" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.8rem, 7vw, 5rem)",
              fontWeight: 600,
              color: "var(--cream)",
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
            }}>
              {t.home.headline1}
              <br />
              <span className="shimmer-text">{t.home.headline2}</span>
            </h1>

            <p className="max-w-2xl mb-8 text-xl" style={{
              fontFamily: "'EB Garamond', serif",
              color: "var(--text-secondary)",
              lineHeight: 1.75,
            }}>
              {t.home.sub}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/learn" className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.3), rgba(201,168,76,0.12))", border: "1px solid rgba(201,168,76,0.5)", color: "var(--gold)" }}>
                <BookOpen size={15} />
                {t.home.ctaLearn}
              </Link>
              <Link href="/curriculum" className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border-subtle)", color: "var(--text-secondary)" }}>
                <Map size={15} />
                {t.home.ctaCurriculum}
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-14 pt-8" style={{ borderTop: "1px solid var(--border-color)" }}>
            {[
              { n: `${TOPICS.length}`, label: t.home.statsTopics },
              { n: "3",                label: t.home.statsLevels },
              { n: "9+",               label: t.home.statsTraditions },
              { n: "✦",               label: t.home.statsDual },
            ].map(({ n, label }) => (
              <div key={label}>
                <p className="text-2xl font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}>{n}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Continue Learning ─────────────────────────────────────────── */}
      {lastRead && (() => {
        const topic = getTopicBySlug(lastRead.slug);
        const title = topic?.title ?? lastRead.slug.replace(/-/g, " ");
        const levelCap = lastRead.level.charAt(0).toUpperCase() + lastRead.level.slice(1);
        return (
          <section className="max-w-5xl mx-auto px-6 pb-6">
            <Link href={`/learn/${lastRead.level}/${lastRead.slug}`}
              className="flex items-center gap-4 rounded-2xl px-5 py-4 group transition-all hover:scale-[1.01]"
              style={{ background: "var(--gold-faint)", border: "1px solid var(--border-hover)" }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(201,168,76,0.15)", border: "1px solid var(--border-hover)" }}>
                <PlayCircle size={20} style={{ color: "var(--gold)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "var(--text-muted)" }}>
                  {t.continueLearn} · {readCount} {readCount === 1 ? t.lessonsRead_one : t.lessonsRead_other}
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--cream)", fontWeight: 600 }}>
                  {title}
                </p>
              </div>
              <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0" style={{
                background: `pill-${lastRead.level}`, color: "var(--text-secondary)", border: "1px solid var(--border-color)"
              }}>
                {levelCap}
              </span>
              <ArrowRight size={16} className="flip-rtl flex-shrink-0 group-hover:translate-x-1 transition-transform" style={{ color: "var(--gold)" }} />
            </Link>
          </section>
        );
      })()}

      {/* ── Learn / Teach cards ────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl p-6" style={{ background: "var(--gold-faint)", border: "1px solid var(--border-hover)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "var(--gold-faint)", border: "1px solid var(--border-hover)" }}>
                <BookOpen size={16} style={{ color: "var(--gold)" }} />
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", color: "var(--cream)" }}>
                {t.home.learnModeTitle}
              </h3>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{t.home.learnModeDesc}</p>
          </div>
          <div className="rounded-2xl p-6" style={{ background: "rgba(41,128,185,0.05)", border: "1px solid rgba(41,128,185,0.2)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(41,128,185,0.15)", border: "1px solid rgba(41,128,185,0.3)" }}>
                <GraduationCap size={16} style={{ color: "var(--greek-color)" }} />
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", color: "var(--cream)" }}>
                {t.home.teachModeTitle}
              </h3>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{t.home.teachModeDesc}</p>
          </div>
        </div>
      </section>

      {/* ── Three traditions ───────────────────────────────────────────── */}
      <section className="py-16" style={{ background: "rgba(255,255,255,0.01)", borderTop: "1px solid var(--border-color)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
            {t.home.traditionsHeading}
          </h2>
          <p className="text-sm mb-10" style={{ color: "var(--text-muted)" }}>{t.home.traditionsSubtext}</p>

          <div className="grid md:grid-cols-3 gap-5">
            {TRAD_IDS.map((id) => {
              const data = tradData[id];
              return (
                <div key={id} className="rounded-2xl p-6 relative overflow-hidden card">
                  <div className="absolute -bottom-4 -end-2 select-none pointer-events-none" style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "7rem", fontWeight: 700,
                    color: "rgba(201,168,76,0.05)", lineHeight: 1,
                  }}>
                    {tradGlyphs[id]}
                  </div>
                  <TraditionBadge tradition={id} size="md" />
                  <h3 className="mt-3 mb-1 text-xl" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
                    {data.name}
                  </h3>
                  <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>{data.range}</p>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>{data.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tradFigures[id].map((f) => (
                      <span key={f} className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border-subtle)", color: "var(--text-secondary)" }}>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Connection sample ──────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1" style={{ background: "linear-gradient(to end, transparent, var(--gold-dim))" }} />
          <span className="text-xs uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>{t.home.connectionLabel}</span>
          <div className="h-px flex-1" style={{ background: "linear-gradient(to start, transparent, var(--gold-dim))" }} />
        </div>

        <div className="rounded-2xl p-8" style={{
          background: "linear-gradient(135deg, var(--gold-faint), rgba(41,128,185,0.03))",
          border: "1px solid var(--border-color)",
        }}>
          {(() => {
            const heConn = isHe && connection.he ? connection.he : null;
            const items = [heConn?.from ?? connection.from, heConn?.to ?? connection.to];
            return (
              <>
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-5">
                  {items.map((item, i) => (
                    <>
                      {i === 1 && <ArrowRight key="arrow" size={18} style={{ color: "var(--gold)", flexShrink: 0 }} className="flip-rtl" />}
                      <div key={item} className="rounded-xl px-4 py-2 text-sm font-medium"
                        style={{
                          background: i === 0 ? "rgba(41,128,185,0.1)" : "rgba(192,57,43,0.1)",
                          border: `1px solid ${i === 0 ? "rgba(41,128,185,0.3)" : "rgba(192,57,43,0.3)"}`,
                          color: i === 0 ? "var(--greek-color)" : "var(--jewish-color)",
                          fontFamily: isHe ? "'Frank Ruhl Libre', serif" : "'Cormorant Garamond', serif",
                          fontSize: "1.05rem",
                        }}>
                        {item}
                      </div>
                    </>
                  ))}
                </div>
                <p className="text-base leading-relaxed" style={{ fontFamily: isHe ? "'Frank Ruhl Libre', serif" : "'EB Garamond', serif", color: "var(--text-secondary)", fontSize: "1.1rem" }}>
                  {heConn?.insight ?? connection.insight}
                </p>
              </>
            );
          })()}
          <div className="flex gap-2 mt-4">
            {connection.topics.map((topic) => (
              <Link key={topic} href={`/learn/beginner/${topic}`}
                className="text-xs px-2 py-1 rounded-lg transition-colors"
                style={{ background: "var(--gold-faint)", border: "1px solid var(--border-color)", color: "var(--gold-dim)" }}>
                {isHe ? (TOPICS.find((tp) => tp.slug === topic)?.he?.title ?? topic.replace(/-/g, " ")) : topic.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured topics ────────────────────────────────────────────── */}
      <section className="py-16" style={{ background: "rgba(255,255,255,0.01)", borderTop: "1px solid var(--border-color)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
                {t.home.featuredHeading}
              </h2>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>{t.home.featuredSubtext}</p>
            </div>
            <Link href="/learn" className="flex items-center gap-1.5 text-sm transition-colors hover:opacity-80"
              style={{ color: "var(--gold)" }}>
              {t.home.featuredViewAll} {TOPICS.length} <ArrowRight size={14} className="flip-rtl" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((topic) => <TopicCard key={topic.slug} topic={topic} />)}
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="py-10 text-center text-sm" style={{ borderTop: "1px solid var(--border-color)", color: "var(--text-muted)" }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--text-secondary)" }}>
          {t.home.footerQuote}
        </p>
        <p className="mt-2 text-xs">{t.home.footerSub}</p>
      </footer>
    </div>
  );
}
