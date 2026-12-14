import { notFound } from "next/navigation";
import { TOPICS } from "@/lib/curriculum";
import FlashcardClient from "@/components/FlashcardClient";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export default async function FlashcardsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = TOPICS.find((t) => t.slug === slug);
  if (!topic) notFound();
  return (
    <FlashcardClient
      slug={slug}
      topicTitle={topic.title}
      levels={topic.levels}
    />
  );
}
