"use client";

import { useEffect, useState } from "react";

const TEXT = "jpc://";

/** <900ms boot cut: blinking cursor, "jpc://" types, hard cut. First visit per session only. */
export default function Intro() {
  const [txt, setTxt] = useState("");
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-on")) return setGone(true);
    let i = 0, iv = 0, t1 = 0, t2 = 0;
    const end = () => {
      clearInterval(iv);
      clearTimeout(t1);
      clearTimeout(t2);
      try { sessionStorage.setItem("jpc-intro", "1"); } catch {}
      root.classList.remove("intro-on");
      setGone(true);
    };
    t1 = window.setTimeout(() => {
      iv = window.setInterval(() => {
        i++;
        setTxt(TEXT.slice(0, i));
        if (i >= TEXT.length) {
          clearInterval(iv);
          t2 = window.setTimeout(end, 170);
        }
      }, 55);
    }, 220);
    window.addEventListener("keydown", end, { once: true });
    window.addEventListener("pointerdown", end, { once: true });
    return () => {
      window.removeEventListener("keydown", end);
      window.removeEventListener("pointerdown", end);
      clearInterval(iv);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;
  return (
    <div id="intro" aria-hidden>
      <span className="font-mono text-3xl text-fg sm:text-5xl">
        <span className="text-accent">{txt.slice(0, 3)}</span>
        {txt.slice(3)}
        <span className="intro-cursor" />
      </span>
    </div>
  );
}
