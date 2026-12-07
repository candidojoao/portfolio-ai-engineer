// Pixel J for generated images (OG image + favicon). Pure JSX from the shared sprite.
import { BIG_STATIC, PAL, SMALL } from "./jSprite";

function runs(row: string) {
  const out: { k: string; n: number }[] = [];
  for (const ch of row) {
    const last = out[out.length - 1];
    if (last && last.k === ch) last.n++;
    else out.push({ k: ch, n: 1 });
  }
  return out;
}

export function PixelJ({ size, small = false }: { size: number; small?: boolean }) {
  const rows = small ? SMALL : BIG_STATIC;
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {rows.map((r, y) => (
        <div key={y} style={{ display: "flex", height: size }}>
          {runs(r).map((c, i) => (
            <div key={i} style={{ width: size * c.n, height: size, background: c.k !== "." && PAL[c.k] ? PAL[c.k] : "transparent" }} />
          ))}
        </div>
      ))}
    </div>
  );
}
