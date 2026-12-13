import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Map, Sparkles } from "lucide-react";
import { TOPICS, TRADITION_CONNECTIONS } from "@/lib/curriculum";
import TopicCard from "@/components/TopicCard";
import TraditionBadge from "@/components/TraditionBadge";

const TRADITIONS = [
  {
    id: "jewish" as const,
    name: "Jewish Philosophy",
    range: "Biblical — Present",
    description: "From Philo of Alexandria to Maimonides, Spinoza, Buber, Levinas — a tradition rooted in sacred text and relentless commentary.",
    figures: ["Maimonides", "Yehuda Halevi", "Spinoza", "Buber", "Levinas", "Fackenheim"],
    glyph: "א",
  },
  {
    id: "greek" as const,
    name: "Greek Philosophy",
    range: "Pre-Socratic — Neoplatonism",
    description: "From Heraclitus' fire to Plato's Forms and Aristotle's systematic reason — the founding vocabulary of Western thought.",
    figures: ["Plato", "Aristotle", "Socrates", "Heraclitus", "Plotinus", "Epicurus"],
    glyph: "φ",
  },
  {
    id: "modern" as const,
    name: "Modern & Contemporary",
    range: "17th century — Present",
    description: "Descartes' radical doubt, Kant's Copernican revolution, existentialism, analytic philosophy, and beyond.",
    figures: ["Descartes", "Kant", "Hegel", "Nietzsche", "Heidegger", "Rawls"],
    glyph: "∞",
  },
];

export default function Home() {
  const featured = TOPICS.slice(0, 6);
  const connection = TRADITION_CONNECTIONS[0];

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ padding: "6rem 1.5rem 5rem" }}>
        {/* Background radials */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 20% 30%, rgba(201,168,76,0.07) 0%, transparent 60%)," +
              "radial-gradient(ellipse 50% 40% at 80% 70%, rgba(41,128,185,0.05) 0%, transparent 60%)," +
              "radial-gradient(ellipse 40% 40% at 50% 50%, rgba(192,57,43,0.03) 0%, transparent 70%)",
          }}
        />

        {/* Large watermark letter */}
        <div
          className="pointer-events-none absolute -top-10 right-0 select-none"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(14rem, 30vw, 28rem)",
            color: "rgba(201,168,76,0.03)",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          σ
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="max-w-3xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium mb-6"
              style={{
                background: "rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.3)",
                color: "var(--gold)",
              }}
            >
              <Sparkles size={12} />
              Jewish · Greek · Modern · and all world philosophy
            </div>

            {/* Headline */}
            <h1
              className="mb-5"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.8rem, 7vw, 5rem)",
                fontWeight: 600,
                color: "var(--cream)",
                lineHeight: 1.05,
                letterSpacing: "-0.025em",
              }}
            >
              The examined life,
              <br />
              <span className="shimmer-text">beautifully guided.</span>
            </h1>

            {/* Sub */}
            <p
              className="max-w-2xl mb-8 text-xl"
              style={{
                fontFamily: "'EB Garamond', serif",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
              }}
            >
              Sophia is a philosophy curriculum that lets you{" "}
              <em style={{ color: "var(--gold-light)" }}>learn</em> deeply and{" "}
              <em style={{ color: "#5ba3d9" }}>teach</em> clearly — across Jewish,
              Greek, modern, and world traditions, at every level from first encounter to seminar.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/learn"
                className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, rgba(201,168,76,0.3), rgba(201,168,76,0.15))",
                  border: "1px solid rgba(201,168,76,0.5)",
                  color: "var(--gold-light)",
                }}
              >
                <BookOpen size={15} />
                Start Learning
              </Link>
              <Link
                href="/curriculum"
                className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "var(--text-secondary)",
                }}
              >
                <Map size={15} />
                See Curriculum
              </Link>
            </div>
          </div>

          {/* Stats row */}
          <div
            className="flex flex-wrap gap-6 mt-14 pt-8"
            style={{ borderTop: "1px solid var(--border-color)" }}
          >
            {[
              { n: `${TOPICS.length}`, label: "Topics" },
              { n: "3", label: "Levels each" },
              { n: "9+", label: "Traditions" },
              { n: "Learn / Teach", label: "Dual mode" },
            ].map(({ n, label }) => (
              <div key={label}>
                <p
                  className="text-2xl font-semibold"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}
                >
                  {n}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Learn / Teach Explainer ─────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Learn */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "rgba(201,168,76,0.05)",
              border: "1px solid rgba(201,168,76,0.2)",
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)" }}
              >
                <BookOpen size={16} style={{ color: "var(--gold)" }} />
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", color: "var(--cream)" }}>
                Learn Mode
              </h3>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Read the narrative lesson, explore key concepts, absorb primary texts, and reflect on
              discussion prompts — all at your own pace.
            </p>
          </div>

          {/* Teach */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "rgba(41,128,185,0.05)",
              border: "1px solid rgba(41,128,185,0.2)",
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "rgba(41,128,185,0.15)", border: "1px solid rgba(41,128,185,0.3)" }}
              >
                <GraduationCap size={16} style={{ color: "#5ba3d9" }} />
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", color: "var(--cream)" }}>
                Teach Mode
              </h3>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Switch any lesson into a full teaching blueprint — opening hook, lecture outline,
              primary text encounter, discussion activities, cross-tradition bridges, and exit ticket.
            </p>
          </div>
        </div>
      </section>

      {/* ── Traditions ─────────────────────────────────────────────────── */}
      <section
        className="py-16"
        style={{ background: "rgba(255,255,255,0.01)", borderTop: "1px solid var(--border-color)" }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <h2
            className="text-3xl mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
          >
            Three Central Traditions
          </h2>
          <p className="text-sm mb-10" style={{ color: "var(--text-muted)" }}>
            Plus Islamic, Eastern, African, Continental, Analytic, and more — not as separate tracks but in continuous dialogue.
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            {TRADITIONS.map((trad) => (
              <div
                key={trad.id}
                className="rounded-2xl p-6 relative overflow-hidden"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                }}
              >
                {/* Glyph watermark */}
                <div
                  className="absolute -bottom-4 -right-2 select-none pointer-events-none"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "7rem",
                    fontWeight: 700,
                    color: "rgba(201,168,76,0.05)",
                    lineHeight: 1,
                  }}
                >
                  {trad.glyph}
                </div>

                <TraditionBadge tradition={trad.id} size="md" />
                <h3
                  className="mt-3 mb-1 text-xl"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
                >
                  {trad.name}
                </h3>
                <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>
                  {trad.range}
                </p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                  {trad.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {trad.figures.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sample connection ───────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-8">
          <div
            className="h-px flex-1"
            style={{ background: "linear-gradient(to right, transparent, var(--gold-dim))" }}
          />
          <span className="text-xs uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
            Curriculum Connection
          </span>
          <div
            className="h-px flex-1"
            style={{ background: "linear-gradient(to left, transparent, var(--gold-dim))" }}
          />
        </div>

        <div
          className="rounded-2xl p-8"
          style={{
            background: "linear-gradient(135deg, rgba(201,168,76,0.05), rgba(41,128,185,0.03))",
            border: "1px solid rgba(201,168,76,0.15)",
          }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-5">
            <div
              className="rounded-xl px-4 py-2 text-sm font-medium"
              style={{
                background: "rgba(41,128,185,0.1)",
                border: "1px solid rgba(41,128,185,0.3)",
                color: "#5ba3d9",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.05rem",
              }}
            >
              {connection.from}
            </div>
            <ArrowRight size={18} style={{ color: "var(--gold)", flexShrink: 0 }} />
            <div
              className="rounded-xl px-4 py-2 text-sm font-medium"
              style={{
                background: "rgba(192,57,43,0.1)",
                border: "1px solid rgba(192,57,43,0.3)",
                color: "#e06c5a",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.05rem",
              }}
            >
              {connection.to}
            </div>
          </div>
          <p
            className="text-base leading-relaxed"
            style={{ fontFamily: "'EB Garamond', serif", color: "var(--text-secondary)", fontSize: "1.1rem" }}
          >
            {connection.insight}
          </p>
          <div className="flex gap-2 mt-4">
            {connection.topics.map((t) => (
              <Link
                key={t}
                href={`/learn/beginner/${t}`}
                className="text-xs px-2 py-1 rounded-lg transition-colors"
                style={{
                  background: "rgba(201,168,76,0.08)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  color: "var(--gold-dim)",
                }}
              >
                {t.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Topics ─────────────────────────────────────────────── */}
      <section
        className="py-16"
        style={{ background: "rgba(255,255,255,0.01)", borderTop: "1px solid var(--border-color)" }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
                Featured Topics
              </h2>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                Each available at Beginner, Intermediate, and Advanced levels
              </p>
            </div>
            <Link
              href="/learn"
              className="flex items-center gap-1.5 text-sm transition-colors hover:opacity-80"
              style={{ color: "var(--gold)" }}
            >
              View all {TOPICS.length} <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer
        className="py-10 text-center text-sm"
        style={{
          borderTop: "1px solid var(--border-color)",
          color: "var(--text-muted)",
        }}
      >
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--text-secondary)" }}>
          "Accept the truth from wherever it comes." — Maimonides
        </p>
        <p className="mt-2 text-xs">
          Sophia — Philosophy Curriculum · Built to learn and teach
        </p>
      </footer>
    </div>
  );
}
