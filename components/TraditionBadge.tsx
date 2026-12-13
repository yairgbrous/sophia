"use client";
import type { Tradition } from "@/lib/types";
import { useT } from "@/lib/i18n";

const STYLES: Record<Tradition, { color: string; bg: string; border: string }> = {
  jewish:      { color: "var(--jewish-color)",      bg: "var(--jewish-bg)",      border: "var(--jewish-border)"      },
  greek:       { color: "var(--greek-color)",       bg: "var(--greek-bg)",       border: "var(--greek-border)"       },
  modern:      { color: "var(--modern-color)",      bg: "var(--modern-bg)",      border: "var(--modern-border)"      },
  analytic:    { color: "#b97ed9",  bg: "rgba(142,68,173,0.12)",  border: "rgba(142,68,173,0.4)" },
  continental: { color: "#e88c5a",  bg: "rgba(211,84,0,0.12)",    border: "rgba(211,84,0,0.4)"   },
  eastern:     { color: "#4bbfb0",  bg: "rgba(22,160,133,0.12)",  border: "rgba(22,160,133,0.4)" },
  islamic:     { color: "#f0b429",  bg: "rgba(243,156,18,0.12)",  border: "rgba(243,156,18,0.4)" },
  african:     { color: "#e08840",  bg: "rgba(230,126,34,0.12)",  border: "rgba(230,126,34,0.4)" },
  other:       { color: "#9a9a9a",  bg: "rgba(150,150,150,0.1)",  border: "rgba(150,150,150,0.3)"},
};

interface Props {
  tradition: Tradition;
  size?: "sm" | "md";
}

export default function TraditionBadge({ tradition, size = "sm" }: Props) {
  const t = useT();
  const s = STYLES[tradition] ?? STYLES.other;
  const p = size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";
  const label = t.tradLabels[tradition as keyof typeof t.tradLabels] ?? tradition;

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium leading-none ${p}`}
      style={{ color: s.color, background: s.bg, border: `1px solid ${s.border}` }}
    >
      {label}
    </span>
  );
}
