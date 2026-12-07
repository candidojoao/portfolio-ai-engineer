"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { statusFeed } from "@/lib/data";
import { useCompact, usePrefersReducedMotion } from "@/lib/hooks";
import { Pixel } from "./pixel";
import JMascot from "./JMascot";

const MON = [
  "gggggggggggggg",
  ...Array(9).fill("gKKKKKKKKKKKKg"),
  "gggggggggggggg",
  "......gg......",
  "....gggggg....",
];
// code lines that appear on the little monitor: [row, width in px]
const MON_LINES: [number, number][] = [[2, 5], [4, 8], [6, 6], [8, 3]];
const MON_PAL = { g: "#3a4456", K: "#05070a", b: "#3b82ff" };

/** The monitor: little code lines "type" themselves in, then the screen clears and starts over. */
function Monitor() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [n, setN] = useState(MON_LINES.length);
  useEffect(() => {
    if (reduced || !inView) return setN(MON_LINES.length);
    let k = 0;
    setN(0);
    const iv = window.setInterval(() => {
      k = (k + 1) % (MON_LINES.length + 3);
      setN(Math.min(k, MON_LINES.length));
    }, 650);
    return () => clearInterval(iv);
  }, [reduced, inView]);
  return (
    <div ref={ref} className="relative">
      <Pixel
        rows={MON}
        pal={MON_PAL}
        cols={14}
        className="h-[62px] w-[67px] sm:h-[78px] sm:w-[84px] lg:h-[120px] lg:w-[130px]"
        extra={
          <>
            {MON_LINES.slice(0, n).map(([y, w], i) => (
              <rect key={i} x={2} y={y} width={w} height={1} fill="#3b82ff" />
            ))}
            {!reduced && n < MON_LINES.length && inView && <rect className="px-talk" x={2} y={MON_LINES[n][0]} width={1} height={1} fill="#f2f5fa" />}
          </>
        }
      />
    </div>
  );
}

function Line({ s }: { s: string }) {
  const m = s.match(/^(> \w+:)(.*)$/);
  if (!m) return <>{s}</>;
  return (
    <>
      <span className="text-accent">&gt;</span>
      <span className="text-muted">{m[1].slice(1)}</span>
      <span className="text-fg">{m[2]}</span>
    </>
  );
}

function Feed() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const L = statusFeed;
  const compact = useCompact();
  const [st, setSt] = useState({ i: L.length, c: 0 });

  useEffect(() => {
    if (reduced) return setSt({ i: L.length, c: 0 });
    if (!inView) return;
    let i = 0, c = 0, t: number;
    const step = () => {
      if (i >= L.length) {
        t = window.setTimeout(() => {
          i = 0;
          c = 0;
          setSt({ i, c });
          t = window.setTimeout(step, 400);
        }, 4200);
        return;
      }
      c++;
      if (c > L[i].length) {
        i++;
        c = 0;
        setSt({ i, c });
        t = window.setTimeout(step, 650);
        return;
      }
      setSt({ i, c });
      t = window.setTimeout(step, 24);
    };
    i = 0;
    setSt({ i: 0, c: 0 });
    t = window.setTimeout(step, 500);
    return () => clearTimeout(t);
  }, [reduced, inView, L]);

  return (
    <div ref={ref} className="min-h-[5.25rem] space-y-1 px-4 py-2.5 sm:min-h-[8.5rem] sm:space-y-1.5 sm:py-3 font-mono text-xs leading-relaxed sm:text-[13px]" aria-label="Status feed">
      {L.map((l, k) => {
        if (compact && k < Math.min(st.i, L.length - 1) - 2) return null; // phones: only the last 3 lines
        const text = k < st.i ? l : k === st.i ? l.slice(0, st.c) : "";
        const live = k === st.i;
        return (
          <p key={l} className="break-words" style={{ minHeight: text || live ? undefined : 0 }}>
            {text && <Line s={text} />}
            {live && !reduced && <span className="caret" />}
          </p>
        );
      })}
    </div>
  );
}

/** Retro CRT card: J mascot at a tiny desk + a live status feed. */
export default function LumonPanel() {
  return (
    <div className="relative w-full border border-accent/30 bg-[#04070b] shadow-[0_0_0_1px_rgba(59,130,255,.06),0_0_60px_-10px_rgba(59,130,255,.25)]">
      <div className="flex items-center justify-between border-b border-accent/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span>
          <span className="text-accent">▸</span> terminal 01
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="pulse-run h-1.5 w-1.5 bg-accent shadow-[0_0_8px_#3b82ff]" />
          online
        </span>
      </div>

      {/* scene */}
      <div className="relative flex min-h-[150px] items-end justify-center gap-3 px-4 pb-[18px] pt-14 sm:min-h-[200px] sm:pt-16 lg:min-h-[270px] lg:gap-6 lg:pt-20">
        <div className="relative z-0">
          <JMascot />
        </div>
        <div className="relative z-[1] mb-[10px]">
          <Monitor />
        </div>
        {/* desk */}
        <div aria-hidden className="absolute inset-x-4 bottom-0 z-[2]">
          <div className="h-[10px] border-t-2 border-[#4a566b] bg-[#252d3b] lg:h-[14px]" />
          <div className="flex justify-between px-6">
            <span className="h-2 w-2 bg-[#252d3b]" />
            <span className="h-2 w-2 bg-[#252d3b]" />
          </div>
        </div>
      </div>

      {/* screen */}
      <div className="relative border-t border-accent/20 bg-black/40">
        <Feed />
      </div>

      {/* CRT overlay: scanlines + vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-80"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,.03) 0 1px, transparent 1px 3px), radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,.45))",
        }}
      />
    </div>
  );
}
