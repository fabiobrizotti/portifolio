import { ImageResponse } from "next/og";
import { BRAND_COLORS } from "@/lib/brand-palette";

export const alt = "Fabio Brizotti | Desenvolvedor Autônomo & IA";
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
          background: BRAND_COLORS.openGraph.background,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: BRAND_COLORS.openGraph.accent,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "20px",
          }}
        >
          Portfólio Profissional
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: BRAND_COLORS.openGraph.title,
            lineHeight: 1.1,
            marginBottom: "24px",
          }}
        >
          Fabio Brizotti
        </div>
        <div
          style={{
            fontSize: 32,
            color: BRAND_COLORS.openGraph.muted,
            maxWidth: "900px",
            lineHeight: 1.4,
          }}
        >
          Desenvolvedor Autônomo &amp; Especialista em IA
        </div>
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "40px",
          }}
        >
          <div
            style={{
              padding: "10px 24px",
              borderRadius: "9999px",
              background: BRAND_COLORS.openGraph.badgeBackground,
              color: BRAND_COLORS.openGraph.accent,
              fontSize: 20,
              fontWeight: 600,
              border: `1px solid ${BRAND_COLORS.openGraph.badgeBorder}`,
            }}
          >
            Next.js &bull; TypeScript &bull; Python &bull; IA
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}