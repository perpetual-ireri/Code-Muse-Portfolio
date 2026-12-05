import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Code Muse Technologies — Engineering Intelligence & Scalable Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#08090B",
          color: "#F8FAFC",
          fontFamily: "Inter, system-ui, sans-serif",
          padding: "80px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "20%",
            right: "20%",
            height: "600px",
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(54,189,244,0.18), transparent 70%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "16px", zIndex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(54,189,244,0.3)",
              background: "rgba(54,189,244,0.08)",
              color: "#36BDF4",
              fontSize: 14,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            Code Muse Technologies
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.05,
            textAlign: "center",
            letterSpacing: "-0.03em",
            zIndex: 1,
          }}
        >
          Engineering <span style={{ color: "#36BDF4", fontStyle: "italic" }}>Intelligence</span>
          <br />
          &amp; Scalable <span style={{ color: "#5578FF" }}>Systems</span>
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 22,
            color: "#929BA8",
            textAlign: "center",
            zIndex: 1,
          }}
        >
          Full-stack software engineer · Nairobi, Kenya
        </div>
      </div>
    ),
    { ...size },
  );
}
