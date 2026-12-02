import { ImageResponse } from "next/og";

import { LOGO_IVORY, LOGO_TEAL, MARK_STROKE_PATH, MARK_STROKE_WIDTH } from "@/components/logo-paths";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// The app icon: the monogram in ivory on teal, full-bleed (iOS rounds the corners itself).
export default function AppleIcon() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="${MARK_STROKE_PATH}" fill="none" stroke="${LOGO_IVORY}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: LOGO_TEAL }}>
      <img src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`} width={150} height={150} alt="" />
    </div>,
    size,
  );
}
