import { ImageResponse } from "next/og";
import { getTopicBySlug } from "@/lib/curriculum";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TRAD_COLORS: Record<string, string> = {
  jewish: "#e06c5a", greek: "#5ba3d9", modern: "#52c97f",
  analytic: "#b97ed9", continental: "#c9a84c", eastern: "#e67e22",
  islamic: "#1abc9c", african: "#d35400",
};

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string; level: string }>;
}) {
  const { slug, level } = await params;
  const topic = getTopicBySlug(slug);
  const title = topic?.title ?? slug.replace(/-/g, " ");
  const desc = topic?.shortDescription ?? "";
  const levelLabel = level.charAt(0).toUpperCase() + level.slice(1);
  const traditions = (topic?.traditions ?? []).slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%",
          background: "#0d1117",
          display: "flex", flexDirection: "column",
          alignItems: "flex-start", justifyContent: "flex-end",
          padding: "60px 72px",
          position: "relative", overflow: "hidden",
        }}
      >
        {/* Background sigma */}
        <div style={{
          position: "absolute", top: -60, right: 20,
          fontSize: 400, color: "rgba(201,168,76,0.045)",
          fontWeight: 700, lineHeight: 1, fontFamily: "serif",
        }}>
          σ
        </div>

        {/* Gold line */}
        <div style={{ width: 56, height: 3, background: "#c9a84c", marginBottom: 28, borderRadius: 2 }} />

        {/* Title */}
        <div style={{
          fontSize: 68, fontWeight: 600, color: "#f0e6d2",
          lineHeight: 1.1, marginBottom: 20, fontFamily: "serif", maxWidth: 900,
        }}>
          {title}
        </div>

        {/* Description */}
        <div style={{
          fontSize: 26, color: "#7a6e60", maxWidth: 860,
          lineHeight: 1.5, marginBottom: 36, fontFamily: "serif",
        }}>
          {desc.length > 110 ? desc.slice(0, 110) + "…" : desc}
        </div>

        {/* Footer */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 22, color: "#c9a84c", letterSpacing: 4, fontFamily: "sans-serif", textTransform: "uppercase" }}>
            Sophia
          </div>
          <div style={{ width: 1, height: 20, background: "rgba(201,168,76,0.3)" }} />
          <div style={{ fontSize: 20, color: "#5a5248", fontFamily: "sans-serif", textTransform: "capitalize" }}>
            {levelLabel}
          </div>
          {traditions.length > 0 && (
            <>
              <div style={{ width: 1, height: 20, background: "rgba(201,168,76,0.3)" }} />
              <div style={{ display: "flex", gap: 8 }}>
                {traditions.map((tr) => (
                  <div key={tr} style={{
                    fontSize: 14, color: TRAD_COLORS[tr] ?? "#7f8c8d",
                    background: "rgba(255,255,255,0.05)",
                    border: `1px solid ${(TRAD_COLORS[tr] ?? "#7f8c8d")}55`,
                    padding: "3px 12px", borderRadius: 20,
                    fontFamily: "sans-serif", textTransform: "capitalize",
                  }}>
                    {tr}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
