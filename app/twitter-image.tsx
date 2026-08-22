import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Halloween Express Inland Empire — Montclair, CA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(201,76,19,0.55), transparent 45%), radial-gradient(circle at 85% 80%, rgba(124,58,237,0.45), transparent 45%), linear-gradient(180deg, #0B0B0F 0%, #15131C 60%, #0B0B0F 100%)",
          fontFamily: "sans-serif",
          padding: "60px",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 40, left: 60, fontSize: 72, display: "flex" }}>
          🎃
        </div>
        <div style={{ position: "absolute", top: 60, right: 80, fontSize: 60, display: "flex" }}>
          👻
        </div>
        <div style={{ position: "absolute", bottom: 50, left: 90, fontSize: 50, display: "flex" }}>
          🦇
        </div>
        <div style={{ position: "absolute", bottom: 40, right: 60, fontSize: 54, display: "flex" }}>
          🕸️
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: 999,
            padding: "10px 26px",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#8FD14F",
            marginBottom: 24,
          }}
        >
          Open Year-Round · Montclair, CA
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 108,
            fontWeight: 800,
            color: "#F07830",
            letterSpacing: 1,
          }}
        >
          Halloween Express
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 46,
            fontWeight: 700,
            color: "rgba(255,255,255,0.92)",
            letterSpacing: 10,
            marginTop: 6,
          }}
        >
          INLAND EMPIRE
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "rgba(255,255,255,0.65)",
            marginTop: 26,
            maxWidth: 820,
            textAlign: "center",
          }}
        >
          Costumes, decor, animated props, masks & wigs — the Inland Empire&apos;s year-round
          Halloween superstore.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            fontSize: 24,
            color: "rgba(255,255,255,0.55)",
            fontWeight: 600,
            marginTop: 30,
          }}
        >
          <div style={{ display: "flex" }}>📍 8945 Central Ave, Montclair, CA</div>
          <div style={{ display: "flex", color: "#C94C13" }}>⭐ 4.5 Google Reviews</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
