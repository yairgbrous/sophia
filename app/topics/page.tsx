"use client";
import Link from "next/link";
import { TOPICS } from "@/lib/curriculum";
import { useApp } from "@/lib/i18n";
import TraditionBadge from "@/components/TraditionBadge";
import type { Tradition } from "@/lib/types";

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

export default function TopicsPage() {
  const { locale, t } = useApp();
  const isHe = locale === "he";
  const domains = Array.from(new Set(TOPICS.map((tp) => tp.domain)));

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "5rem" }}>
      <div className="py-14 px-6"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 0%, var(--gold-faint) 0%, transparent 70%)", borderBottom: "1px solid var(--border-color)" }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
            {t.topics.heading}
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>{t.topics.subtext}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-10 space-y-14">
        {domains.map((dom) => {
          const domTopics = TOPICS.filter((tp) => tp.domain === dom);
          const icon = ICONS[dom] ?? "●";
          return (
            <section key={dom}>
              <div className="flex items-center gap-3 mb-6">
                <span style={{ fontFamily: "monospace", fontSize: "1.5rem", color: "var(--gold)" }}>{icon}</span>
                <div>
                  <h2 className="text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
                    {t.domains[dom] ?? dom}
                  </h2>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {domTopics.length} {t.catalog.topicsLabel}
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {domTopics.map((topic) => {
                  const title = isHe ? (topic.he?.title ?? topic.title) : topic.title;
                  const description = isHe ? (topic.he?.shortDescription ?? topic.shortDescription) : topic.shortDescription;
                  const guidingQuestions = isHe
                    ? (topic.he?.guidingQuestions ?? topic.guidingQuestions)
                    : topic.guidingQuestions;

                  return (
                    <div key={topic.slug} className="card rounded-2xl p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                        <h3 className="text-xl" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
                          {title}
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {topic.traditions.map((tr: Tradition) => <TraditionBadge key={tr} tradition={tr} />)}
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed mb-4"
                        style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "var(--text-secondary)" }}>
                        {description}
                      </p>

                      <div className="mb-5">
                        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>
                          {t.topics.guidingQuestions}
                        </p>
                        <div className="space-y-2">
                          {guidingQuestions.map((gq, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl"
                              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-color)" }}>
                              {gq.tradition && (
                                <span className="mt-0.5 flex-shrink-0">
                                  <TraditionBadge tradition={gq.tradition} />
                                </span>
                              )}
                              <span className="text-sm italic"
                                style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "var(--cream-dim)" }}>
                                "{gq.question}"
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {topic.levels.map((l) => (
                          <Link key={l} href={`/learn/${l}/${topic.slug}`}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:opacity-80 pill-${l}`}>
                            {t.levels[l]} →
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
