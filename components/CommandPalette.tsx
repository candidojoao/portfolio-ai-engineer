"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EMAIL, profile, projects, sections } from "@/lib/data";
import Terminal from "./Terminal";

type Item = { id: string; label: string; hint: string; run: () => void; keepOpen?: boolean };

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"palette" | "terminal">("palette");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setMode("palette");
    setQ("");
    setNote("");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "Escape" && open) close();
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, [open, close]);

  useEffect(() => {
    if (open && mode === "palette") input.current?.focus();
  }, [open, mode]);

  const items: Item[] = useMemo(() => {
    const go = (hash: string) => () => {
      close();
      document.getElementById(hash)?.scrollIntoView();
      history.replaceState(null, "", `#${hash}`);
    };
    const ext = (url: string) => () => {
      close();
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return [
      ...sections.map((s) => ({ id: `s-${s.id}`, label: `Go to ${s.label}`, hint: "section", run: go(s.id) })),
      ...projects.map((p) => ({ id: `p-${p.id}`, label: `Project: ${p.name}`, hint: "project", run: go(`project-${p.id}`) })),
      {
        id: "email",
        label: "Copy email",
        hint: "action",
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            setNote("Email copied to clipboard.");
          } catch {
            setNote(`Copy failed. Email: ${EMAIL}`);
          }
        },
      },
      { id: "gh", label: "Open GitHub", hint: "link", run: ext(profile.github) },
      { id: "li", label: "Open LinkedIn", hint: "link", run: ext(profile.linkedin) },
      { id: "cv", label: "Download CV", hint: "file", run: ext(profile.cv) },
      { id: "term", label: "Open terminal", hint: "tool", keepOpen: true, run: () => setMode("terminal") },
    ];
  }, [close]);

  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-3 pt-[10vh]"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div role="dialog" aria-modal="true" aria-label="Command palette" className="w-full max-w-xl border border-accent/60 bg-panel">
        {mode === "palette" ? (
          <>
            <input
              ref={input}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setSel(0);
                setNote("");
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setSel((s) => Math.min(s + 1, filtered.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setSel((s) => Math.max(s - 1, 0));
                } else if (e.key === "Enter") {
                  filtered[sel]?.run();
                }
              }}
              placeholder="Type a command or search…"
              aria-label="Search commands"
              className="w-full border-b border-line bg-transparent px-4 py-3 font-mono text-sm text-fg outline-none placeholder:text-muted"
            />
            <ul className="max-h-[50vh] overflow-y-auto py-1" role="listbox">
              {filtered.map((it, i) => (
                <li key={it.id} role="option" aria-selected={i === sel}>
                  <button
                    type="button"
                    onMouseEnter={() => setSel(i)}
                    onClick={it.run}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left font-mono text-sm ${
                      i === sel ? "bg-accent/15 text-accent" : "text-fg"
                    }`}
                  >
                    <span>{it.label}</span>
                    <span className="text-xs text-muted">{it.hint}</span>
                  </button>
                </li>
              ))}
              {!filtered.length && <li className="px-4 py-3 font-mono text-sm text-muted">No match.</li>}
            </ul>
            <div className="flex justify-between border-t border-line px-4 py-2 font-mono text-xs text-muted">
              <span aria-live="polite">{note || "↑↓ navigate · Enter run · Esc close"}</span>
              <button type="button" onClick={close} className="hover:text-accent">
                close
              </button>
            </div>
          </>
        ) : (
          <div>
            <div className="flex justify-between border-b border-line px-4 py-2 font-mono text-xs text-muted">
              <span>terminal</span>
              <button type="button" onClick={() => setMode("palette")} className="hover:text-accent">
                ← back
              </button>
            </div>
            <Terminal onExit={close} className="h-[55vh] border-0" />
          </div>
        )}
      </div>
    </div>
  );
}
