"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as m from "framer-motion/m";
import { AnimatePresence, useInView } from "framer-motion";
import { Pixel } from "./pixel";
import JoaoPortrait from "./JoaoPortrait";
import { usePrefersReducedMotion } from "@/lib/hooks";

const LINES = ["hi, I'm João", "press Ctrl+K", "try typing `refine` in the terminal"];
const TOUCH_LINES = ["hi, I'm João", "tap Ctrl K up top", "tap Ctrl K, then try `refine`"];
const MAX_AUTO_LINES = 3;
const IDLE_MS = 8000;

const HAND = [".f.f.f..", ".f.f.f.f", ".ffffff.", ".ffffff.", "..ffff..", "...ff..."];
const HAND_PAL = { f: "#e8c2a3" };
/** Tiny pixel hand, used instead of an emoji (emoji render as tofu on some systems). */
function WaveGlyph() {
  return <Pixel rows={HAND} pal={HAND_PAL} cols={8} className="px-wave mr-1.5 inline-block h-3.5 w-[18px] align-[-2px]" />;
}

export default function JMascot({
  className = "h-[110px] w-auto sm:h-[150px] lg:h-[200px]",
}: {
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const host = useRef<HTMLButtonElement>(null);
  const inView = useInView(host);
  const inViewRef = useRef(false);
  inViewRef.current = inView;
  const [eye, setEye] = useState({ x: 1, y: 0 });
  const [blink, setBlink] = useState(false);
  const [wave, setWave] = useState(false);
  const [cheer, setCheer] = useState(false);
  const [scarf, setScarf] = useState(false);
  const [say, setSay] = useState<string | null>(null);
  const [lines, setLines] = useState(LINES);
  const [touch, setTouch] = useState(false);
  const last = useRef(0);
  const auto = useRef(0);
  const idx = useRef(0);
  const clicks = useRef(0);
  const sayTimer = useRef(0);
  const waveTimer = useRef(0);
  const cheerTimer = useRef(0);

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

  useEffect(() => {
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        loop();
      }, 2500 + Math.random() * 3000);
    };
    loop();
    return () => clearTimeout(t);
  }, []);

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
          <JoaoPortrait
            blink={blink}
            scarf={scarf}
            follow={reduced ? undefined : eye}
            waving={!reduced && wave}
            className={`px-bob ${className}`}
          />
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
