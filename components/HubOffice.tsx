"use client";

/** Original pixel art for the Puffle Hub office. Blue/black palette only. No third-party sprites. */

const C = {
  bg: "#04070b",
  ink: "#0b1018",
  line: "#18202c",
  fg: "#d9dfea",
  mut: "#8592a6",
  acc: "#3b82ff",
  accd: "#1f4fd8",
  accs: "#7aa7ff",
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

/** 16×18 penguin, two walk frames. Original, site palette. */
const PEN_IDLE = [
  "......aaaa......",
  ".....aaaaaa.....",
  "....aawwwwaa....",
  "....awwwwwwa....",
  "....awbwwbwa....",
  "....awwwwwwa....",
  "...ccawwwwwacc..",
  "....aaaaaaaa....",
  "...aaaaaaaaaa...",
  "..aawwwwwwwwaa..",
  "..awwwwwwwwwwa..",
  "..awwwwwwwwwwa..",
  "..aawwwwwwwwaa..",
  "...aaaaaaaaaa...",
  "....aaa..aaa....",
  "....cc....cc....",
];
const PEN_WALK = [
  "......aaaa......",
  ".....aaaaaa.....",
  "....aawwwwaa....",
  "....awwwwwwa....",
  "....awbwwbwa....",
  "....awwwwwwa....",
  "...ccawwwwwacc..",
  "....aaaaaaaa....",
  "...aaaaaaaaaa...",
  "..aawwwwwwwwaa..",
  "..awwwwwwwwwwa..",
  "..awwwwwwwwwwa..",
  "..aawwwwwwwwaa..",
  "...aaaaaaaaaa...",
  "...aaa....aaa...",
  "...cc......cc...",
];

const PEN_PAL: Record<string, string> = { a: C.ink, w: C.wh, b: C.dk, c: C.acc };

/** Round pet-like agents, 14×14. Unique accent per agent. */
const PET: Record<AgentId, string[]> = {
  claude: [
    "...hhhhhh...",
    "..hHHHHHHh..",
    ".hHHHWWHHHh.",
    ".hHBWWBWHHh.",
    ".hHHWWWWHHh.",
    ".hHHHHHHHHh.",
    "hhHHHHHHHHhh",
    "hHHHHHHHHHHh",
    "hHHHHHHHHHHh",
    ".hHHHHHHHHh.",
    ".hHHHHHHHHh.",
    "..hHHHHHHh..",
    "...hhhhhh...",
    "....h..h....",
  ],
  codex: [
    "...mmmmmm...",
    "..mMMMMMMm..",
    ".mMMMWWMMMm.",
    ".mMBWWBWMMm.",
    ".mMMWWWWMmm.",
    ".mMMMMMMMMm.",
    "mmMMMMMMMMmm",
    "mMMMMMMMMMMm",
    "mMMMMMMMMMMm",
    ".mMMMMMMMMm.",
    ".mMMMMMMMMm.",
    "..mMMMMMMm..",
    "...mmmmmm...",
    "....m..m....",
  ],
  grok: [
    "...oooooo...",
    "..oOOOOOOo..",
    ".oOOOWWOOOo.",
    ".oOOBWWBOOo.",
    ".oOOWWWWOOo.",
    ".oOOOOOOOOo.",
    "ooOOOOOOOOoo",
    "oOOOOOOOOOOo",
    "oOOOOOOOOOOo",
    ".oOOOOOOOOo.",
    ".oOOOOOOOOo.",
    "..oOOOOOOo..",
    "...oooooo...",
    "....o..o....",
  ],
};

// fix grok first row if I typo'd - I'll define cleanly in a fix below if needed

const PET_PAL: Record<string, string> = {
  H: C.acc, h: C.accd, W: C.wh, B: C.dk,
  M: "#4c6288", m: "#2a3548",
  O: "#6b89c4", o: "#2c3d5c",
};

function Sprite({
  rows,
  pal,
  x,
  y,
  scale = 2,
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

export type HubScene = {
  /** Penguin x in SVG units (where the sprite's left edge sits). */
  penguinX: number;
  walkFrame: 0 | 1;
  hop: number | null;
  bubble: string;
  bubbleFrom?: number | "penguin";
  reply?: string;
  replyFrom?: number;
};

const VIEW_W = 360;
const VIEW_H = 168;
const GROUND = 148;
const PET_X = [214, 262, 310];
const PET_Y = 110;

export function HubOfficeScene({
  scene,
  reduced,
  onSelect,
}: {
  scene: HubScene;
  reduced: boolean;
  onSelect: (i: number) => void;
}) {
  const penY = GROUND - 18 * 2;
  const frame = scene.walkFrame === 1 ? PEN_WALK : PEN_IDLE;
  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="h-auto w-full"
      role="img"
      aria-label="A pixel penguin walks up to three round agent creatures in a small office: Claude Code, Codex and Grok."
    >
      <rect width={VIEW_W} height={VIEW_H} fill={C.bg} />
      {/* floor + wall line */}
      <rect x={0} y={GROUND} width={VIEW_W} height={VIEW_H - GROUND} fill={C.ink} />
      <rect x={0} y={GROUND} width={VIEW_W} height={2} fill={C.line} />
      {/* faint tiles */}
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x={i * 20} y={GROUND + 8} width={16} height={2} fill={C.line} opacity={0.5} />
      ))}
      {/* window */}
      <rect x={16} y={18} width={52} height={36} fill={C.ink} stroke={C.line} strokeWidth={2} />
      <rect x={18} y={20} width={22} height={14} fill="#12203a" />
      <rect x={42} y={20} width={22} height={14} fill="#12203a" />
      <rect x={18} y={36} width={22} height={14} fill="#0e1a2e" />
      <rect x={42} y={36} width={22} height={14} fill="#0e1a2e" />
      <rect x={20} y={22} width={8} height={4} fill={C.acc} opacity={0.35} />

      {/* desk / terminal on the left */}
      <rect x={14} y={118} width={44} height={30} fill={C.ink} stroke={C.line} strokeWidth={2} />
      <rect x={18} y={122} width={36} height={16} fill={C.dk} />
      <rect x={20} y={124} width={14} height={2} fill={C.acc} />
      <rect x={20} y={128} width={22} height={2} fill={C.gy} />
      <rect x={20} y={132} width={10} height={2} fill={C.gy} />

      <Sprite rows={frame} pal={PEN_PAL} x={scene.penguinX} y={penY} scale={2} />

      {AGENTS.map((a, i) => {
        const y = PET_Y - (scene.hop === i && !reduced ? 8 : 0);
        return (
          <g key={a.id}>
            <Sprite rows={PET[a.id]} pal={PET_PAL} x={PET_X[i]} y={y} scale={2} />
            <text
              x={PET_X[i] + 14}
              y={GROUND + 14}
              textAnchor="middle"
              fill={scene.hop === i ? C.acc : C.mut}
              style={{ fontFamily: "ui-monospace, monospace", fontSize: 7, letterSpacing: 0.4 }}
            >
              {a.name === "Claude Code" ? "CLAUDE" : a.name.toUpperCase()}
            </text>
          </g>
        );
      })}

      {/* invisible larger hit targets */}
      {AGENTS.map((a, i) => (
        <rect
          key={`hit-${a.id}`}
          x={PET_X[i] - 4}
          y={PET_Y - 6}
          width={36}
          height={44}
          fill="transparent"
          className="cursor-pointer"
          role="button"
          aria-label={`${a.name}, ${a.role}. Click to run: ${a.cmd}`}
          onClick={() => onSelect(i)}
        />
      ))}

      {scene.bubble && (
        <Bubble
          x={scene.bubbleFrom === "penguin" ? scene.penguinX + 16 : PET_X[scene.bubbleFrom ?? 0] + 14}
          y={scene.bubbleFrom === "penguin" ? penY - 6 : PET_Y - 10}
          text={scene.bubble}
          accent
        />
      )}
      {scene.reply && scene.replyFrom != null && (
        <Bubble x={PET_X[scene.replyFrom] + 14} y={PET_Y - 10} text={scene.reply} />
      )}
    </svg>
  );
}

function Bubble({ x, y, text, accent }: { x: number; y: number; text: string; accent?: boolean }) {
  const w = Math.min(150, Math.max(64, text.length * 5 + 16));
  const h = 20;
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
        x={bx + 8}
        y={by + 13}
        fill={accent ? C.acc : C.fg}
        style={{ fontFamily: "ui-monospace, monospace", fontSize: 8 }}
      >
        {text}
      </text>
    </g>
  );
}
