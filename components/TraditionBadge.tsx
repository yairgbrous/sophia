"use client";
import type { Tradition } from "@/lib/types";

const CONFIG: Record<Tradition, { label: string; color: string; bg: string; border: string }> = {
  jewish:      { label: "Jewish",      color: "#e06c5a", bg: "rgba(192,57,43,0.12)",   border: "rgba(192,57,43,0.4)"  },
  greek:       { label: "Greek",       color: "#5ba3d9", bg: "rgba(41,128,185,0.12)",  border: "rgba(41,128,185,0.4)" },
  modern:      { label: "Modern",      color: "#52c97f", bg: "rgba(39,174,96,0.12)",   border: "rgba(39,174,96,0.4)"  },
  analytic:    { label: "Analytic",    color: "#b97ed9", bg: "rgba(142,68,173,0.12)",  border: "rgba(142,68,173,0.4)"},
  continental: { label: "Continental", color: "#e88c5a", bg: "rgba(211,84,0,0.12)",    border: "rgba(211,84,0,0.4)"   },
  eastern:     { label: "Eastern",     color: "#4bbfb0", bg: "rgba(22,160,133,0.12)",  border: "rgba(22,160,133,0.4)"},
  islamic:     { label: "Islamic",     color: "#f0b429", bg: "rgba(243,156,18,0.12)",  border: "rgba(243,156,18,0.4)"},
  african:     { label: "African",     color: "#e08840", bg: "rgba(230,126,34,0.12)",  border: "rgba(230,126,34,0.4)"},
  other:       { label: "Other",       color: "#9a9a9a", bg: "rgba(150,150,150,0.1)",  border: "rgba(150,150,150,0.3)"},
};

interface Props {
  tradition: Tradition;
  size?: "sm" | "md";
}

export default function TraditionBadge({ tradition, size = "sm" }: Props) {
  const c = CONFIG[tradition] ?? CONFIG.other;
  const padding = size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${padding}`}
      style={{
        color: c.color,
        background: c.bg,
        border: `1px solid ${c.border}`,
      }}
    >
      {c.label}
    </span>
  );
}
