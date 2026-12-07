"use client";

import * as m from "framer-motion/m";
import { about, profile } from "@/lib/data";
import { Pixel } from "./pixel";
import PhotoPortrait from "./PhotoPortrait";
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

function reel() {
  const g = grid(15, 15);
  for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) {
    const d = Math.hypot(x - 7, y - 7);
    if (d <= 6.6) g[y][x] = d > 5.6 ? "w" : "s";
  }
  const holes: [number, number][] = [[7, 3], [11, 6], [10, 10], [4, 10], [3, 6]];
  holes.forEach(([x, y]) => { g[y][x] = "k"; g[y + 1][x] = "k"; g[y][x + 1] = "k"; g[y + 1][x + 1] = "k"; });
  g[7][7] = "b"; g[7][6] = "w"; g[6][7] = "w"; g[7][8] = "w"; g[8][7] = "w";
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
  { label: "Cult cinema & Severance", rows: reel(), cols: 15 },
  { label: "From sertanejo to Limp Bizkit", rows: note(), cols: 15 },
];

function Barcode() {
  const w = [2, 1, 3, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1];
  return (
    <div aria-hidden className="flex h-9 items-stretch gap-[2px] overflow-hidden">
      {w.map((n, i) => (
        <span key={i} className="bg-fg/80" style={{ width: n * 1.5 }} />
      ))}
    </div>
  );
}

function Badge() {
  return (
    <div className="w-full max-w-[17rem] border border-accent/40 bg-[#05070a] p-4 shadow-[0_0_40px_-12px_rgba(59,130,255,.4)] lg:max-w-none">
      <div className="mx-auto mb-3 h-2 w-14 border border-line bg-bg" aria-hidden />
      <div className="mx-auto w-full max-w-[11rem]">
        <PhotoPortrait
          sizes="(min-width: 1024px) 176px, 160px"
          frameClassName="aspect-[3/4] w-full"
        />
      </div>
      <dl className="mt-4 space-y-1.5 font-mono text-[11px] leading-snug">
        {[
          ["Employee", profile.name],
          ["Department", "AI Automation"],
          ["Clearance", "remote / UTC-3"],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="inline text-muted">{k}: </dt>
            <dd className="inline text-fg">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 border-t border-dashed border-line pt-3">
        <Barcode />
      </div>
    </div>
  );
}

export default function PersonnelFile() {
  return (
    <>
      <Reveal>
        <div className="grid gap-8 border border-line bg-panel p-5 sm:p-6 lg:grid-cols-[15rem_1fr] lg:gap-10">
          <Badge />
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              file: <span className="text-accent">about.txt</span> · status: active
            </p>
            <Stagger className="space-y-4 text-lg leading-relaxed text-fg/90">
              {about.map((p) => (
                <StaggerItem key={p}>
                  <p>{p}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-8">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">Off the keyboard</p>
        <ul className="flex flex-wrap gap-3 sm:gap-4">
          {icons.map((ic) => (
            <li key={ic.label} className="group relative">
              <m.button
                type="button"
                aria-label={ic.label}
                whileHover={{ y: [0, -9, 0], transition: { duration: 0.4 } }}
                className="block border border-line bg-panel p-2.5 transition-colors sm:p-3 hover:border-accent focus-visible:border-accent"
              >
                <Pixel rows={ic.rows} pal={IPAL} cols={ic.cols} className="h-10 w-10 sm:h-14 sm:w-14" />
              </m.button>
              <span
                role="tooltip"
                className="pointer-events-none absolute top-full mt-1.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap border border-accent/60 bg-[#05070a] px-2 py-1 font-mono text-[11px] text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
              >
                {ic.label}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
