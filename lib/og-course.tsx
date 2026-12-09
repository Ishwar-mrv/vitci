import { ImageResponse } from "next/og";

export interface CourseOgOptions {
  title: string;
  badge: string;
  duration: string;
  fee: string;
  mode?: string;
}

export const COURSE_OG_SIZE = {
  width: 1200,
  height: 630,
};

/**
 * Renders a lightweight 1200x630 PNG Open Graph card for individual course pages
 * so link previews on WhatsApp, Telegram, Facebook, and X stay fast and reliable.
 */
export function renderCourseOgImage({
  title,
  badge,
  duration,
  fee,
  mode = "70% Practical Lab",
}: CourseOgOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #020617 0%, #0f172a 55%, #1e293b 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle inner border */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "28px",
          }}
        />

        {/* Top Bar: Brand + Course Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "16px",
                background: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              V
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1.1,
                }}
              >
                Vision<span style={{ color: "#38bdf8" }}>IT</span>
              </span>
              <span
                style={{
                  fontSize: "13px",
                  color: "#94a3b8",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  marginTop: "4px",
                }}
              >
                Computer Institute
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "9999px",
              background: "rgba(37, 99, 235, 0.22)",
              border: "1px solid rgba(56, 189, 248, 0.4)",
              color: "#7dd3fc",
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            {badge}
          </div>
        </div>

        {/* Center: Course Headline & Info Pills */}
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <h1
            style={{
              fontSize: "52px",
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.18,
              letterSpacing: "-0.02em",
              margin: 0,
              maxWidth: "1020px",
            }}
          >
            {title}
          </h1>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: "14px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                color: "#f8fafc",
                fontSize: "22px",
                fontWeight: 600,
              }}
            >
              Duration: {duration}
            </div>
            <div
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: "14px",
                background: "rgba(16, 185, 129, 0.18)",
                border: "1px solid rgba(52, 211, 153, 0.4)",
                color: "#6ee7b7",
                fontSize: "22px",
                fontWeight: 700,
              }}
            >
              Fee: {fee}
            </div>
            <div
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: "14px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                color: "#cbd5e1",
                fontSize: "22px",
                fontWeight: 500,
              }}
            >
              {mode}
            </div>
          </div>
        </div>

        {/* Footer: Location & Contact */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "20px",
            color: "#94a3b8",
            fontSize: "19px",
          }}
        >
          <span>Pratappur, Surajpur (C.G.) • Hindi Medium Offline Classes</span>
          <span style={{ color: "#e2e8f0", fontWeight: 600 }}>visionitinstitute.com</span>
        </div>
      </div>
    ),
    COURSE_OG_SIZE
  );
}
