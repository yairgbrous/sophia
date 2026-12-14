"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { TOPICS } from "@/lib/curriculum";
import type { Level, Tradition } from "@/lib/types";
import { useApp } from "@/lib/i18n";
import TopicCard from "@/components/TopicCard";

const LEVELS: Level[] = ["beginner", "intermediate", "advanced"];
const TRADITIONS: Tradition[] = ["jewish", "greek", "modern", "analytic", "continental", "eastern", "islamic", "african"];
const DOMAINS = Array.from(new Set(TOPICS.map((t) => t.domain))).sort();

export default function LearnPage() {
  const { locale, t } = useApp();
  const [search, setSearch] = useState("");
  const [lvl, setLvl] = useState<Level | "all">("all");
  const [trad, setTrad] = useState<Tradition | "all">("all");
  const [domain, setDomain] = useState("all");

  const filtered = TOPICS.filter((tp) => {
    const q = search.toLowerCase();
    const heTitle = tp.he?.title?.toLowerCase() ?? "";
    const heDesc = tp.he?.shortDescription?.toLowerCase() ?? "";
    return (
      (!q || tp.title.toLowerCase().includes(q) || tp.domain.toLowerCase().includes(q) || tp.shortDescription.toLowerCase().includes(q) || (locale === "he" && (heTitle.includes(q) || heDesc.includes(q)))) &&
      (lvl === "all" || tp.levels.includes(lvl)) &&
      (trad === "all" || tp.traditions.includes(trad)) &&
      (domain === "all" || tp.domain === domain)
    );
  });

  const btnStyle = (active: boolean) => ({
    background: active ? "var(--gold-faint)" : "rgba(255,255,255,0.03)",
    border: `1px solid ${active ? "var(--border-hover)" : "var(--border-color)"}`,
    color: active ? "var(--gold)" : "var(--text-secondary)",
  });

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "4rem" }}>
      {/* Header */}
      <div className="relative py-14 px-6"
        style={{ background: "radial-gradient(ellipse 60% 80% at 50% 0%, var(--gold-faint) 0%, transparent 70%)", borderBottom: "1px solid var(--border-color)" }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}>
            {t.catalog.heading}
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            {TOPICS.length} {t.catalog.subtext}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-8">
        {/* Filters */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Search */}
          <div className="relative max-w-md">
            <Search size={14} className="absolute start-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder={t.catalog.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl py-2.5 text-sm"
              style={{ paddingInlineStart: "2.25rem", paddingInlineEnd: "1rem" }}
            />
          </div>

          {/* Level filter */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{t.catalog.filterLevel}</span>
            <div className="flex gap-1.5">
              {(["all", ...LEVELS] as const).map((l) => (
                <button key={l} onClick={() => setLvl(l)}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-all"
                  style={btnStyle(lvl === l)}>
                  {l === "all" ? t.catalog.all : t.levels[l]}
                </button>
              ))}
            </div>

            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{t.catalog.filterTradition}</span>
            <select value={trad} onChange={(e) => setTrad(e.target.value as Tradition | "all")}
              className="px-3 py-1 rounded-full text-xs cursor-pointer">
              <option value="all">{t.catalog.allTraditions}</option>
              {TRADITIONS.map((tr) => (
                <option key={tr} value={tr}>{t.tradLabels[tr as keyof typeof t.tradLabels]}</option>
              ))}
            </select>

            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{t.catalog.filterDomain}</span>
            <select value={domain} onChange={(e) => setDomain(e.target.value)}
              className="px-3 py-1 rounded-full text-xs cursor-pointer">
              <option value="all">{t.catalog.allDomains}</option>
              {DOMAINS.map((d) => (
                <option key={d} value={d}>{t.domains[d] ?? d}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Count */}
        <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>
          {t.catalog.showing} {filtered.length} {t.catalog.of} {TOPICS.length} {t.catalog.topicsLabel}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} defaultLevel={lvl === "all" ? "beginner" : lvl} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24" style={{ color: "var(--text-muted)" }}>
            <p className="text-2xl mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{t.catalog.noResults}</p>
            <p className="text-sm">{t.catalog.noResultsSub}</p>
          </div>
        )}
      </div>
    </div>
  );
}
