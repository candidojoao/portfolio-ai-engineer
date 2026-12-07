"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { statusFeed } from "@/lib/data";
import { useCompact, usePrefersReducedMotion } from "@/lib/hooks";
import PhotoPortrait from "./PhotoPortrait";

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
        if (compact && k < Math.min(st.i, L.length - 1) - 2) return null;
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

/** Retro CRT card: a framed photograph of João and a live status feed. */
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

      <div className="relative flex justify-center px-5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
        <PhotoPortrait
          priority
          sizes="(min-width: 1024px) 220px, (min-width: 640px) 180px, 150px"
          frameClassName="aspect-[3/4] w-[150px] sm:w-[180px] lg:w-[220px]"
        />
      </div>

      <div className="relative border-t border-accent/20 bg-black/40">
        <Feed />
      </div>
    </div>
  );
}
