// app/opengraph-image.tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Umair Amir — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#07090F",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Dot grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            left: -100,
            top: "30%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(196,255,77,0.06) 0%, transparent 70%)",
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
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 100,
              padding: "8px 16px",
              width: "fit-content",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#C4FF4D",
              }}
            />
            <span style={{ color: "#4B5A73", fontSize: 14 }}>
              Available for new projects
            </span>
          </div>

          {/* Name */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "#D8E0EF",
              lineHeight: 1.05,
            }}
          >
            Umair Amir
          </div>

          {/* Role */}
          <div style={{ fontSize: 28, color: "#4B5A73", lineHeight: 1.4 }}>
            Full-Stack Developer ·{" "}
            <span style={{ color: "#C4FF4D" }}>MERN · Web3 · AI</span>
          </div>

          {/* URL */}
          <div style={{ marginTop: 16, fontSize: 18, color: "#2A3A52" }}>
            umairamir.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
