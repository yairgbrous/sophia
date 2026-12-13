import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, PenLine } from "lucide-react";
import { getLesson } from "@/lib/content";
import { getTopicBySlug, TOPICS } from "@/lib/curriculum";
import type { Level } from "@/lib/types";
import LessonPage from "@/components/LessonPage";
import LevelBadge from "@/components/LevelBadge";

interface Params {
  level: string;
  slug: string;
}

const VALID_LEVELS: Level[] = ["beginner", "intermediate", "advanced"];

export async function generateStaticParams() {
  return TOPICS.flatMap((t) =>
    t.levels.map((l) => ({ level: l, slug: t.slug }))
  );
}

export default async function LessonRoute({ params }: { params: Promise<Params> }) {
  const { level, slug } = await params;

  if (!VALID_LEVELS.includes(level as Level)) notFound();

  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const lesson = await getLesson(slug, level as Level);
  const otherLevels = VALID_LEVELS.filter((l) => l !== level);

  // If no lesson exists yet, show a "coming soon" placeholder
  if (!lesson) {
    return (
      <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          className="max-w-lg mx-auto px-6 text-center rounded-2xl p-10"
          style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
        >
          <div className="text-5xl mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--gold)" }}>
            ✦
          </div>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", color: "var(--cream)", marginBottom: "0.75rem" }}
          >
            {topic.title}
          </h2>
          <LevelBadge level={level as Level} />
          <p className="mt-4 mb-6 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            This lesson is being written. The full content for{" "}
            <strong style={{ color: "var(--cream)" }}>{topic.title}</strong> at the{" "}
            <strong style={{ color: "var(--cream)" }}>{level}</strong> level will be available soon.
          </p>

          <div className="flex flex-col gap-2">
            {otherLevels.map((l) => (
              <Link
                key={l}
                href={`/learn/${l}/${slug}`}
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm transition-all"
                style={{
                  background: "rgba(201,168,76,0.08)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  color: "var(--gold)",
                }}
              >
                <LevelBadge level={l} />
                Try the {l} version
              </Link>
            ))}
            <Link
              href="/learn"
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm transition-all mt-2"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <ArrowLeft size={14} />
              Back to catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Level switcher bar */}
      <div
        className="sticky top-14 z-40 flex items-center justify-between px-6 py-2.5"
        style={{
          background: "rgba(13,17,23,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--border-color)",
        }}
      >
        <Link
          href="/learn"
          className="flex items-center gap-1.5 text-xs transition-colors hover:opacity-80"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft size={12} />
          Catalog
        </Link>

        <div className="flex items-center gap-1.5">
          <span className="text-xs mr-1" style={{ color: "var(--text-muted)" }}>Level:</span>
          {VALID_LEVELS.map((l) => (
            <Link
              key={l}
              href={`/learn/${l}/${slug}`}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${l === level ? `pill-${l}` : ""}`}
              style={
                l !== level
                  ? {
                      color: "var(--text-muted)",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--border-color)",
                    }
                  : {}
              }
            >
              {l[0].toUpperCase() + l.slice(1)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
          <PenLine size={12} />
          <span className="hidden sm:inline">Switch mode on the lesson</span>
        </div>
      </div>

      <LessonPage lesson={lesson} />
    </div>
  );
}
