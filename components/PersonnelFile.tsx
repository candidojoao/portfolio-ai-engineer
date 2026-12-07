"use client";

import * as m from "framer-motion/m";
import { about } from "@/lib/data";
import { Pixel } from "./pixel";
import { Stagger, StaggerItem, Reveal } from "./Reveal";

/* ---- original 15x15 pixel icons, painted procedurally ---- */
type G = string[][];
const grid = (w: number, h: number): G => Array.from({ length: h }, () => Array(w).fill("."));
const out = (g: G) => g.map((r) => r.join(""));

function jersey() {
  const g = grid(15, 14);
  const mask = [
    "..####...####..",
    ".#####...#####.",
    "###############",
    "###############",
    "####.#####.####",
    "####.#####.####",
    "###..#####..###",
    ".....#####.....",
    ".....#####.....",
    ".....#####.....",
    ".....#####.....",
    ".....#####.....",
    ".....#####.....",
  ];
  mask.forEach((r, y) => [...r].forEach((c, x) => c === "#" && (g[y][x] = x % 2 ? "w" : "k")));
  // neck notch
  g[0][6] = "."; g[0][7] = "."; g[0][8] = ".";
  // outline (grey) around the shape so black stripes stay readable
  const o = grid(15, 14);
  g.forEach((r, y) => r.forEach((c, x) => {
    if (c !== ".") return;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (g[y + dy]?.[x + dx] && g[y + dy][x + dx] !== "." && g[y + dy][x + dx] !== "o") o[y][x] = "o";
  }));
  o.forEach((r, y) => r.forEach((c, x) => c === "o" && (g[y][x] = "o")));
  return out(g);
}

function crosshair() {
  const g = grid(15, 15);
  for (let i = 0; i < 15; i++) {
    if (i < 5 || i > 9) {
      g[i][7] = "b";
      g[7][i] = "b";
    }
  }
  // ring
  for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) {
    const d = Math.hypot(x - 7, y - 7);
    if (d > 4.2 && d < 5.4) g[y][x] = "s";
  }
  g[7][7] = "w";
  return out(g);
}

function ball() {
  const g = grid(19, 13);
  // boost flame: tapered, blue outside / white core, trailing left
  for (let x = 0; x < 8; x++) {
    const half = Math.round((x / 7) * 3.2);
    for (let y = 6 - half; y <= 6 + half; y++) g[y][x] = Math.abs(y - 6) <= half - 2 || (x > 4 && Math.abs(y - 6) < 1) ? "w" : "b";
  }
  for (let y = 0; y < 13; y++) for (let x = 8; x < 19; x++) {
    const d = Math.hypot(x - 13.5, y - 6);
    if (d <= 5.6) g[y][x] = d > 4.6 ? "s" : "w";
  }
  [[13, 6], [12, 6], [14, 6], [13, 5], [13, 7], [11, 2], [15, 2], [10, 8], [16, 9], [13, 10]].forEach(([x, y]) => (g[y][x] = "k"));
  return out(g);
}

function door() {
  const g = grid(15, 15);
  // original doorway — not a film reel
  for (let y = 1; y <= 13; y++) {
    g[y][3] = "s";
    g[y][11] = "s";
  }
  for (let x = 3; x <= 11; x++) g[1][x] = "s";
  for (let y = 2; y <= 13; y++) {
    for (let x = 4; x <= 10; x++) g[y][x] = "k";
  }
  for (let y = 2; y <= 13; y++) g[y][7] = "s";
  g[8][9] = "b";
  g[9][9] = "b";
  return out(g);
}

function note() {
  const g = grid(15, 15);
  // original eighth-note, site palette
  for (let y = 2; y <= 8; y++) g[y][10] = "b";
  for (let x = 6; x <= 10; x++) g[2][x] = "b";
  g[3][6] = "b"; g[3][7] = "b";
  // heads
  [[11, 5], [10, 4], [10, 5], [10, 6], [9, 5], [12, 5], [11, 4], [11, 6]].forEach(([y, x]) => (g[y][x] = "w"));
  [[13, 9], [12, 8], [12, 9], [12, 10], [11, 9], [14, 9], [13, 8], [13, 10]].forEach(([y, x]) => (g[y][x] = "w"));
  return out(g);
}

const IPAL = { w: "#f2f5fa", k: "#05070a", o: "#5b6880", b: "#3b82ff", s: "#3a4456" };

const icons = [
  { label: "Santos FC", rows: jersey(), cols: 15 },
  { label: "CS2", rows: crosshair(), cols: 15 },
  { label: "Rocket League", rows: ball(), cols: 19 },
  { label: "Severance", rows: door(), cols: 15 },
  { label: "Rock and metal", rows: note(), cols: 15 },
];

export default function PersonnelFile() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
      <Reveal className="border border-line bg-panel p-5 sm:p-6">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          file: <span className="text-accent">about.txt</span> · status: active
        </p>
        <Stagger className="space-y-4 text-base leading-relaxed text-fg/90 sm:text-lg">
          {about.map((p) => (
            <StaggerItem key={p}>
              <p>{p}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>

      <Reveal delay={0.1} className="border border-line bg-panel p-5 sm:p-6">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">Off the keyboard</p>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-3">
          {icons.map((ic) => (
            <li key={ic.label}>
              <m.button
                type="button"
                aria-label={ic.label}
                whileHover={{ y: [0, -9, 0], transition: { duration: 0.4 } }}
                className="flex w-full flex-col items-center gap-2 border border-line bg-bg/60 px-2 py-3 transition-colors hover:border-accent focus-visible:border-accent"
              >
                <Pixel rows={ic.rows} pal={IPAL} cols={ic.cols} className="h-10 w-10 sm:h-12 sm:w-12" />
                <span className="font-mono text-[11px] text-muted">{ic.label}</span>
              </m.button>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
