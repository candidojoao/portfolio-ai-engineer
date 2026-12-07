// Shared pixel J for generated images (OG image + favicon). Pure JSX, no client code.
const J = ["....xxxxxx", "....xxxxxx", "......xx..", "......xx..", "......xx..", "......xx..", "x.....xx..", "xx....xx..", ".xxxxxxx..", "..xxxxx..."];

export function PixelJ({ size, color = "#3b82ff" }: { size: number; color?: string }) {
  const rows = J.map((r) => r.padEnd(10, "."));
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {rows.map((r, y) => (
        <div key={y} style={{ display: "flex" }}>
          {[...r].map((c, x) => (
            <div key={x} style={{ width: size, height: size, background: c === "x" ? color : "transparent" }} />
          ))}
        </div>
      ))}
    </div>
  );
}
