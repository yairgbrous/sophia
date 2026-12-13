"use client";
import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { TOPICS } from "@/lib/curriculum";
import type { Level, Tradition } from "@/lib/types";
import TopicCard from "@/components/TopicCard";
import TraditionBadge from "@/components/TraditionBadge";

const LEVELS: Level[] = ["beginner", "intermediate", "advanced"];
const TRADITIONS: Tradition[] = ["jewish", "greek", "modern", "analytic", "continental", "eastern", "islamic", "african"];
const DOMAINS = Array.from(new Set(TOPICS.map((t) => t.domain))).sort();

export default function LearnPage() {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState<Level | "all">("all");
  const [tradFilter, setTradFilter] = useState<Tradition | "all">("all");
  const [domainFilter, setDomainFilter] = useState<string>("all");

  const filtered = TOPICS.filter((t) => {
    const matchSearch =
      !search ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.domain.toLowerCase().includes(search.toLowerCase()) ||
      t.shortDescription.toLowerCase().includes(search.toLowerCase());
    const matchLevel = levelFilter === "all" || t.levels.includes(levelFilter);
    const matchTrad = tradFilter === "all" || t.traditions.includes(tradFilter);
    const matchDomain = domainFilter === "all" || t.domain === domainFilter;
    return matchSearch && matchLevel && matchTrad && matchDomain;
  });

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "4rem" }}>
      {/* Header */}
      <div
        className="relative py-14 px-6"
        style={{
          background: "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(201,168,76,0.05) 0%, transparent 70%)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <h1
            className="text-4xl mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--cream)" }}
          >
            Course Catalog
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            {TOPICS.length} topics · 3 levels each · all traditions
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-8">
        {/* Filters */}
        <div className="flex flex-col gap-4 mb-8">
          {/* Search */}
          <div className="relative max-w-md">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Search topics, domains, descriptions…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl pl-9 pr-4 py-2.5 text-sm"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                color: "var(--text-primary)",
                outline: "none",
              }}
            />
          </div>

          {/* Filter row */}
          <div className="flex flex-wrap gap-4">
            {/* Level */}
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>Level:</span>
              <div className="flex gap-1.5">
                {(["all", ...LEVELS] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLevelFilter(l)}
                    className="px-3 py-1 rounded-full text-xs font-medium transition-all"
                    style={{
                      background: levelFilter === l ? "rgba(201,168,76,0.15)" : "rgba(255,255,255,0.03)",
                      border: levelFilter === l ? "1px solid rgba(201,168,76,0.4)" : "1px solid var(--border-color)",
                      color: levelFilter === l ? "var(--gold)" : "var(--text-secondary)",
                    }}
                  >
                    {l === "all" ? "All" : l[0].toUpperCase() + l.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Tradition */}
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>Tradition:</span>
              <select
                value={tradFilter}
                onChange={(e) => setTradFilter(e.target.value as Tradition | "all")}
                className="px-3 py-1 rounded-full text-xs"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                  outline: "none",
                }}
              >
                <option value="all">All traditions</option>
                {TRADITIONS.map((t) => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>

            {/* Domain */}
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>Domain:</span>
              <select
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value)}
                className="px-3 py-1 rounded-full text-xs"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                  outline: "none",
                }}
              >
                <option value="all">All domains</option>
                {DOMAINS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>
          Showing {filtered.length} of {TOPICS.length} topics
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} defaultLevel={levelFilter === "all" ? "beginner" : levelFilter} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24" style={{ color: "var(--text-muted)" }}>
            <p className="text-2xl mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>No topics found</p>
            <p className="text-sm">Try adjusting your filters or search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
