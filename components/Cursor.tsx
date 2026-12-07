"use client";

import { useEffect, useRef } from "react";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

const HOVER = "a, button, [role='button'], summary, [data-cursor]";
const NATIVE = "input, textarea, select, [data-native-cursor]";

/** Custom cursor: only the small dot. The lagging ring was removed. */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const on = fine && !reduced;

  useEffect(() => {
    if (!on) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100, y = -100;
    let hide = true, down = false, hov = false;
    const paint = () => {
      const el = dot.current;
      if (!el) return;
      const scale = down ? 0.6 : hov ? 0.5 : 1;
      el.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${scale})`;
      el.style.opacity = hide ? "0" : "1";
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      hide = !!t?.closest?.(NATIVE);
      hov = !!t?.closest?.(HOVER);
      paint();
    };
    const leave = () => {
      hide = true;
      paint();
    };
    const enter = () => {
      hide = false;
      paint();
    };
    const dn = () => {
      down = true;
      paint();
    };
    const up = () => {
      down = false;
      paint();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[91] h-2 w-2 rounded-full bg-accent opacity-0 shadow-[0_0_8px_#3b82ff] transition-opacity duration-200"
      style={{ willChange: "transform" }}
    />
  );
}
