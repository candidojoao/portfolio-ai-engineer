"use client";

/** Original pixel art for the hub office scene. No third-party sprites. */

import { useEffect, useState } from "react";

const C = {
  bg: "#04070b",
  ink: "#0b1018",
  line: "#18202c",
  fg: "#d9dfea",
  mut: "#8592a6",
  acc: "#3b82ff",
  accd: "#163ea8",
  wh: "#f2f5fa",
  dk: "#05070a",
  gy: "#3a4456",
};

export const AGENTS = [
  { id: "claude", name: "Claude Code", role: "orchestrator", cmd: "@claude faz o plano", reply: "plano pronto. distribuindo." },
  { id: "codex", name: "Codex", role: "agent", cmd: "@codex, sua vez", reply: "na área. peguei a tarefa." },
  { id: "grok", name: "Grok", role: "code review", cmd: "@grok revisa o diff", reply: "diff lido. notas no hub." },
] as const;

export type AgentId = (typeof AGENTS)[number]["id"];

const PEN_IDLE = [
  "...............KK...............",
  "..............KNNK..............",
  ".............KNNNNK.............",
  "............KBBBBBBK............",
  "...........KBBBBBBBBK...........",
  "...........KWWWWWWWWK...........",
  "...........KNNNNNNNNK...........",
  "..........KKNNNNNNNNKK..........",
  "..........KGWWWWWWWWGK..........",
  ".........KGWWWWWWWWWWGK.........",
  "........KGGWWWWWWWWWWGGK........",
  "........KGGWWKKWWKKWWGGK........",
  "........KGGWWKKWWKKWWGGK........",
  ".........KGGWWWOOOWWWGGK........",
  ".........KGGGWWOoOoWWGGK........",
  ".........KGGGGGGoGGGGGK.........",
  "........KGGGGGGGGGGGGGGK........",
  ".......KGGGGGWWWWWWGGGGGK.......",
  ".......KGGGGWWWWWWWWGGGGK.......",
  ".......KGGGWWWWWWWWWWGGGK.......",
  ".......KGGGWWWWHHHHWWWGGGK......",
  "......KGGGWWWHHHHHHWWWGGGK......",
  "......KGGGWWWHHHHHHWWWGGGK......",
  ".......KGGGWWWWHHHHWWWGGGK......",
  ".....KYKKGGGWWWWWWWWGGGKKYK.....",
  ".....KoOKKGGGWWWWWWGGGKKOoK.....",
  "........KKKGGGGGGGGGGKKK........",
  "..........KKKKKKKKKKKK..........",
  "........KOOOOOK..KOOOOOK........",
  "........KOOOOOK..KOOOOOK........",
  "........KooooK....KooooK........",
  "........KKKKKK....KKKKKK........",
];

const PEN_BLINK = [
  "...............KK...............",
  "..............KNNK..............",
  ".............KNNNNK.............",
  "............KBBBBBBK............",
  "...........KBBBBBBBBK...........",
  "...........KWWWWWWWWK...........",
  "...........KNNNNNNNNK...........",
  "..........KKNNNNNNNNKK..........",
  "..........KGWWWWWWWWGK..........",
  ".........KGWWWWWWWWWWGK.........",
  "........KGGWWWWWWWWWWGGK........",
  "........KGGWWWWWWWWWWGGK........",
  "........KGGWWKKWWKKWWGGK........",
  ".........KGGWWWOOOWWWGGK........",
  ".........KGGGWWOoOoWWGGK........",
  ".........KGGGGGGoGGGGGK.........",
  "........KGGGGGGGGGGGGGGK........",
  ".......KGGGGGWWWWWWGGGGGK.......",
  ".......KGGGGWWWWWWWWGGGGK.......",
  ".......KGGGWWWWWWWWWWGGGK.......",
  ".......KGGGWWWWHHHHWWWGGGK......",
  "......KGGGWWWHHHHHHWWWGGGK......",
  "......KGGGWWWHHHHHHWWWGGGK......",
  ".......KGGGWWWWHHHHWWWGGGK......",
  ".....KYKKGGGWWWWWWWWGGGKKYK.....",
  ".....KoOKKGGGWWWWWWGGGKKOoK.....",
  "........KKKGGGGGGGGGGKKK........",
  "..........KKKKKKKKKKKK..........",
  "........KOOOOOK..KOOOOOK........",
  "........KOOOOOK..KOOOOOK........",
  "........KooooK....KooooK........",
  "........KKKKKK....KKKKKK........",
];

const PEN_WALK_A = [
  "..............KK................",
  ".............KNNK...............",
  "............KNNNNK..............",
  "...........KBBBBBBK.............",
  "..........KBBBBBBBBK............",
  "..........KWWWWWWWWK............",
  "..........KNNNNNNNNK............",
  ".........KKNNNNNNNNKK...........",
  ".........KGWWWWWWWWGK...........",
  "........KGWWWWWWWWWWGK..........",
  ".......KGGWWWWWWWWWWGGK.........",
  ".......KGGWWKKWWKKWWGGK.........",
  ".......KGGWWKKWWKKWWGGK.........",
  "........KGGWWWOOOWWWGGK.........",
  "........KGGGWWOoOoWWGGK.........",
  "........KGGGGGGoGGGGGK..........",
  ".......KGGGGGGGGGGGGGGK.........",
  "......KGGGGGWWWWWWGGGGGK........",
  "......KGGGGWWWWWWWWGGGGK........",
  "......KGGGWWWWWWWWWWGGGK........",
  "......KGGGWWWWHHHHWWWGGGK.......",
  ".....KGGGWWWHHHHHHWWWGGGK.......",
  ".....KGGGWWWHHHHHHWWWGGGK.......",
  "......KGGGWWWWHHHHWWWGGGK.......",
  "....KYKKGGGWWWWWWWWGGGKKYK......",
  "....KoOKKGGGWWWWWWGGGKKOoK......",
  ".......KKKGGGGGGGGGGKKK.........",
  ".........KKKKKKKKKKKK...........",
  "......KOOOOOK.....KOOOOOK.......",
  "......KOOOOOK.....KOOOOOK.......",
  "......KooooK......KooooK........",
  "......KKKKKK......KKKKKK........",
];

const PEN_WALK_B = [
  "................KK..............",
  "...............KNNK.............",
  "..............KNNNNK............",
  ".............KBBBBBBK...........",
  "............KBBBBBBBBK..........",
  "............KWWWWWWWWK..........",
  "............KNNNNNNNNK..........",
  "...........KKNNNNNNNNKK.........",
  "...........KGWWWWWWWWGK.........",
  "..........KGWWWWWWWWWWGK........",
  ".........KGGWWWWWWWWWWGGK.......",
  ".........KGGWWKKWWKKWWGGK.......",
  ".........KGGWWKKWWKKWWGGK.......",
  "..........KGGWWWOOOWWWGGK.......",
  "..........KGGGWWOoOoWWGGK.......",
  "..........KGGGGGGoGGGGGK........",
  ".........KGGGGGGGGGGGGGGK.......",
  "........KGGGGGWWWWWWGGGGGK......",
  "........KGGGGWWWWWWWWGGGGK......",
  "........KGGGWWWWWWWWWWGGGK......",
  "........KGGGWWWWHHHHWWWGGGK.....",
  ".......KGGGWWWHHHHHHWWWGGGK.....",
  ".......KGGGWWWHHHHHHWWWGGGK.....",
  "........KGGGWWWWHHHHWWWGGGK.....",
  "......KYKKGGGWWWWWWWWGGGKKYK....",
  "......KoOKKGGGWWWWWWGGGKKOoK....",
  ".........KKKGGGGGGGGGGKKK.......",
  "...........KKKKKKKKKKKK.........",
  "..........KOOOOOK..KOOOOOK......",
  "..........KOOOOOK..KOOOOOK......",
  "..........KooooK...KooooK.......",
  "..........KKKKKK...KKKKKK.......",
];

const CRE = [
  ".....DC..CD.....",
  "..DCCDCCCCDCCC..",
  "..DCCCCCCCCCCC..",
  ".CCCCCCCCCCCCCC.",
  "DDDCCDWWCWWCCCCD",
  ".CCCDWWWWWWWCCC.",
  ".CDCWWWKWKWWWCC.",
  "..CWWWWKWKWWWCD.",
  "..CDWWWKWKWWWCD.",
  "..CCWWWWCWWWCCD.",
  "..CCCCCCCCCCCC..",
  "..DCCCCKKCCCCC..",
  "...DCCCCCCCCD...",
  "......DDDD......",
];

const CRE_BLINK = [
  ".....DC..CD.....",
  "..DCCDCCCCDCCC..",
  "..DCCCCCCCCCCC..",
  ".CCCCCCCCCCCCCC.",
  "DDDCCDWWCWWCCCCD",
  ".CCCDWWWWWWWCCC.",
  ".CDCWWWWWWWWWCC.",
  "..CWWKKWWKKWWCD.",
  "..CDWWWWWWWWWCD.",
  "..CCWWWWCWWWCCD.",
  "..CCCCCCCCCCCC..",
  "..DCCCCKKCCCCC..",
  "...DCCCCCCCCD...",
  "......DDDD......",
];

const CRE_WIGGLE = [
  "....DC....CD....",
  "..DCCDCCCCDCCC..",
  "..DCCCCCCCCCCC..",
  ".CCCCCCCCCCCCCC.",
  "DDDCCDWWCWWCCCCD",
  ".CCCDWWWWWWWCCC.",
  ".CDCWWWKWKWWWCC.",
  "..CWWWWKWKWWWCD.",
  "..CDWWWKWKWWWCD.",
  "..CCWWWWCWWWCCD.",
  "..CCCCCCCCCCCC..",
  "..DCCCCKKCCCCC..",
  "...DCCCCCCCCD...",
  "......DDDD......",
];

const PEN_PAL: Record<string, string> = {
  K: "#08080a",
  G: "#383838",
  W: "#f2f1ee",
  H: "#c6c5c2",
  O: "#fdaf29",
  o: "#e88c14",
  Y: "#ffd246",
  B: "#3b82ff",
  N: "#142878",
};

const CRE_PAL: Record<AgentId, Record<string, string>> = {
  claude: { C: "#18c4f6", D: "#01799c", K: "#000000", W: "#ffffff" },
  grok: { C: "#3b82ff", D: "#163ea8", K: "#000000", W: "#ffffff" },
  codex: { C: "#20242c", D: "#3b82ff", K: "#000000", W: "#ffffff" },
};

function Sprite({
  rows,
  pal,
  x,
  y,
  scale,
}: {
  rows: string[];
  pal: Record<string, string>;
  x: number;
  y: number;
  scale: number;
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

export type HubScene = {
  penguinX: number;
  walkFrame: 0 | 1;
  walking?: boolean;
  hop: number | null;
  bubble: string;
  bubbleFrom?: number | "penguin";
  reply?: string;
  replyFrom?: number;
};

export const VIEW_W = 580;
export const VIEW_H = 252;
export const GROUND = 220;
export const PEN_SCALE = 3;
export const PET_SCALE = 4;
export const PEN_W = 32;
export const PEN_H = 32;
export const PET_W = 16;
export const PET_H = 14;
export const PET_X = [318, 410, 502];
export const PEN_START = 22;
export const PEN_END = PET_X[0] - PEN_W * PEN_SCALE - 8;

const PET_Y = GROUND - PET_H * PET_SCALE;

export function HubOfficeScene({
  scene,
  reduced,
  onSelect,
  hideBubbles,
}: {
  scene: HubScene;
  reduced: boolean;
  onSelect: (i: number) => void;
  hideBubbles?: boolean;
}) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const iv = window.setInterval(() => setTick((t) => t + 1), 180);
    return () => clearInterval(iv);
  }, [reduced]);

  const bob = reduced || scene.walking ? 0 : tick % 10 < 5 ? 0 : 2;
  const tuft = !reduced && Math.floor(tick / 3) % 2 === 1;
  const blinkPen = !reduced && tick % 28 >= 26;
  const blinkPet = (i: number) => !reduced && (tick + i * 7) % 26 >= 24;

  let penRows = PEN_IDLE;
  if (scene.walking && !reduced) penRows = scene.walkFrame === 1 ? PEN_WALK_B : PEN_WALK_A;
  else if (blinkPen) penRows = PEN_BLINK;

  const penY = GROUND - PEN_H * PEN_SCALE - bob;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="h-auto w-full"
      style={{ imageRendering: "pixelated" }}
      role="img"
      aria-label="A pixel penguin in a knit beanie walks up to three round agent creatures in a small office: Claude Code, Codex and Grok."
    >
      <rect width={VIEW_W} height={VIEW_H} fill={C.bg} />
      <rect x={0} y={GROUND} width={VIEW_W} height={VIEW_H - GROUND} fill={C.ink} />
      <rect x={0} y={GROUND} width={VIEW_W} height={2} fill={C.line} />
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} x={i * 30} y={GROUND + 10} width={22} height={2} fill={C.line} opacity={0.5} />
      ))}

      <rect x={16} y={22} width={72} height={48} fill={C.ink} stroke={C.line} strokeWidth={2} />
      <rect x={18} y={24} width={32} height={20} fill="#12203a" />
      <rect x={52} y={24} width={32} height={20} fill="#12203a" />
      <rect x={18} y={46} width={32} height={20} fill="#0e1a2e" />
      <rect x={52} y={46} width={32} height={20} fill="#0e1a2e" />
      <rect x={22} y={28} width={10} height={6} fill={C.acc} opacity={0.35} />

      <rect x={14} y={GROUND - 44} width={56} height={44} fill={C.ink} stroke={C.line} strokeWidth={2} />
      <rect x={18} y={GROUND - 38} width={48} height={22} fill={C.dk} />
      <rect x={20} y={GROUND - 34} width={18} height={3} fill={C.acc} />
      <rect x={20} y={GROUND - 28} width={30} height={2} fill={C.gy} />
      <rect x={20} y={GROUND - 24} width={14} height={2} fill={C.gy} />

      <Sprite rows={penRows} pal={PEN_PAL} x={scene.penguinX} y={penY} scale={PEN_SCALE} />

      {AGENTS.map((a, i) => {
        const hop = scene.hop === i && !reduced ? 12 : 0;
        const rows = blinkPet(i) ? CRE_BLINK : tuft ? CRE_WIGGLE : CRE;
        return (
          <g key={a.id}>
            <Sprite rows={rows} pal={CRE_PAL[a.id]} x={PET_X[i]} y={PET_Y - hop} scale={PET_SCALE} />
            <text
              x={PET_X[i] + (PET_W * PET_SCALE) / 2}
              y={GROUND + 16}
              textAnchor="middle"
              fill={scene.hop === i ? C.acc : C.mut}
              style={{ fontFamily: "ui-monospace, monospace", fontSize: 8, letterSpacing: 0.5 }}
            >
              {a.name === "Claude Code" ? "CLAUDE" : a.name.toUpperCase()}
            </text>
          </g>
        );
      })}

      {AGENTS.map((a, i) => (
        <rect
          key={`hit-${a.id}`}
          x={PET_X[i] - 6}
          y={PET_Y - 10}
          width={PET_W * PET_SCALE + 12}
          height={PET_H * PET_SCALE + 28}
          fill="transparent"
          className="cursor-pointer"
          role="button"
          aria-label={`${a.name}, ${a.role}. Click to run: ${a.cmd}`}
          onClick={() => onSelect(i)}
        />
      ))}

      {!hideBubbles && scene.bubble && (
        <Bubble
          x={scene.bubbleFrom === "penguin" ? scene.penguinX + (PEN_W * PEN_SCALE) / 2 : PET_X[scene.bubbleFrom ?? 0] + (PET_W * PET_SCALE) / 2}
          y={scene.bubbleFrom === "penguin" ? penY + 8 : PET_Y - 4}
          text={scene.bubble}
          accent
        />
      )}
      {!hideBubbles && scene.reply && scene.replyFrom != null && (
        <Bubble x={PET_X[scene.replyFrom] + (PET_W * PET_SCALE) / 2} y={PET_Y - 4} text={scene.reply} />
      )}
    </svg>
  );
}

function Bubble({ x, y, text, accent }: { x: number; y: number; text: string; accent?: boolean }) {
  const w = Math.min(200, Math.max(72, text.length * 6 + 18));
  const h = 22;
  const bx = Math.max(4, Math.min(VIEW_W - w - 4, x - w / 2));
  const by = Math.max(4, y - h - 6);
  return (
    <g>
      <rect x={bx} y={by} width={w} height={h} fill={C.dk} stroke={accent ? C.acc : C.line} strokeWidth={1} />
      <polygon
        points={`${Math.min(Math.max(x, bx + 6), bx + w - 6)},${by + h} ${x - 3},${by + h + 5} ${x + 3},${by + h}`}
        fill={C.dk}
        stroke={accent ? C.acc : C.line}
        strokeWidth={1}
      />
      <rect x={x - 3} y={by + h - 1} width={6} height={2} fill={C.dk} />
      <text
        x={bx + 9}
        y={by + 15}
        fill={accent ? C.acc : C.fg}
        style={{ fontFamily: "ui-monospace, monospace", fontSize: 9 }}
      >
        {text}
      </text>
    </g>
  );
}
