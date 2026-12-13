"use client";
import { GraduationCap, BookMarked } from "lucide-react";
import { useT } from "@/lib/i18n";

interface Props {
  mode: "learn" | "teach";
  onChange: (m: "learn" | "teach") => void;
}

export default function ModeToggle({ mode, onChange }: Props) {
  const t = useT();
  return (
    <div
      className="inline-flex items-center rounded-full p-1 relative"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid var(--border-color)",
      }}
      role="group"
    >
      {/* Sliding pill */}
      <div
        className="absolute top-1 bottom-1 rounded-full transition-all duration-300 ease-in-out"
        style={{
          width: "calc(50% - 4px)",
          insetInlineStart: mode === "learn" ? "4px" : "calc(50%)",
          background:
            mode === "learn"
              ? "linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.08))"
              : "linear-gradient(135deg, rgba(41,128,185,0.2), rgba(41,128,185,0.08))",
          border:
            mode === "learn"
              ? "1px solid rgba(201,168,76,0.4)"
              : "1px solid rgba(41,128,185,0.35)",
        }}
      />
      <button
        onClick={() => onChange("learn")}
        className="relative z-10 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200"
        style={{ color: mode === "learn" ? "var(--gold)" : "var(--text-secondary)" }}
      >
        <BookMarked size={13} />
        <span>{t.lesson.learn}</span>
      </button>
      <button
        onClick={() => onChange("teach")}
        className="relative z-10 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200"
        style={{ color: mode === "teach" ? "var(--greek-color)" : "var(--text-secondary)" }}
      >
        <GraduationCap size={13} />
        <span>{t.lesson.teach}</span>
      </button>
    </div>
  );
}
