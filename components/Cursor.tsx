"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

const HOVER = "a, button, [role='button'], summary, [data-cursor]";
const NATIVE = "input, textarea, select, [data-native-cursor]";

export default function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const on = fine && !reduced;

  useEffect(() => {
    if (!on) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    let scale = 1, hide = true, down = false;
    const apply = () => {
      dot.current && (dot.current.style.opacity = hide ? "0" : "1");
      ring.current && (ring.current.style.opacity = hide ? "0" : "1");
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      const native = !!t?.closest?.(NATIVE);
      const hov = !!t?.closest?.(HOVER);
      scale = hov ? 2.2 : 1;
      if (native !== hide) {
        hide = native;
        apply();
      }
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${down ? 0.6 : hov ? 0.5 : 1})`;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) scale(${down ? scale * 0.85 : scale})`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const leave = () => {
      hide = true;
      apply();
    };
    const enter = () => {
      hide = false;
      apply();
    };
    const dn = () => (down = true);
    const up = () => (down = false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 rounded-full border border-accent/70 opacity-0 transition-[opacity,background-color] duration-200 [.has-cursor_&]:bg-transparent"
        style={{ willChange: "transform" }}
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[91] h-2 w-2 rounded-full bg-accent opacity-0 shadow-[0_0_8px_#3b82ff] transition-opacity duration-200"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
