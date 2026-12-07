import { ImageResponse } from "next/og";
import { PixelJ } from "@/lib/pixelJ";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#06080c", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <PixelJ size={3} small />
      </div>
    ),
    size,
  );
}
