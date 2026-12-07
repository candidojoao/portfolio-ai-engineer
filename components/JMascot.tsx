"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { AnimatePresence, useInView } from "framer-motion";
import { Pixel } from "./pixel";
import { BASE, COLS, Eyes, Mouth, PAL } from "./jsprite";
import { usePrefersReducedMotion } from "@/lib/hooks";

const LINES = ["hi, I'm João", "press Ctrl+K", "try typing `refine` in the terminal"];
const TOUCH_LINES = ["hi, I'm João", "tap Ctrl K up top", "tap Ctrl K, then try `refine`"];
const MAX_AUTO_LINES = 3; // after these the mascot only speaks when poked, or after 8s of idling
const IDLE_MS = 8000;

const HAND = [".f.f.f..", ".f.f.f.f", ".ffffff.", ".ffffff.", "..ffff..", "...ff..."];
const HAND_PAL = { f: "#e8c2a3" };
/** Tiny pixel hand, used instead of an emoji (emoji render as tofu on some systems). */
function WaveGlyph() {
  return <Pixel rows={HAND} pal={HAND_PAL} cols={8} className="px-wave mr-1.5 inline-block h-3.5 w-[18px] align-[-2px]" />;
}

export default function JMascot({ className = "h-[90px] w-[72px] sm:h-[120px] sm:w-[96px] lg:h-[180px] lg:w-[144px]" }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const host = useRef<HTMLButtonElement>(null);
  const inView = useInView(host);
  const inViewRef = useRef(false);
  inViewRef.current = inView;
  const [eye, setEye] = useState({ x: 1, y: 0 });
  const [blink, setBlink] = useState(false);
  const [wave, setWave] = useState(false);
  const [cheer, setCheer] = useState(false);
  const [talk, setTalk] = useState(false);
  const [scarf, setScarf] = useState(false);
  const [say, setSay] = useState<string | null>(null);
  const [lines, setLines] = useState(LINES);
  const [touch, setTouch] = useState(false);
  const last = useRef(0);
  const auto = useRef(0);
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
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setLines(TOUCH_LINES);
      setTouch(true);
    }
  }, []);

  // idle for 8s while visible: nudge towards the palette (once per idle stretch)
  useEffect(() => {
    last.current = performance.now();
    let nudged = false;
    const bump = () => {
      last.current = performance.now();
      nudged = false;
    };
    const evs = ["pointermove", "pointerdown", "keydown", "scroll", "wheel", "touchstart"] as const;
    evs.forEach((e) => window.addEventListener(e, bump, { passive: true }));
    const iv = window.setInterval(() => {
      if (nudged || !inViewRef.current || performance.now() - last.current < IDLE_MS) return;
      nudged = true;
      speak(touch ? "still there? tap Ctrl K" : "still there? try Ctrl+K", 5000);
    }, 1000);
    return () => {
      evs.forEach((e) => window.removeEventListener(e, bump));
      clearInterval(iv);
    };
  }, [speak, touch]);

  // mouth "talks" (1px change) for a moment while a bubble is up
  useEffect(() => {
    if (!say || reduced) return;
    let n = 0;
    const iv = window.setInterval(() => {
      n++;
      setTalk(n % 2 === 1);
      if (n > 9) {
        clearInterval(iv);
        setTalk(false);
      }
    }, 130);
    return () => {
      clearInterval(iv);
      setTalk(false);
    };
  }, [say, reduced]);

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
    const tick = () => {
      if (auto.current++ < MAX_AUTO_LINES) next();
    };
    const first = window.setTimeout(tick, 1800);
    const iv = window.setInterval(tick, 7500);
    return () => {
      clearTimeout(first);
      clearInterval(iv);
    };
  }, [inView, next]);

  // terminal easter eggs (gg / defuse / rl)
  useEffect(() => {
    const onTerm = (e: Event) => {
      const d = (e as CustomEvent).detail;
      if (d?.type === "wave") {
        if (!inViewRef.current) return;
        doWave();
        speak("hi!", 2500);
        return;
      }
      if (d?.type === "scarf") {
        setScarf(true);
        if (inViewRef.current) {
          doWave();
          speak("Santos FC, since forever.", 4500);
        }
        return;
      }
      if (d?.type !== "cheer") return;
      setCheer(true);
      speak(d.say ?? "GG!", 3000);
      clearTimeout(cheerTimer.current);
      cheerTimer.current = window.setTimeout(() => setCheer(false), 2200);
    };
    window.addEventListener("term-event", onTerm);
    return () => window.removeEventListener("term-event", onTerm);
  }, [speak, doWave]);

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

  const arm = (x: number, up: boolean) => (
    <g>
      <rect x={x} y={up ? 15 : 15} width={3} height={7} fill={PAL.j} />
      <rect x={x === 0 ? 0 : 23} y={15} width={1} height={7} fill={PAL.J} />
      <rect x={x} y={14} width={3} height={1} fill={PAL.w} />
      <rect x={x} y={11} width={3} height={3} fill={PAL.f} />
      <rect x={x === 0 ? 2 : x} y={10} width={1} height={2} fill={PAL.f} />
    </g>
  );
  const extra = (
    <>
      <Eyes ex={eye.x} ey={eye.y} blink={blink} />
      <Mouth open={talk && !cheer} smile={cheer} />
      {wave && !cheer && <g className={reduced ? "" : "px-wave"}>{arm(21, true)}</g>}
      {cheer && (
        <>
          {arm(0, true)}
          {arm(21, true)}
        </>
      )}
      {/* Santos scarf: black and white stripes over the suit, around the neck, tail over the tie. No crest. */}
      {scarf && (
        <>
          {[7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((x) => (
            <rect key={`a${x}`} x={x} y={20} width={1} height={2} fill={x % 2 ? PAL.w : PAL.k} />
          ))}
          {[8, 9, 10, 11, 12, 13, 14, 15].map((x) => (
            <rect key={`b${x}`} x={x} y={22} width={1} height={1} fill={x % 2 ? PAL.k : PAL.w} />
          ))}
          {[23, 24, 25, 26, 27, 28].map((y) => (
            <rect key={y} x={12} y={y} width={3} height={1} fill={y % 2 ? PAL.k : PAL.w} />
          ))}
        </>
      )}
    </>
  );

  return (
    <div className="relative z-20 inline-block">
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
          <Pixel rows={BASE} pal={PAL} cols={COLS} extra={extra} className={`px-bob ${className}`} />
        </m.span>
      </button>
      <AnimatePresence>
        {say && (
          <m.div
            key={say}
            role="status"
            initial={{ opacity: 0, scale: 0.9, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute bottom-full left-0 z-30 mb-3 w-max max-w-[15rem] origin-bottom-left border border-accent/60 bg-[#05070a] px-2.5 py-1.5 font-mono text-[11px] leading-snug text-fg sm:text-xs"
          >
            {say.startsWith("hi,") && <WaveGlyph />}
            {say}
            <span aria-hidden className="absolute -bottom-[5px] left-6 h-2 w-2 rotate-45 border-b border-r border-accent/60 bg-[#05070a]" />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
