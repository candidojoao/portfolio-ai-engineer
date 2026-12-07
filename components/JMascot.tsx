"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { AnimatePresence, useInView } from "framer-motion";
import { Pixel, put } from "./pixel";
import { usePrefersReducedMotion } from "@/lib/hooks";

const PAL = {
  g: "#c4cbd8", // headphone band
  H: "#1c2330", // hair dark
  h: "#323b4d", // hair
  f: "#d9a27e", // skin
  b: "#3b82ff",
  s: "#3a4456",
  u: "#0e131b", // hoodie
  w: "#f2f5fa",
  k: "#05070a",
};

let BASE = [
  "....gggggggg....",
  "...gHHHHHHHHg...",
  "..gHhhhhhhhhHg..",
  "..bHhhhhhhhhHb..",
  "..bhhhhhhhhhhb..",
  "..bhffffffffhb..",
  "..bffffffffffb..",
  "..bffffffffffb..",
  "..bffffffffffb..",
  "..bffffffffffb..",
  "...sssffffsss...",
  "..ssuuuuuuuuss..",
  ".suuuuuuuuuuuus.",
  ".suuuuuuuuuuuus.",
  ".suuuuuuuuuuuus.",
  ".suuuuuuuuuuuus.",
  ".suuuuuuuuuuuus.",
  "..ssssssssssss..",
];
BASE = put(BASE, 13, 2, "bbbbbbbbbbbb"); // hoodie stripe
BASE = put(BASE, 11, 6, "w..w"); // drawstrings
BASE = put(BASE, 12, 6, "w..w");
BASE = put(BASE, 15, 4, "ssssssss"); // pocket
BASE = put(BASE, 9, 7, "ss"); // mouth

const LINES = ["hi, I'm João 👋", "press Ctrl+K", "try typing `refine` in the terminal"];
const TOUCH_LINES = ["hi, I'm João 👋", "tap Ctrl K up top", "tap Ctrl K, then try `refine`"];

export default function JMascot() {
  const reduced = usePrefersReducedMotion();
  const host = useRef<HTMLButtonElement>(null);
  const inView = useInView(host);
  const [eye, setEye] = useState({ x: 1, y: 0 });
  const [blink, setBlink] = useState(false);
  const [wave, setWave] = useState(false);
  const [cheer, setCheer] = useState(false);
  const [scarf, setScarf] = useState(false);
  const [say, setSay] = useState<string | null>(null);
  const [lines, setLines] = useState(LINES);
  const idx = useRef(0);
  const clicks = useRef(0);
  const sayTimer = useRef<number>(0);
  const waveTimer = useRef<number>(0);
  const cheerTimer = useRef<number>(0);

  const speak = useCallback((text: string, ms = 3600) => {
    setSay(text);
    clearTimeout(sayTimer.current);
    sayTimer.current = window.setTimeout(() => setSay(null), ms);
  }, []);
  const doWave = useCallback(() => {
    setWave(true);
    clearTimeout(waveTimer.current);
    waveTimer.current = window.setTimeout(() => setWave(false), 1500);
  }, []);
  const next = useCallback(() => {
    const l = lines[idx.current++ % lines.length];
    speak(l);
  }, [lines, speak]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) setLines(TOUCH_LINES);
  }, []);

  // eyes follow the cursor
  useEffect(() => {
    let raf = 0;
    const move = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = host.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const x = dx < -70 ? 0 : dx > 70 ? 2 : 1;
        const y = dy > 10 ? 1 : 0;
        setEye((p) => (p.x === x && p.y === y ? p : { x, y }));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  // blink
  useEffect(() => {
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 130);
        loop();
      }, 2500 + Math.random() * 3000);
    };
    loop();
    return () => clearTimeout(t);
  }, []);

  // cycle lines while visible
  useEffect(() => {
    if (!inView) return;
    const first = window.setTimeout(next, 1800);
    const iv = window.setInterval(next, 7500);
    return () => {
      clearTimeout(first);
      clearInterval(iv);
    };
  }, [inView, next]);

  // terminal easter eggs (gg / defuse / rl)
  useEffect(() => {
    const onTerm = (e: Event) => {
      const d = (e as CustomEvent).detail;
      if (d?.type !== "cheer") return;
      setCheer(true);
      speak(d.say ?? "GG!", 3000);
      clearTimeout(cheerTimer.current);
      cheerTimer.current = window.setTimeout(() => setCheer(false), 2200);
    };
    window.addEventListener("term-event", onTerm);
    return () => window.removeEventListener("term-event", onTerm);
  }, [speak]);

  useEffect(
    () => () => {
      clearTimeout(sayTimer.current);
      clearTimeout(waveTimer.current);
      clearTimeout(cheerTimer.current);
    },
    [],
  );

  const onClick = () => {
    clicks.current++;
    doWave();
    if (clicks.current === 5) {
      setScarf(true);
      speak("Santos FC, since forever.", 4500);
    } else next();
  };

  const extra = (
    <>
      {/* eyes */}
      <rect x={4} y={6} width={3} height={2} fill={PAL.w} />
      <rect x={9} y={6} width={3} height={2} fill={PAL.w} />
      {blink ? (
        <>
          <rect x={4} y={6} width={3} height={2} fill={PAL.f} />
          <rect x={9} y={6} width={3} height={2} fill={PAL.f} />
          <rect x={4} y={7} width={3} height={1} fill={PAL.k} />
          <rect x={9} y={7} width={3} height={1} fill={PAL.k} />
        </>
      ) : (
        <>
          <rect x={4 + eye.x} y={6 + eye.y} width={1} height={1} fill={PAL.k} />
          <rect x={9 + eye.x} y={6 + eye.y} width={1} height={1} fill={PAL.k} />
        </>
      )}
      {cheer && <rect x={6} y={9} width={4} height={1} fill={PAL.w} />}
      {/* arms */}
      {wave && !cheer && (
        <g className={reduced ? "" : "px-wave"}>
          <rect x={14} y={7} width={2} height={2} fill={PAL.f} />
          <rect x={14} y={9} width={2} height={4} fill={PAL.u} />
          <rect x={15} y={9} width={1} height={4} fill={PAL.s} />
        </g>
      )}
      {cheer && (
        <>
          {[0, 14].map((x) => (
            <g key={x}>
              <rect x={x} y={5} width={2} height={2} fill={PAL.f} />
              <rect x={x} y={7} width={2} height={5} fill={PAL.u} />
              <rect x={x === 0 ? 0 : 15} y={7} width={1} height={5} fill={PAL.s} />
            </g>
          ))}
        </>
      )}
      {/* Santos scarf: black and white stripes, no crest */}
      {scarf && (
        <>
          {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((x) => (
            <rect key={`a${x}`} x={x} y={10} width={1} height={1} fill={x % 2 ? PAL.w : PAL.k} />
          ))}
          {[4, 5, 6, 7, 8, 9, 10, 11].map((x) => (
            <rect key={`b${x}`} x={x} y={11} width={1} height={1} fill={x % 2 ? PAL.k : PAL.w} />
          ))}
          {[12, 13, 14, 15].map((y) => (
            <g key={y}>
              <rect x={10} y={y} width={1} height={1} fill={y % 2 ? PAL.k : PAL.w} />
              <rect x={11} y={y} width={1} height={1} fill={y % 2 ? PAL.w : PAL.k} />
            </g>
          ))}
        </>
      )}
    </>
  );

  return (
    <div className="absolute right-4 top-4 z-20 sm:right-8 lg:right-0 lg:top-6">
      <button
        ref={host}
        type="button"
        onClick={onClick}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") doWave();
        }}
        aria-label="João's pixel mascot. Click to say hi."
        className="group block"
      >
        <m.span
          className="block"
          animate={cheer ? { y: [0, -10, 0] } : { y: 0 }}
          transition={cheer ? { duration: 0.45, repeat: 4 } : { duration: 0.2 }}
        >
          <Pixel rows={BASE} pal={PAL} cols={16} extra={extra} className="px-bob h-[54px] w-[48px] sm:h-[63px] sm:w-[56px]" />
        </m.span>
      </button>
      <AnimatePresence>
        {say && (
          <m.div
            key={say}
            role="status"
            initial={{ opacity: 0, scale: 0.9, x: 6 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute right-full top-1 mr-2 w-max max-w-[10.5rem] origin-right border border-accent/60 bg-[#05070a] px-2.5 py-1.5 font-mono text-[11px] leading-snug text-fg sm:max-w-[13rem] sm:text-xs"
          >
            {say}
            <span aria-hidden className="absolute -right-[5px] top-3 h-2 w-2 rotate-45 border-r border-t border-accent/60 bg-[#05070a]" />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
