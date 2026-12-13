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
