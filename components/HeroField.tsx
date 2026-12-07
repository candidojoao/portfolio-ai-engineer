"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";

const GAP = 30;
const R_FINE = 170;

/** Dim blue dot grid + faint "macrodata" digits that bulge and grow near the pointer. */
export default function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const R = coarse ? 0 : R_FINE; // touch: no bulge
    const dim = coarse ? 0.3 : 1;
    let w = 0, h = 0, dpr = 1, cols = 0, rows = 0;
    let digits: Uint8Array;
    let layer: HTMLCanvasElement | null = null;
    let raf = 0, visible = true, tabVisible = !document.hidden;
    let tx = -9999, ty = -9999, mx = -9999, my = -9999, real = false;

    const size = () => {
      const r = host.getBoundingClientRect();
      w = Math.ceil(r.width);
      h = Math.ceil(r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      digits = new Uint8Array(cols * rows);
      let s = 7;
      for (let i = 0; i < digits.length; i++) {
        s = (s * 1103515245 + 12345) & 0x7fffffff;
        digits[i] = s % 10;
      }
      // static layer of faint digits
      layer = document.createElement("canvas");
      layer.width = w * dpr;
      layer.height = h * dpr;
      const l = layer.getContext("2d")!;
      l.scale(dpr, dpr);
      l.font = "10px ui-monospace, monospace";
      l.textAlign = "center";
      l.textBaseline = "middle";
      l.fillStyle = `rgba(120,160,255,${0.1 * dim})`;
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) l.fillText(String(digits[j * cols + i]), i * GAP + GAP / 2, j * GAP + GAP / 2);
      draw(0);
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (layer) ctx.drawImage(layer, 0, 0, w, h);
      if (!reduced && !coarse) {
        if (!real) {
          // ambient wandering point (touch / before first mouse move)
          tx = w * (0.5 + 0.35 * Math.sin(t / 2300));
          ty = h * (0.45 + 0.3 * Math.sin(t / 1700 + 1));
        }
        mx += (tx - mx) * 0.14;
        my += (ty - my) * 0.14;
      }
      ctx.fillStyle = `rgba(59,130,255,${0.32 * dim})`;
      const near: number[] = [];
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * GAP + GAP / 2, y = j * GAP + GAP / 2;
          const dx = x - mx, dy = y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) near.push(i, j);
          else ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let k = 0; k < near.length; k += 2) {
        const i = near[k], j = near[k + 1];
        const x = i * GAP + GAP / 2, y = j * GAP + GAP / 2;
        const dx = x - mx, dy = y - my;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const f = 1 - d / R;
        const e = f * f * (3 - 2 * f);
        const px = x + (dx / d) * e * 9, py = y + (dy / d) * e * 9;
        ctx.fillStyle = `rgba(59,130,255,${0.2 + e * 0.6})`;
        const s = 1.5 + e * 2.2;
        ctx.fillRect(px - s / 2, py - s / 2, s, s);
        if (e > 0.04) {
          ctx.font = `${10 + e * 12}px ui-monospace, monospace`;
          ctx.fillStyle = `rgba(140,180,255,${e * 0.55})`;
          ctx.fillText(String(digits[j * cols + i]), px, py);
        }
      }
    };

    const loop = (t: number) => {
      raf = 0;
      draw(t);
      if (!reduced && !coarse && visible && tabVisible) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!reduced && !coarse && visible && tabVisible && !raf) raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(size);
    ro.observe(host);
    size();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      kick();
    });
    io.observe(host);
    const vis = () => {
      tabVisible = !document.hidden;
      kick();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!real) {
        real = true;
        mx = tx;
        my = ty;
      }
    };
    const leave = () => {
      real = false;
    };
    document.addEventListener("visibilitychange", vis);
    if (!reduced && !coarse) {
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
    }
    kick();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] [@media(pointer:coarse)]:[mask-image:linear-gradient(to_bottom,rgba(0,0,0,.35),rgba(0,0,0,.1)_60%,transparent)]"
    />
  );
}
