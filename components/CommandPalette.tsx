"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EMAIL, profile, projects, sections } from "@/lib/data";
import * as m from "framer-motion/m";
import { AnimatePresence } from "framer-motion";
import { scrollToId } from "@/lib/scroll";
import Terminal from "./Terminal";

type Item = { id: string; label: string; hint: string; run: () => void; keepOpen?: boolean };

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"palette" | "terminal">("palette");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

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
      else if (e.key === "Tab" && open && dialog.current) {
        // focus trap
        const f = [...dialog.current.querySelectorAll<HTMLElement>("input, button:not([disabled]), a[href]")];
        if (!f.length) return;
        const first = f[0], lastEl = f[f.length - 1];
        const inside = dialog.current.contains(document.activeElement);
        if (e.shiftKey && (document.activeElement === first || !inside)) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && (document.activeElement === lastEl || !inside)) {
          e.preventDefault();
          first.focus();
        }
      }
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

  // restore focus to whatever opened the palette
  useEffect(() => {
    if (open) prevFocus.current = document.activeElement as HTMLElement | null;
    else prevFocus.current?.focus?.({ preventScroll: true });
  }, [open]);

  const items: Item[] = useMemo(() => {
    const go = (hash: string) => () => {
      close();
      scrollToId(hash);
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

  return (
    <AnimatePresence>
      {open && (
    <m.div
      key="palette"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/80 px-3 pt-[10vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <m.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, scale: 0.96, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -6 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-xl border border-accent/60 bg-panel"
      >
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
            <ul className="max-h-[50vh] overflow-y-auto py-1" role="listbox" aria-label="Commands" data-lenis-prevent>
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
      </m.div>
    </m.div>
      )}
    </AnimatePresence>
  );
}
