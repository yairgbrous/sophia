"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TOPICS, TRADITION_CONNECTIONS, STYLE_GUIDE } from "@/lib/curriculum";
import { useApp } from "@/lib/i18n";
import TraditionBadge from "@/components/TraditionBadge";

export default function CurriculumPage() {
  const { locale, t } = useApp();
  const isHe = locale === "he";
  const domains = Array.from(new Set(TOPICS.map((tp) => tp.domain)));

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "5rem" }}>
      <div className="py-14 px-6"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 0%, var(--gold-faint) 0%, transparent 70%)", borderBottom: "1px solid var(--border-color)" }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
            {t.curriculum.heading}
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            {t.curriculum.subtext} {TOPICS.length} {t.curriculum.topicsLabel}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-10 space-y-14">
        {/* Bridges */}
        <section>
          <h2 className="text-2xl mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}>
            {t.curriculum.bridgesHeading}
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>{t.curriculum.bridgesSub}</p>
          <div className="space-y-4">
            {TRADITION_CONNECTIONS.map((conn, i) => {
              const heConn = isHe && conn.he ? conn.he : null;
              const items = [heConn?.from ?? conn.from, heConn?.to ?? conn.to];
              return (
              <div key={i} className="card rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
                  {items.map((item, j) => (
                    <>
                      {j === 1 && <ArrowRight key="arr" size={15} style={{ color: "var(--gold)", flexShrink: 0 }} className="flip-rtl" />}
                      <div key={item} className="rounded-xl px-3 py-1.5 text-sm font-medium flex-shrink-0"
                        style={{
                          background: j === 0 ? "rgba(41,128,185,0.1)" : "rgba(192,57,43,0.1)",
                          border: `1px solid ${j === 0 ? "rgba(41,128,185,0.3)" : "rgba(192,57,43,0.3)"}`,
                          color: j === 0 ? "var(--greek-color)" : "var(--jewish-color)",
                          fontFamily: isHe ? "'Frank Ruhl Libre', serif" : "'Cormorant Garamond', serif",
                          fontSize: "1rem",
                        }}>
                        {item}
                      </div>
                    </>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4"
                  style={{ fontFamily: isHe ? "'Frank Ruhl Libre', serif" : "'EB Garamond', serif", fontSize: "1.05rem", color: "var(--text-secondary)" }}>
                  {heConn?.insight ?? conn.insight}
                </p>
                <div className="flex gap-2">
                  {conn.topics.map((tp) => (
                    <Link key={tp} href={`/learn/beginner/${tp}`}
                      className="text-xs px-2 py-1 rounded-lg transition-colors hover:opacity-80"
                      style={{ background: "var(--gold-faint)", border: "1px solid var(--border-color)", color: "var(--gold-dim)" }}>
                      {isHe ? (TOPICS.find((t) => t.slug === tp)?.he?.title ?? tp.replace(/-/g, " ")) : tp.replace(/-/g, " ")}
                    </Link>
                  ))}
                </div>
              </div>
            );
            })}
          </div>
        </section>

        {/* Domains map */}
        <section>
          <h2 className="text-2xl mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}>
            {t.curriculum.domainsHeading}
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>{t.curriculum.domainsSub}</p>
          {domains.map((dom) => {
            const domTopics = TOPICS.filter((tp) => tp.domain === dom);
            return (
              <div key={dom} className="mb-8">
                <h3 className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--text-muted)" }}>
                  {t.domains[dom] ?? dom}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {domTopics.map((topic) => (
                    <Link key={topic.slug} href={`/learn/beginner/${topic.slug}`}
                      className="card group flex items-start justify-between p-4">
                      <div>
                        <p className="font-semibold mb-1 group-hover:text-[var(--gold)] transition-colors"
                          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--cream)" }}>
                          {isHe ? (topic.he?.title ?? topic.title) : topic.title}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {topic.traditions.slice(0, 3).map((tr) => <TraditionBadge key={tr} tradition={tr} />)}
                        </div>
                      </div>
                      <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 mt-1 flex-shrink-0 flip-rtl"
                        style={{ color: "var(--gold)" }} />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {/* Style guide */}
        <section>
          <h2 className="text-2xl mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}>
            {t.curriculum.styleHeading}
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>{t.curriculum.styleSub}</p>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {STYLE_GUIDE.principles.map((p) => (
              <div key={p.title} className="rounded-xl p-5"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                <p className="font-semibold mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "var(--gold)" }}>
                  {p.title}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{p.description}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl p-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
            <h3 className="text-lg mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
              {t.curriculum.levelGuidelinesHeading}
            </h3>
            <div className="space-y-4">
              {(["beginner", "intermediate", "advanced"] as const).map((l) => (
                <div key={l}>
                  <span className={`inline-block mb-2 text-xs px-2.5 py-0.5 rounded-full pill-${l}`}>
                    {t.levels[l]}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {STYLE_GUIDE.levelGuidelines[l]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-6 mt-4"
            style={{ background: "var(--gold-faint)", border: "1px solid var(--border-color)" }}>
            <h3 className="text-lg mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
              {t.curriculum.viewpointHeading}
            </h3>
            <p className="text-sm leading-relaxed"
              style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", color: "var(--text-secondary)" }}>
              {STYLE_GUIDE.viewpointPolicy}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
