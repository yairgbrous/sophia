import Link from "next/link";
import { TOPICS } from "@/lib/curriculum";
import TraditionBadge from "@/components/TraditionBadge";
import type { Tradition } from "@/lib/types";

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

export default function TopicsPage() {
  const domains = Array.from(new Set(TOPICS.map((t) => t.domain)));

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "5rem" }}>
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
            Topic Browser
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Browse all {TOPICS.length} philosophy topics by domain — with guiding questions
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-10 space-y-14">
        {domains.map((domain) => {
          const domainTopics = TOPICS.filter((t) => t.domain === domain);
          const icon = DOMAIN_ICONS[domain] ?? "●";
          return (
            <section key={domain}>
              <div className="flex items-center gap-3 mb-6">
                <span style={{ fontFamily: "monospace", fontSize: "1.5rem", color: "var(--gold)" }}>{icon}</span>
                <div>
                  <h2
                    className="text-2xl"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
                  >
                    {domain}
                  </h2>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {domainTopics.length} topic{domainTopics.length > 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {domainTopics.map((topic) => (
                  <div
                    key={topic.slug}
                    className="rounded-2xl p-6"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
                  >
                    {/* Title row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                      <h3
                        className="text-xl"
                        style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
                      >
                        {topic.title}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {topic.traditions.map((t: Tradition) => <TraditionBadge key={t} tradition={t} />)}
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "var(--text-secondary)" }}
                    >
                      {topic.shortDescription}
                    </p>

                    {/* Guiding questions */}
                    <div className="mb-5">
                      <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>
                        Guiding Questions
                      </p>
                      <div className="space-y-2">
                        {topic.guidingQuestions.map((gq, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 p-3 rounded-xl"
                            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-color)" }}
                          >
                            {gq.tradition && (
                              <span className="mt-0.5 flex-shrink-0">
                                <TraditionBadge tradition={gq.tradition} />
                              </span>
                            )}
                            <span
                              className="text-sm italic"
                              style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "var(--cream-dim)" }}
                            >
                              "{gq.question}"
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Level links */}
                    <div className="flex flex-wrap gap-2">
                      {topic.levels.map((l) => (
                        <Link
                          key={l}
                          href={`/learn/${l}/${topic.slug}`}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:opacity-80 pill-${l}`}
                        >
                          {l[0].toUpperCase() + l.slice(1)} →
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
