"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

const GAP = 40;
const WOBBLE_MS = 1500;
const BIN_MS = 1300;

type Cell = { x: number; y: number; d: number; ph: number; amp: number; sp: number; gone: boolean; sel: boolean };

/** Fixed full-screen field of drifting numbers. Typing `refine` wobbles a cluster and bins it. */
export default function MacrodataField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [state, setState] = useState<"idle" | "run" | "done">("idle");
  const api = useRef<{ refine: () => void } | null>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, dpr = 1, raf = 0;
    let cells: Cell[] = [];
    let visible = true, tabVisible = !document.hidden;
    let t0 = 0, running = false, lastP = -1;

    const size = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      cells = [];
      for (let j = 0; j * GAP < h + GAP; j++)
        for (let i = 0; i * GAP < w + GAP; i++)
          cells.push({
            x: i * GAP + GAP / 2,
            y: j * GAP + GAP / 2,
            d: (Math.random() * 10) | 0,
            ph: Math.random() * 6.28,
            amp: 2 + Math.random() * 4,
            sp: 0.0004 + Math.random() * 0.0008,
            gone: false,
            sel: false,
          });
      draw(performance.now());
    };

    const bin = () => ({ x: w / 2, y: h - 36 });

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const el = now - t0;
      const b = bin();
      if (running) {
        const p = Math.min(1, el / (WOBBLE_MS + BIN_MS));
        const pct = Math.round(p * 100);
        if (pct !== lastP) {
          lastP = pct;
          setProgress(pct);
        }
        if (el >= WOBBLE_MS + BIN_MS) {
          running = false;
          cells.forEach((c) => c.sel && (c.gone = true));
          setState("done");
        }
      }
      for (const c of cells) {
        if (c.gone) continue;
        const t = reduced ? 0 : now;
        let x = c.x + Math.sin(t * c.sp + c.ph) * c.amp;
        let y = c.y + Math.cos(t * c.sp * 0.8 + c.ph) * c.amp;
        let a = 0.1 + 0.07 * Math.sin(t * c.sp * 2 + c.ph);
        let fs = 13;
        if (running && c.sel) {
          if (el < WOBBLE_MS) {
            const k = Math.sin(el / 55 + c.ph) * 7;
            x += k;
            y += Math.cos(el / 70 + c.ph) * 5;
            a = 0.85;
            fs = 19;
          } else {
            const q = (el - WOBBLE_MS) / BIN_MS;
            const e = q * q * (3 - 2 * q);
            x = x + (b.x - x) * e;
            y = y + (b.y - y) * e;
            a = 0.85 * (1 - e * 0.9);
            fs = 19 - 9 * e;
          }
        }
        ctx.font = `${fs}px ui-monospace, monospace`;
        ctx.fillStyle = running && c.sel ? `rgba(190,215,255,${a})` : `rgba(100,150,255,${a})`;
        ctx.fillText(String(c.d), x, y);
      }
      // the bin
      ctx.strokeStyle = running ? "rgba(59,130,255,.7)" : "rgba(59,130,255,.25)";
      ctx.lineWidth = 1;
      ctx.strokeRect(b.x - 60, b.y - 14, 120, 28);
      ctx.fillStyle = "rgba(100,150,255,.35)";
      ctx.font = "10px ui-monospace, monospace";
      ctx.fillText("01", b.x, b.y);
    };

    const loop = (now: number) => {
      raf = 0;
      draw(now);
      if (!reduced && visible && tabVisible) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!reduced && visible && tabVisible && !raf) raf = requestAnimationFrame(loop);
    };

    api.current = {
      refine: () => {
        if (running) return;
        cells.forEach((c) => {
          c.sel = false;
          if (c.gone) {
            c.gone = false;
            c.d = (Math.random() * 10) | 0;
          }
        });
        // pick a cluster around a random cell in the upper half-ish
        const centre = cells[(Math.random() * cells.length) | 0];
        cells.forEach((c) => {
          if (Math.hypot(c.x - centre.x, c.y - centre.y) < GAP * 2.6) c.sel = true;
        });
        t0 = performance.now();
        lastP = -1;
        setProgress(0);
        setState("run");
        if (reduced) {
          cells.forEach((c) => c.sel && (c.gone = true));
          setProgress(100);
          setState("done");
          draw(t0);
          return;
        }
        running = true;
        kick();
      },
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      kick();
    });
    io.observe(canvas);
    const vis = () => {
      tabVisible = !document.hidden;
      kick();
    };
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("resize", size);
    const onTerm = (e: Event) => (e as CustomEvent).detail?.type === "refine" && api.current?.refine();
    window.addEventListener("term-event", onTerm);
    size();
    kick();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("resize", size);
      window.removeEventListener("term-event", onTerm);
    };
  }, [reduced]);

  return (
    <>
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
      {state !== "idle" && (
        <div className="fixed inset-x-0 bottom-24 z-20 mx-auto w-full max-w-sm px-4 font-mono text-xs" role="status">
          <div className="flex justify-between text-muted">
            <span>refinement</span>
            <span className="tabular-nums text-accent">{progress}%</span>
          </div>
          <div className="mt-1 h-1.5 border border-accent/50 bg-black/60">
            <div className="h-full bg-accent" style={{ width: `${progress}%` }} />
          </div>
          {state === "done" && <p className="mt-3 text-center text-fg">The work is mysterious and important.</p>}
        </div>
      )}
    </>
  );
}
