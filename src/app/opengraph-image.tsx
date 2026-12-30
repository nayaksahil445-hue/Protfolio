import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site-config";

export const runtime = "edge";

export const alt = `${siteConfig.name} - Full Stack Developer & AI Engineer Portfolio`;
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
          padding: "60px 80px",
          backgroundColor: "#0A0E1A",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(67, 97, 238, 0.35) 0%, transparent 50%), radial-gradient(circle at 85% 80%, rgba(0, 230, 118, 0.25) 0%, transparent 50%)",
          color: "#F1F1F1",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle grid border frame */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1px solid rgba(67, 97, 238, 0.3)",
            borderRadius: "24px",
            pointerEvents: "none",
          }}
        />

        {/* Top Header Row */}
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
              backgroundColor: "rgba(67, 97, 238, 0.15)",
              border: "1px solid rgba(67, 97, 238, 0.4)",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "#00E676",
              }}
            />
            <span
              style={{
                fontSize: "18px",
                fontWeight: 600,
                color: "#00E676",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
              }}
            >
              Available For Work & Collaborations
            </span>
          </div>

          <span
            style={{
              fontSize: "18px",
              color: "#A0A0A0",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            Bhubaneswar, Odisha, India
          </span>
        </div>

        {/* Central Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginTop: "10px",
          }}
        >
          <div
            style={{
              fontSize: "72px",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
              color: "#FFFFFF",
              display: "flex",
              gap: "16px",
            }}
          >
            <span>Sahil</span>
            <span
              style={{
                backgroundImage: "linear-gradient(90deg, #4361EE, #00E676)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Nayak
            </span>
          </div>

          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              color: "#67E8F9",
              letterSpacing: "0.5px",
            }}
          >
            Full Stack Developer & AI Engineer
          </div>

          <div
            style={{
              fontSize: "20px",
              color: "#A0AEC0",
              maxWidth: "920px",
              lineHeight: 1.45,
            }}
          >
            Next.js • React • Python • OpenCV • MERN Stack • Data Science • Founder of Odisha Service Point (OSP)
          </div>
        </div>

        {/* Bottom Highlights & Social Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(42, 51, 72, 0.8)",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: "12px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                fontSize: "16px",
                fontWeight: 600,
                color: "#F1F1F1",
              }}
            >
              🏆 1st Place BPUT Exhibition 2025
            </div>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: "12px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                fontSize: "16px",
                fontWeight: 600,
                color: "#F1F1F1",
              }}
            >
              ⚡ TechSpire 1.0 Winner
            </div>
          </div>

          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#4361EE",
              letterSpacing: "1px",
            }}
          >
            linkedin.com/in/sahil-nayak-dev
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
