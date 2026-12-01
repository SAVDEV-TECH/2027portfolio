import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/portfolio";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.headline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1120",
          padding: "64px 72px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
          border: "1px solid #1F2937",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#111827",
                border: "1px solid #1F2937",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              S
            </div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "#E2E8F0",
              }}
            >
              {SITE_CONFIG.name}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "999px",
              border: "1px solid #1F2937",
              backgroundColor: "#111827",
              padding: "10px 20px",
              fontSize: "18px",
              color: "#E2E8F0",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#F5B942",
              }}
            />
            <span>{SITE_CONFIG.availabilityBadge}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
              maxWidth: "980px",
            }}
          >
            {SITE_CONFIG.headline}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.45,
              color: "#94A3B8",
              maxWidth: "920px",
            }}
          >
            {SITE_CONFIG.subheadline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1F2937",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <div style={{ display: "flex", gap: "24px", color: "#3B82F6" }}>
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>PostgreSQL</span>
            <span>AI Workflows</span>
          </div>
          <div>{SITE_CONFIG.location}</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
