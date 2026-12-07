"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

const C = {
  bg: "#04070b",
  panel: "#0b0f16",
  line: "#18202c",
  fg: "#d9dfea",
  mut: "#8592a6",
  acc: "#3b82ff",
  accDim: "#1a3d7a",
};

const VW = 580;
const VH = 252;

/** Quiet pixel board + agent for Íris. Original geometric marks, no logos. */
export function IrisVisual() {
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const iv = window.setInterval(() => setTick((t) => t + 1), 400);
    return () => clearInterval(iv);
  }, [reduced]);
  const pulse = reduced || tick % 4 < 2;
  const cardY = reduced ? 86 : 86 + (tick % 6 < 3 ? 0 : 2);

  return (
    <svg
      viewBox={`0 0 ${VW} ${VH}`}
      className="h-auto w-full"
      style={{ imageRendering: "pixelated" }}
      role="img"
      aria-label="A pixel board of work items and a small agent that notifies a chat."
    >
      <rect width={VW} height={VH} fill={C.bg} />
      <rect x={0} y={236} width={VW} height={16} fill="#05070a" />
      <rect x={0} y={236} width={VW} height={2} fill={C.line} />

      {/* board */}
      <rect x={48} y={40} width={200} height={160} fill={C.panel} stroke={C.line} />
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <rect x={60 + c * 60} y={52} width={48} height={6} fill={c === 1 ? C.acc : C.line} />
          <rect x={60 + c * 60} y={66} width={48} height={28} fill="#080c12" stroke={C.line} />
          {c === 1 && <rect x={60 + c * 60} y={cardY} width={48} height={28} fill="#0d1524" stroke={C.acc} />}
          <rect x={60 + c * 60} y={102} width={48} height={28} fill="#080c12" stroke={C.line} />
        </g>
      ))}

      {/* agent: original rounded square with a soft pulse */}
      <g transform="translate(310,78)">
        <rect x={-6} y={-6} width={92} height={92} fill="#071018" stroke={C.line} />
        <rect x={20} y={14} width={40} height={40} fill="#0a1630" stroke={pulse ? C.acc : C.accDim} />
        <rect x={28} y={26} width={8} height={8} fill={C.acc} />
        <rect x={44} y={26} width={8} height={8} fill={C.acc} />
        <rect x={32} y={42} width={16} height={4} fill={C.mut} />
        <rect x={36} y={4} width={8} height={10} fill={C.accDim} />
        <rect x={38} y={0} width={4} height={4} fill={pulse ? C.acc : C.accDim} />
      </g>

      {/* notice stack */}
      <g transform="translate(430,70)">
        <rect x={0} y={0} width={100} height={22} fill={C.panel} stroke={C.line} />
        <rect x={8} y={8} width={50} height={6} fill={C.mut} />
        <rect x={0} y={32} width={100} height={22} fill="#0d1524" stroke={pulse ? C.acc : C.line} />
        <rect x={8} y={40} width={62} height={6} fill={C.acc} />
        <rect x={0} y={64} width={100} height={22} fill={C.panel} stroke={C.line} />
        <rect x={8} y={72} width={40} height={6} fill={C.mut} />
      </g>
    </svg>
  );
}

/** Quiet pixel monitor + chat dashes for the live-stream plan. */
export function LiveVisual() {
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const iv = window.setInterval(() => setTick((t) => t + 1), 350);
    return () => clearInterval(iv);
  }, [reduced]);
  const liveOn = reduced || tick % 4 !== 3;
  const bars = [18, 28, 22, 36, 16, 30];

  return (
    <svg
      viewBox={`0 0 ${VW} ${VH}`}
      className="h-auto w-full"
      style={{ imageRendering: "pixelated" }}
      role="img"
      aria-label="A pixel monitor showing a live stream, chat lines and a small chart."
    >
      <rect width={VW} height={VH} fill={C.bg} />
      <rect x={0} y={236} width={VW} height={16} fill="#05070a" />
      <rect x={0} y={236} width={VW} height={2} fill={C.line} />

      {/* monitor */}
      <rect x={48} y={28} width={320} height={190} fill={C.panel} stroke={C.line} />
      <rect x={60} y={40} width={296} height={150} fill="#070b11" />
      <rect x={72} y={52} width={8} height={8} fill={liveOn ? C.acc : C.accDim} />
      <rect x={86} y={54} width={28} height={4} fill={C.mut} />
      {/* play mark */}
      <rect x={188} y={96} width={8} height={28} fill={C.accDim} />
      <rect x={196} y={100} width={8} height={20} fill={C.accDim} />
      <rect x={204} y={104} width={8} height={12} fill={C.acc} />
      <rect x={212} y={108} width={6} height={4} fill={C.acc} />

      {/* chat dashes */}
      <g transform="translate(390,40)">
        {[0, 1, 2, 3, 4].map((i) => {
          const on = reduced || (tick + i) % 5 !== 0;
          const w = [72, 54, 66, 40, 60][i];
          return (
            <g key={i}>
              <rect x={0} y={i * 26} width={140} height={20} fill={C.panel} stroke={C.line} />
              <rect x={10} y={i * 26 + 7} width={on ? w : w - 12} height={6} fill={i === tick % 5 ? C.acc : C.mut} />
            </g>
          );
        })}
      </g>

      {/* spark bars under the screen */}
      <g transform="translate(70,196)">
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 16}
            y={-((reduced ? h : h - ((tick + i) % 3) * 4) / 2)}
            width={10}
            height={(reduced ? h : h - ((tick + i) % 3) * 4) / 2}
            fill={i === 3 ? C.acc : C.accDim}
          />
        ))}
      </g>
    </svg>
  );
}
