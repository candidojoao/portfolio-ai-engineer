"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

const C = {
  bg: "#04070b",
  ink: "#0b1018",
  line: "#18202c",
  fg: "#d9dfea",
  mut: "#8592a6",
  acc: "#3b82ff",
  dk: "#05070a",
  yel: "#f5d04a",
  yeld: "#c9a51e",
  mug: "#f2f5fa",
  coffee: "#6b5344",
  beige: "#c4b8a0",
  beiged: "#8e8370",
  screen: "#0c1220",
  led: "#3ddc84",
};

const EXCHANGES = [
  {
    q: "Claude, quando é a entrega da atividade de Engenharia de Requisitos?",
    a: "Entrega: sexta, 23:59. Só consultei o prazo — não faço a atividade.",
  },
  {
    q: "baixa o material da semana 3 pra mim",
    a: "Baixei o PDF da semana 3. Leitura só — o exercício é com você.",
  },
  {
    q: "quais prazos tenho essa semana?",
    a: "2 entregas listadas no Studeo. Posso baixar o material; não resolvo as questões.",
  },
];

function Sprite({
  rows,
  pal,
  x,
  y,
  scale = 3,
}: {
  rows: string[];
  pal: Record<string, string>;
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      {rows.map((row, iy) =>
        [...row].map((ch, ix) =>
          pal[ch] ? (
            <rect
              key={`${ix}-${iy}`}
              x={ix * scale}
              y={iy * scale}
              width={scale}
              height={scale}
              fill={pal[ch]}
              shapeRendering="crispEdges"
            />
          ) : null,
        ),
      )}
    </g>
  );
}

// Chunky yellow smiley, original, heavy-lidded eyes. 16×16
const FACE = [
  "..kkkkkkkkkkkk..",
  ".kkyyyyyyyyyykk.",
  "kkyyyyyyyyyyyykk",
  "kyyyyyyyyyyyyyyk",
  "kyyyyyyyyyyyyyyk",
  "kyykkkkyyykkkkyk",
  "kyykkkkyyykkkkyk",
  "kyykwkkyyykwkkyk",
  "kyyyyyyyyyyyyyyk",
  "kyyyyyyyyyyyyyyk",
  "kyyyyyyyyyyyyyyk",
  "kyyykkyyyyykkyyk",
  "kyyyykkkkkkyyyyk",
  "kkyyyyyyyyyyyykk",
  ".kkyyyyyyyyyykk.",
  "..kkkkkkkkkkkk..",
];
const FACE_BLINK = [
  "..kkkkkkkkkkkk..",
  ".kkyyyyyyyyyykk.",
  "kkyyyyyyyyyyyykk",
  "kyyyyyyyyyyyyyyk",
  "kyyyyyyyyyyyyyyk",
  "kyykkkkyyykkkkyk",
  "kyykkkkyyykkkkyk",
  "kyyyyyyyyyyyyyyk",
  "kyyyyyyyyyyyyyyk",
  "kyyyyyyyyyyyyyyk",
  "kyyyyyyyyyyyyyyk",
  "kyyykkyyyyykkyyk",
  "kyyyykkkkkkyyyyk",
  "kkyyyyyyyyyyyykk",
  ".kkyyyyyyyyyykk.",
  "..kkkkkkkkkkkk..",
];
const FACE_PAL: Record<string, string> = { k: C.dk, y: C.yel, w: C.mug };

const CRT_PAL: Record<string, string> = {
  k: C.dk,
  b: C.beige,
  d: C.beiged,
  s: C.screen,
  g: C.led,
  a: C.acc,
};

const TOWER = [
  "kkkkkkkkkk",
  "kbbbbbbbbk",
  "kbbbbbbbbk",
  "kbkkkkkkbk",
  "kbbbbbbbbk",
  "kbbbbgbbbk",
  "kbbbbbbbbk",
  "kbkkkkkkbk",
  "kbbbbbbbbk",
  "kkkkkkkkkk",
];
const HAND = [
  "........",
  "....kkk.",
  "...kyykk",
  "..kyyyyk",
  ".kkyyyk.",
  "kkkkkk..",
];
const HAND_PAL: Record<string, string> = { k: C.dk, y: C.yel };

const TOWER_PAL: Record<string, string> = { k: C.dk, b: C.beiged, g: C.led };

const VIEW_W = 420;
const VIEW_H = 200;

export default function StudeoDesk() {
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"q" | "a" | "hold">("q");
  const [typed, setTyped] = useState(reduced ? EXCHANGES[0].q.length : 0);
  const [blink, setBlink] = useState(false);
  const [steam, setSteam] = useState(0);

  useEffect(() => {
    if (reduced) {
      setI(0);
      setPhase("a");
      setTyped(EXCHANGES[0].a.length);
      return;
    }
    const ex = EXCHANGES[i];
    const text = phase === "q" ? ex.q : phase === "a" ? ex.a : "";
    if (phase === "hold") {
      const t = window.setTimeout(() => {
        setI((n) => (n + 1) % EXCHANGES.length);
        setPhase("q");
        setTyped(0);
      }, 1600);
      return () => clearTimeout(t);
    }
    setTyped(0);
    let n = 0;
    const iv = window.setInterval(() => {
      n++;
      setTyped(n);
      if (n >= text.length) {
        clearInterval(iv);
      }
    }, 28);
    const t = window.setTimeout(
      () => {
        if (phase === "q") {
          setPhase("a");
          setTyped(0);
        } else setPhase("hold");
      },
      text.length * 28 + 700,
    );
    return () => {
      clearInterval(iv);
      clearTimeout(t);
    };
  }, [i, phase, reduced]);

  useEffect(() => {
    if (reduced) return;
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        loop();
      }, 2800 + Math.random() * 2200);
    };
    loop();
    return () => clearTimeout(t);
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const iv = window.setInterval(() => setSteam((s) => (s + 1) % 3), 280);
    return () => clearInterval(iv);
  }, [reduced]);

  const ex = EXCHANGES[reduced ? 0 : i];
  const qText = phase === "q" ? ex.q.slice(0, typed) : ex.q;
  const aText = phase === "a" ? ex.a.slice(0, typed) : phase === "hold" || reduced ? ex.a : "";

  return (
    <div id="studeo-desk" className="border border-line bg-[#04070b]">
      <p className="border-b border-line px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted sm:text-xs">
        studeo-mcp <span className="text-accent">▸</span> read-only session
      </p>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="h-auto w-full"
        role="img"
        aria-label="A pixel character studies at an old computer and asks Claude about deadlines and materials. Claude only reads and downloads — it never does the coursework."
      >
        <rect width={VIEW_W} height={VIEW_H} fill={C.bg} />
        <rect x={0} y={168} width={VIEW_W} height={32} fill={C.ink} />
        <rect x={0} y={168} width={VIEW_W} height={2} fill={C.line} />

        {/* desk surface */}
        <rect x={24} y={148} width={372} height={10} fill={C.beiged} />
        <rect x={24} y={148} width={372} height={2} fill={C.dk} />

        {/* CRT */}
        <Crt x={200} y={94} />
        <Sprite rows={TOWER} pal={TOWER_PAL} x={338} y={116} scale={3} />

        {/* character + mug */}
        <Sprite rows={blink ? FACE_BLINK : FACE} pal={FACE_PAL} x={72} y={78} scale={4} />
        <Sprite rows={HAND} pal={HAND_PAL} x={50} y={124} scale={3} />
        <Sprite rows={MUG_FIXED} pal={MUG_PAL} x={16} y={118} scale={4} />
        <Steam x={28} y={106} frame={reduced ? 1 : steam} />

        <Bubble x={200} y={6} text={qText} label="you" w={260} />
        {aText && <Bubble x={310} y={58} text={aText} label="claude" accent w={210} />}
      </svg>
    </div>
  );
}

const MUG_PAL: Record<string, string> = { k: C.dk, w: C.mug, m: "#d4d8e0", c: C.coffee };

const MUG_FIXED = [
  "..kkkkkk..",
  ".kwwwwwwk.",
  "kwwccccwkk",
  "kwwccccwk.",
  "kwwwwwwwkk",
  "kwwwwwwwk.",
  ".kmmmmmmkk",
  "..kkkkkk..",
];

function Crt({ x, y }: { x: number; y: number }) {
  const s = 3;
  const rows = [
    "kkkkkkkkkkkkkkkkkkkkkkkk",
    "kbbbbbbbbbbbbbbbbbbbbbbk",
    "kbbbbbbbbbbbbbbbbbbbbbbk",
    "kbkkkkkkkkkkkkkkkkkkkkbk",
    "kbksssssssssssssssssskbk",
    "kbksssssssssssssssssskbk",
    "kbkssaaassssssssssssskbk",
    "kbksssssssssssssssssskbk",
    "kbksssssssssssssssssskbk",
    "kbksssssssssssssssssskbk",
    "kbksssssssssssssssssskbk",
    "kbkkkkkkkkkkkkkkkkkkkkbk",
    "kbbbbbbbbbbbbbbbbbbbbbbk",
    "kbbbbdddddddddddddbbbbbk",
    "kkkkkkkkkkkkkkkkkkkkkkkk",
    "...kkkkkkkkkkkkkkkkkk...",
    "..kbbbbbbbbbbbbbbbbbbk..",
    ".kkkkkkkkkkkkkkkkkkkkkk.",
  ];
  return <Sprite rows={rows} pal={CRT_PAL} x={x} y={y} scale={s} />;
}

function Steam({ x, y, frame }: { x: number; y: number; frame: number }) {
  const bits = [
    [[2, 6], [3, 3], [1, 0]],
    [[3, 5], [1, 2], [2, -1]],
    [[1, 6], [3, 2], [2, 0]],
  ][frame];
  return (
    <g>
      {bits.map(([dx, dy], i) => (
        <rect
          key={i}
          x={x + dx * 2}
          y={y - dy * 3}
          width={2}
          height={3}
          fill={C.mug}
          opacity={0.7 - i * 0.2}
          shapeRendering="crispEdges"
        />
      ))}
    </g>
  );
}

function Bubble({
  x,
  y,
  text,
  label,
  accent,
  w,
}: {
  x: number;
  y: number;
  text: string;
  label: string;
  accent?: boolean;
  w: number;
}) {
  const pad = 8;
  const maxW = w;
  // wrap text roughly 28 chars
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const word of words) {
    const next = cur ? `${cur} ${word}` : word;
    if (next.length > 32) {
      if (cur) lines.push(cur);
      cur = word;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  if (lines.length === 0) lines.push("");
  const bw = Math.min(maxW, Math.max(80, Math.max(...lines.map((l) => l.length)) * 5.1 + pad * 2));
  const bh = 12 + lines.length * 10;
  const bx = Math.max(4, Math.min(VIEW_W - bw - 4, x - bw / 2));
  return (
    <g>
      <rect x={bx} y={y} width={bw} height={bh} fill={C.dk} stroke={accent ? C.acc : C.line} strokeWidth={1} />
      <text x={bx + pad} y={y + 10} fill={accent ? C.acc : C.mut} style={{ fontFamily: "ui-monospace, monospace", fontSize: 7 }}>
        {label}
      </text>
      {lines.map((ln, i) => (
        <text
          key={i}
          x={bx + pad}
          y={y + 20 + i * 10}
          fill={accent ? C.fg : C.fg}
          style={{ fontFamily: "ui-monospace, monospace", fontSize: 8 }}
        >
          {ln}
        </text>
      ))}
    </g>
  );
}
