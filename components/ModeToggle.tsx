"use client";
import { GraduationCap, BookMarked } from "lucide-react";

interface Props {
  mode: "learn" | "teach";
  onChange: (m: "learn" | "teach") => void;
}

export default function ModeToggle({ mode, onChange }: Props) {
  return (
    <div
      className="inline-flex items-center rounded-full p-1 relative"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(201,168,76,0.2)",
      }}
      role="group"
      aria-label="Switch between learn and teach mode"
    >
      {/* Sliding background pill */}
      <div
        className="absolute top-1 bottom-1 rounded-full transition-all duration-300 ease-in-out"
        style={{
          width: "calc(50% - 4px)",
          left: mode === "learn" ? "4px" : "calc(50%)",
          background:
            mode === "learn"
              ? "linear-gradient(135deg, rgba(201,168,76,0.25), rgba(201,168,76,0.12))"
              : "linear-gradient(135deg, rgba(41,128,185,0.25), rgba(41,128,185,0.12))",
          border:
            mode === "learn"
              ? "1px solid rgba(201,168,76,0.4)"
              : "1px solid rgba(41,128,185,0.4)",
        }}
      />

      {/* Learn button */}
      <button
        onClick={() => onChange("learn")}
        className="relative z-10 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200"
        style={{ color: mode === "learn" ? "var(--gold)" : "var(--text-secondary)" }}
      >
        <BookMarked size={14} />
        <span>Learn</span>
      </button>

      {/* Teach button */}
      <button
        onClick={() => onChange("teach")}
        className="relative z-10 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200"
        style={{ color: mode === "teach" ? "#5ba3d9" : "var(--text-secondary)" }}
      >
        <GraduationCap size={14} />
        <span>Teach</span>
      </button>
    </div>
  );
}
