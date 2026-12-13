import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TOPICS, TRADITION_CONNECTIONS, STYLE_GUIDE } from "@/lib/curriculum";
import TraditionBadge from "@/components/TraditionBadge";

export default function CurriculumPage() {
  return (
    <div style={{ minHeight: "100vh", paddingBottom: "5rem" }}>
      {/* Header */}
      <div
        className="py-14 px-6"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(201,168,76,0.05) 0%, transparent 70%)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <h1
            className="text-4xl mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
          >
            Unified Curriculum
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            How Jewish, Greek, and modern philosophy speak to each other — across all {TOPICS.length} topics
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-10 space-y-14">
        {/* ── Cross-tradition connections ─────────────────────────────── */}
        <section>
          <h2
            className="text-2xl mb-1"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold-light)" }}
          >
            Cross-Tradition Bridges
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            These are the structural connections that run through the entire curriculum. Each bridge is
            explored in depth in the relevant lessons.
          </p>

          <div className="space-y-4">
            {TRADITION_CONNECTIONS.map((conn, i) => (
              <div
                key={i}
                className="rounded-2xl p-6"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                }}
              >
                {/* From → To */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
                  <div
                    className="rounded-xl px-3 py-1.5 text-sm font-medium flex-shrink-0"
                    style={{
                      background: "rgba(41,128,185,0.1)",
                      border: "1px solid rgba(41,128,185,0.3)",
                      color: "#5ba3d9",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1rem",
                    }}
                  >
                    {conn.from}
                  </div>
                  <ArrowRight size={16} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <div
                    className="rounded-xl px-3 py-1.5 text-sm font-medium flex-shrink-0"
                    style={{
                      background: "rgba(192,57,43,0.1)",
                      border: "1px solid rgba(192,57,43,0.3)",
                      color: "#e06c5a",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1rem",
                    }}
                  >
                    {conn.to}
                  </div>
                </div>

                {/* Insight */}
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", color: "var(--text-secondary)" }}
                >
                  {conn.insight}
                </p>

                {/* Topic links */}
                <div className="flex gap-2">
                  {conn.topics.map((t) => (
                    <Link
                      key={t}
                      href={`/learn/beginner/${t}`}
                      className="text-xs px-2 py-1 rounded-lg transition-colors hover:opacity-80"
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
            ))}
          </div>
        </section>

        {/* ── Domains map ─────────────────────────────────────────────── */}
        <section>
          <h2
            className="text-2xl mb-1"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold-light)" }}
          >
            Topics by Domain
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            Click any topic to start at the Beginner level.
          </p>

          {/* Group by domain */}
          {Array.from(new Set(TOPICS.map((t) => t.domain))).map((domain) => {
            const domainTopics = TOPICS.filter((t) => t.domain === domain);
            return (
              <div key={domain} className="mb-8">
                <h3
                  className="text-xs uppercase tracking-widest mb-3"
                  style={{ color: "var(--text-muted)" }}
                >
                  {domain}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {domainTopics.map((topic) => (
                    <Link
                      key={topic.slug}
                      href={`/learn/beginner/${topic.slug}`}
                      className="card group flex items-start justify-between p-4"
                    >
                      <div>
                        <p
                          className="font-semibold mb-1 group-hover:text-[var(--gold-light)] transition-colors"
                          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--cream)" }}
                        >
                          {topic.title}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {topic.traditions.slice(0, 3).map((t) => (
                            <TraditionBadge key={t} tradition={t} />
                          ))}
                        </div>
                      </div>
                      <ArrowRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 mt-1 flex-shrink-0"
                        style={{ color: "var(--gold)" }}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* ── Style Guide ──────────────────────────────────────────────── */}
        <section>
          <h2
            className="text-2xl mb-1"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold-light)" }}
          >
            Content Style Guide
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            Principles and conventions for writing and extending lessons.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {STYLE_GUIDE.principles.map((p) => (
              <div
                key={p.title}
                className="rounded-xl p-5"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
              >
                <p
                  className="font-semibold mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--gold-light)" }}
                >
                  {p.title}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {p.description}
                </p>
              </div>
            ))}
          </div>

          {/* Level guidelines */}
          <div
            className="rounded-2xl p-6"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
          >
            <h3
              className="text-lg mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
            >
              Level Guidelines
            </h3>
            <div className="space-y-4">
              {(["beginner", "intermediate", "advanced"] as const).map((l) => (
                <div key={l}>
                  <span className={`inline-block mb-2 text-xs px-2.5 py-0.5 rounded-full pill-${l}`}>
                    {l[0].toUpperCase() + l.slice(1)}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {STYLE_GUIDE.levelGuidelines[l]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Viewpoint policy */}
          <div
            className="rounded-2xl p-6 mt-4"
            style={{
              background: "rgba(201,168,76,0.05)",
              border: "1px solid rgba(201,168,76,0.15)",
            }}
          >
            <h3
              className="text-lg mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
            >
              Viewpoint Policy
            </h3>
            <p className="text-sm leading-relaxed" style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", color: "var(--text-secondary)" }}>
              {STYLE_GUIDE.viewpointPolicy}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
