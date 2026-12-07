import { ImageResponse } from "next/og";
import { PixelJ } from "@/lib/pixelJ";

export const alt = "João Paulo Candido · AI Automation & Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#3b82ff", fontSize: 84, fontWeight: 800, letterSpacing: -3 }}>João Paulo Candido</div>
          <div style={{ color: "#d9dfea", fontSize: 38, marginTop: 24 }}>AI Automation &amp; Software Engineer</div>
          <div style={{ color: "#6b778c", fontSize: 26, marginTop: 36 }}>Creativity and speed, wired together with AI.</div>
        </div>
        <PixelJ size={26} />
      </div>
    ),
    size,
  );
}
