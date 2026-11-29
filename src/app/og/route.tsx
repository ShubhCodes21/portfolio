import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0d1117",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div style={{ color: "#39d353", fontSize: "28px" }}>
            {"$ whoami"}
          </div>
          <div style={{ color: "#f0f6fc", fontSize: "48px", fontWeight: 700 }}>
            Shubh Agarwal
          </div>
          <div style={{ color: "#8b949e", fontSize: "24px" }}>
            AI &amp; Backend Engineer &bull; RAG &bull; Agents
          </div>
          <div
            style={{
              marginTop: "24px",
              padding: "8px 24px",
              border: "2px solid #39d353",
              borderRadius: "8px",
              color: "#39d353",
              fontSize: "18px",
            }}
          >
            shubh@portfolio:~
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
