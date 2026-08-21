// app/opengraph-image.tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Umair Amir — AI & Blockchain Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#fffbf5",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          border: "10px solid #231914",
        }}
      >
        {/* Offset accent block */}
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 60,
            width: 180,
            height: 180,
            border: "4px solid #231914",
            borderRadius: 28,
            background: "#f25c18",
            boxShadow: "10px 10px 0 0 #231914",
          }}
        />

        {/* Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, position: "relative" }}>
          {/* Availability badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid rgba(242,92,24,0.3)",
              borderRadius: 100,
              padding: "8px 16px",
              width: "fit-content",
              background: "#fcebdd",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#f25c18",
              }}
            />
            <span style={{ color: "#5a2a0c", fontSize: 14 }}>
              Available for new projects
            </span>
          </div>

          {/* Name */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "#231914",
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
            }}
          >
            Umair Amir
          </div>

          {/* Role */}
          <div style={{ fontSize: 28, color: "#7a6a5d", lineHeight: 1.4 }}>
            AI & Blockchain Engineer ·{" "}
            <span style={{ color: "#f25c18" }}>AI Agents · RAG · RWA</span>
          </div>

          {/* URL */}
          <div style={{ marginTop: 16, fontSize: 18, color: "#a4988a" }}>
            umairamir.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
