import { ImageResponse } from "next/og";
import { BRAND_COLORS } from "@/lib/brand-palette";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 84,
          background: BRAND_COLORS.icon.background,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: BRAND_COLORS.icon.accent,
          fontWeight: 800,
          borderRadius: "24%",
          border: `4px solid ${BRAND_COLORS.icon.accent}`,
        }}
      >
        FB
      </div>
    ),
    {
      ...size,
    }
  );
}