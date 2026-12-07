"use client";

import { useEffect, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import { Pixel } from "./pixel";
import { BASE, Eyes, PAL } from "./jsprite";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { getLenis } from "@/lib/scroll";

/** A tiny J peeks in from the bottom-right while the Contact section is on screen. Click: jump to "copy email". */
export default function ContactPeek() {
  const reduced = usePrefersReducedMotion();
  const [inSection, setInSection] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [wave, setWave] = useState(false);
  const [bubble, setBubble] = useState(false);
    const show = inSection && !blocked;

  useEffect(() => {
    const sec = document.getElementById("contact");
    if (!sec) return;
    const io = new IntersectionObserver(([e]) => setInSection(e.isIntersecting), { threshold: 0.35 });
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  // never sit on top of a button or link: slide away while one is underneath
  useEffect(() => {
    if (!inSection) return setBlocked(false);
    let raf = 0;
    const check = () => {
      raf = 0;
      const zone = { l: window.innerWidth - 84, t: window.innerHeight - 84 };
      const hit = [...document.querySelectorAll<HTMLElement>("#contact a, #contact button, footer a")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.right > zone.l && r.bottom > zone.t && r.top < window.innerHeight && r.left < window.innerWidth;
      });
      setBlocked(hit);
    };
    const on = () => raf || (raf = requestAnimationFrame(check));
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [inSection]);

  // wave + "let's talk" shortly after it slides in
  useEffect(() => {
    if (!show) {
      setWave(false);
      setBubble(false);
      return;
    }
    const t1 = window.setTimeout(() => {
      setWave(true);
      setBubble(true);
    }, reduced ? 0 : 550);
    const t2 = window.setTimeout(() => setWave(false), 2600);
    const t3 = window.setTimeout(() => setBubble(false), 5200);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [show, reduced]);

  const go = () => {
    const btn = document.getElementById("copy-email");
    if (!btn) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(btn, { offset: -window.innerHeight / 2, duration: 1 });
    else btn.scrollIntoView({ block: "center" });
    btn.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {show && (
        <m.div
          className="fixed bottom-0 right-3 z-[55] sm:right-6"
          initial={reduced ? { opacity: 0 } : { y: "100%" }}
          animate={reduced ? { opacity: 1 } : { y: "12%" }}
          exit={reduced ? { opacity: 0 } : { y: "110%" }}
          transition={{ type: "tween", duration: reduced ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {bubble && (
            <div
              role="status"
              className="pointer-events-none absolute bottom-full right-1 mb-1.5 whitespace-nowrap border border-accent/60 bg-[#05070a] px-2 py-1 font-mono text-[11px] text-fg"
            >
              let&rsquo;s talk
              <span aria-hidden className="absolute -bottom-[5px] right-5 h-2 w-2 rotate-45 border-b border-r border-accent/60 bg-[#05070a]" />
            </div>
          )}
          <button
            type="button"
            onClick={go}
            aria-label="Jump to the copy email button"
            className="block h-[52px] w-[48px] cursor-pointer"
          >
            <Pixel
              rows={BASE}
              pal={PAL}
              cols={16}
              className="h-full w-full"
              extra={
                <>
                  <Eyes ex={1} ey={0} />
                  {wave && (
                    <g className={reduced ? "" : "px-wave"}>
                      <rect x={14} y={7} width={2} height={2} fill={PAL.f} />
                      <rect x={14} y={9} width={2} height={4} fill={PAL.u} />
                    </g>
                  )}
                </>
              }
            />
          </button>
        </m.div>
      )}
    </AnimatePresence>
  );
}
