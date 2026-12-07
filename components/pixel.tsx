"use client";

import { useMemo } from "react";

export type Rect = { x: number; y: number; w: number; h: number; c: string };

/** Overwrite part of a row; '.' in `s` leaves the underlying pixel alone. */
export function put(rows: string[], y: number, x: number, s: string): string[] {
  const r = rows.slice();
  const line = r[y].split("");
  [...s].forEach((ch, i) => {
    if (ch !== ".") line[x + i] = ch;
  });
  r[y] = line.join("");
  return r;
}

/** Merge horizontal runs of the same colour into rects. */
export function toRects(rows: string[], pal: Record<string, string>): Rect[] {
  const out: Rect[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const k = row[x];
      let e = x;
      while (e < row.length && row[e] === k) e++;
      if (k !== "." && pal[k]) out.push({ x, y, w: e - x, h: 1, c: pal[k] });
      x = e;
    }
  });
  return out;
}

export function Pixel({
  rows,
  pal,
  cols,
  extra,
  className = "",
  style,
}: {
  rows: string[];
  pal: Record<string, string>;
  cols: number;
  extra?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const rects = useMemo(() => toRects(rows, pal), [rows, pal]);
  return (
    <svg
      viewBox={`0 0 ${cols} ${rows.length}`}
      shapeRendering="crispEdges"
      className={className}
      style={{ imageRendering: "pixelated", ...style }}
      aria-hidden
      focusable="false"
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill={r.c} />
      ))}
      {extra}
    </svg>
  );
}
