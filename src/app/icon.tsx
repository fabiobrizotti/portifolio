import { ImageResponse } from "next/og";
import { BRAND_COLORS } from "@/lib/brand-palette";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 16,
          background: BRAND_COLORS.icon.background,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: BRAND_COLORS.icon.accent,
          fontWeight: 800,
          borderRadius: "20%",
          border: `1px solid ${BRAND_COLORS.icon.accent}`,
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