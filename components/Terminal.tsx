"use client";

import { useEffect, useRef, useState } from "react";
import { complete, prompt, run, type TermState } from "@/lib/terminal";

type Line = { text: string; cmd?: boolean };

export default function Terminal({
  onExit,
  autoFocus = true,
  className = "",
}: {
  onExit?: () => void;
  autoFocus?: boolean;
  className?: string;
}) {
  const [state, setState] = useState<TermState>({ cwd: "~" });
  const [lines, setLines] = useState<Line[]>([{ text: "Type 'help' to see commands." }]);
  const [value, setValue] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocus) input.current?.focus();
  }, [autoFocus]);
  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [lines]);

  function submit() {
    const cmd = value;
    const res = run(cmd, state);
    setHist((h) => (cmd.trim() ? [...h, cmd] : h));
    setHi(-1);
    setValue("");
    if (res.clear) return setLines([]);
    setLines((l) => [...l, { text: `${prompt(state)} ${cmd}`, cmd: true }, ...res.lines.map((text) => ({ text }))]);
    if (res.cwd) setState({ cwd: res.cwd });
    if (res.open) window.open(res.open, "_blank", "noopener");
    if (res.event) window.dispatchEvent(new CustomEvent("term-event", { detail: res.event }));
    if (res.exit) onExit?.();
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") submit();
    else if (e.key === "Tab") {
      e.preventDefault();
      setValue((v) => complete(v, state));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!hist.length) return;
      const n = hi < 0 ? hist.length - 1 : Math.max(0, hi - 1);
      setHi(n);
      setValue(hist[n]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hi < 0) return;
      const n = hi + 1;
      if (n >= hist.length) {
        setHi(-1);
        setValue("");
      } else {
        setHi(n);
        setValue(hist[n]);
      }
    }
  }

  return (
    <div
      ref={box}
      onClick={() => input.current?.focus()}
      data-native-cursor
      data-lenis-prevent
      className={`overflow-y-auto border border-line bg-black/60 p-4 font-mono text-sm leading-relaxed ${className}`}
    >
      {lines.map((l, i) => (
        <div key={i} className={`whitespace-pre-wrap break-words ${l.cmd ? "text-accent" : "text-fg/90"}`}>
          {l.text || " "}
        </div>
      ))}
      <label className="flex gap-2">
        <span className="shrink-0 text-accent">{prompt(state)}</span>
        <input
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          className="min-w-0 flex-1 bg-transparent text-fg outline-none"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Terminal input"
        />
      </label>
    </div>
  );
}
