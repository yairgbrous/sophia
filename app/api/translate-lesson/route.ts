import { NextRequest, NextResponse } from "next/server";
import type { Lesson } from "@/lib/types";

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured" }, { status: 503 });
  }

  let lesson: Lesson;
  try {
    ({ lesson } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const prompt = `You are a philosophy translator specialising in Hebrew academic text.
Translate the following JSON lesson object from English to Hebrew.
Return ONLY valid JSON — no markdown fences, no commentary.

Rules:
- Translate all string values: title, subtitle, narrative, learningGoals, keyConcepts.term/definition/sourceText, discussionPrompts, readings.title/author/excerpt/note, teachingBlueprint headings/descriptions/prompts/passages/etc.
- Do NOT translate these fields: level, topicSlug, estimatedMinutes, traditions[], type, depthLevel
- Keep proper nouns for philosophers (Plato, Aristotle, Maimonides, etc.) in their standard Hebrew forms where known, otherwise transliterate.
- The result must be grammatically correct, natural Israeli Hebrew.
- Use right-to-left punctuation conventions.

Lesson JSON:
${JSON.stringify(lesson, null, 2)}`;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 8000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      return NextResponse.json({ error: err }, { status: 502 });
    }

    const data = await res.json();
    const raw: string = data.content[0]?.text ?? "";

    // Strip markdown fences if model added them anyway
    const clean = raw.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
    const translated: Lesson = JSON.parse(clean);

    return NextResponse.json({ lesson: translated });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
