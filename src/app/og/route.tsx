import { ImageResponse } from "next/og";

export const dynamic = "force-dynamic";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          background:
            "radial-gradient(ellipse 80% 60% at 60% 40%, #1a3d2b 0%, #0d1f14 50%, #060f0a 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* decorative blob */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, #3aff8015 0%, transparent 70%)",
          }}
        />

        {/* content wrapper */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
            height: "100%",
          }}
        >
          {/* top: logo + badge */}
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 0 }}>
              <span style={{ color: "white", fontWeight: 800, fontSize: 28, letterSpacing: "-0.5px" }}>
                China
              </span>
              <span style={{ color: "#c8ff00", fontWeight: 800, fontSize: 28, letterSpacing: "-0.5px" }}>
                Pay
              </span>
              <span style={{ color: "white", fontWeight: 800, fontSize: 28, letterSpacing: "-0.5px" }}>
                {" "}Guide
              </span>
            </div>
            <div
              style={{
                background: "rgba(200,255,0,0.12)",
                border: "1px solid rgba(200,255,0,0.3)",
                color: "#c8ff00",
                fontSize: 13,
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: 20,
                letterSpacing: "0.03em",
              }}
            >
              Interactive Diagnostic Tool
            </div>
          </div>

          {/* center: headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                color: "white",
                fontSize: 72,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-2px",
              }}
            >
              Payment not working
              <br />
              <span style={{ color: "#c8ff00" }}>in China?</span>
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: 24,
                fontWeight: 400,
                lineHeight: 1.4,
                maxWidth: 700,
              }}
            >
              Answer 2–3 questions — get the exact fix for your Alipay or WeChat Pay issue.
            </div>
          </div>

          {/* bottom: feature pills */}
          <div style={{ display: "flex", gap: 12 }}>
            {["🔍 Diagnose your issue", "⚠️ Error lookup", "📲 Setup guide", "🆘 Emergency cash"].map(
              (label) => (
                <div
                  key={label}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    color: "rgba(255,255,255,0.75)",
                    fontSize: 15,
                    fontWeight: 500,
                    padding: "8px 18px",
                    borderRadius: 24,
                  }}
                >
                  {label}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
