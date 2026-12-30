import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const runtime = "edge";

export const alt = `${siteConfig.name} — Full Stack Developer & AI Engineer Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          padding: "56px 72px",
          backgroundColor: "#0D0B0E",
          backgroundImage:
            "radial-gradient(circle at 70% 42%, rgba(240, 78, 55, 0.28) 0%, rgba(160, 34, 24, 0.08) 45%, transparent 72%)",
          color: "#F7F2EF",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle outer frame */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            border: "1px solid rgba(255, 255, 255, 0.09)",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        {/* Giant faded background wordmark */}
        <div
          style={{
            position: "absolute",
            right: "36px",
            top: "120px",
            fontSize: "210px",
            fontWeight: 900,
            letterSpacing: "-6px",
            color: "rgba(240, 78, 55, 0.14)",
            lineHeight: 0.9,
            display: "flex",
          }}
        >
          FOLIO
        </div>

        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(240, 78, 55, 0.14)",
              border: "1px solid rgba(240, 78, 55, 0.45)",
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "50%",
                backgroundColor: "#22C55E",
              }}
            />
            <span
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: "#F7F2EF",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              Open to Internships &amp; Collabs
            </span>
          </div>

          <span
            style={{
              fontSize: "15px",
              color: "#B8ACA7",
              letterSpacing: "2.5px",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Bhubaneswar, Odisha
          </span>
        </div>

        {/* Center identity block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <div
            style={{
              fontSize: "86px",
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: "-2px",
              display: "flex",
              gap: "18px",
            }}
          >
            <span style={{ color: "#F7F2EF" }}>SAHIL</span>
            <span style={{ color: "#F04E37" }}>NAYAK</span>
          </div>

          <div
            style={{
              fontSize: "28px",
              fontWeight: 700,
              color: "#FF6A52",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Full Stack Developer &amp; AI Engineer
          </div>

          <div
            style={{
              fontSize: "20px",
              color: "#B8ACA7",
              maxWidth: "880px",
              lineHeight: 1.45,
            }}
          >
            Next.js · React · Node.js · Python · OpenCV · MySQL · Founder of Odisha Service Point (OSP)
          </div>
        </div>

        {/* Bottom stats / highlights */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "22px",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "14px" }}>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: "9999px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                fontSize: "15px",
                fontWeight: 600,
                color: "#F7F2EF",
                display: "flex",
              }}
            >
              1st Place · BPUT Exhibition 2025
            </div>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: "9999px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                fontSize: "15px",
                fontWeight: 600,
                color: "#F7F2EF",
                display: "flex",
              }}
            >
              Winner · TechSpire 1.0 Hackathon
            </div>
          </div>

          <div
            style={{
              fontSize: "17px",
              fontWeight: 700,
              color: "#F04E37",
              letterSpacing: "0.5px",
              display: "flex",
            }}
          >
            sahilnayak.dev
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
