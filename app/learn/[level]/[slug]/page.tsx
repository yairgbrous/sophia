import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, PenLine } from "lucide-react";
import { getTopicBySlug, TOPICS } from "@/lib/curriculum";
import type { Level } from "@/lib/types";
import LessonPage from "@/components/LessonPage";
import LevelSwitcher from "@/components/LevelSwitcher";

interface Params { level: string; slug: string; }

const VALID: Level[] = ["beginner", "intermediate", "advanced"];

export async function generateStaticParams() {
  return TOPICS.flatMap((t) => t.levels.map((l) => ({ level: l, slug: t.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { level, slug } = await params;
  const topic = getTopicBySlug(slug);
  const title = topic?.title ?? slug.replace(/-/g, " ");
  const description = topic?.shortDescription ?? "";
  const levelCap = level.charAt(0).toUpperCase() + level.slice(1);
  return {
    title: `${title} (${levelCap})`,
    description,
    openGraph: { title: `${title} — ${levelCap}`, description, type: "article" },
    twitter: { card: "summary_large_image", title: `${title} — ${levelCap}`, description },
  };
}

export default async function LessonRoute({ params }: { params: Promise<Params> }) {
  const { level, slug } = await params;
  if (!VALID.includes(level as Level)) notFound();
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  return (
    <div>
      {/* Level switcher bar */}
      <LevelSwitcher slug={slug} currentLevel={level as Level} />
      {/* Client-side lesson renderer — handles locale & loading */}
      <LessonPage slug={slug} level={level as Level} />
    </div>
  );
}
