"use client";

import * as m from "framer-motion/m";
import { useMotionValue, useSpring } from "framer-motion";
import type { Project } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/hooks";

/** Bento tile shell: pointer spotlight (always) + soft tilt (opt-in) + animated border on hover. */
export function Tile({
  id,
  className = "",
  tilt = true,
  children,
}: {
  id?: string;
  className?: string;
  tilt?: boolean;
  children: React.ReactNode;
}) {
  const reduced = usePrefersReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <m.article
      id={id}
      className={`lit gb border border-line bg-panel ${className}`}
      style={tilt ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      onPointerMove={(e) => {
        const el = e.currentTarget as HTMLElement;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        if (tilt && !reduced && e.pointerType === "mouse") {
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 6);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
        }
      }}
      onPointerLeave={reset}
    >
      {children}
    </m.article>
  );
}

export function Badge({ status }: { status?: Project["status"] }) {
  if (status === "in-progress")
    return <span className="border border-accent/60 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">in progress</span>;
  if (status === "mvp")
    return <span className="border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted">MVP</span>;
  return null;
}

export function TileHead({
  p,
  index,
  onOpen,
  onPreload,
  overlay,
}: {
  p: Project;
  index: number;
  onOpen: () => void;
  onPreload: () => void;
  overlay?: boolean;
}) {
  return (
    <>
      <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <Badge status={p.status} />
      </div>
      <h3 className="mt-1 font-mono text-lg font-bold text-fg sm:text-xl">
        <button
          type="button"
          onClick={onOpen}
          onFocus={onPreload}
          aria-haspopup="dialog"
          className={`text-left transition-colors hover:text-accent ${overlay ? "after:absolute after:inset-0 after:content-['']" : ""}`}
        >
          {p.name}
          <span className="sr-only"> (open details)</span>
        </button>
      </h3>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-fg/80">{p.summary}</p>
    </>
  );
}

export function TileFoot({
  p,
  onOpen,
  onPreload,
  overlay,
}: {
  p: Project;
  onOpen: () => void;
  onPreload: () => void;
  overlay?: boolean;
}) {
  return (
    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
      <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
        {p.tags.map((s) => (
          <li key={s} className="border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
            {s}
          </li>
        ))}
      </ul>
      <span className="flex items-center gap-4 font-mono text-xs">
        {p.href && (
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 -my-3 inline-block py-3 text-muted hover:text-accent"
          >
            repo <span aria-hidden>↗</span>
            <span className="sr-only"> (opens GitHub repository)</span>
          </a>
        )}
        <button
          type="button"
          onClick={onOpen}
          onPointerEnter={onPreload}
          onFocus={onPreload}
          aria-haspopup="dialog"
          tabIndex={overlay ? -1 : 0}
          aria-hidden={overlay ? true : undefined}
          className="relative z-10 -my-3 py-3 text-accent transition-colors hover:text-fg"
        >
          details ▸
        </button>
      </span>
    </div>
  );
}

/** Compact tile with no animation: the whole tile opens the details dialog. */
export default function ProjectTile({
  p,
  index,
  onOpen,
  onPreload,
  className = "",
  children,
}: {
  p: Project;
  index: number;
  onOpen: () => void;
  onPreload: () => void;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Tile id={`project-${p.id}`} className={`flex flex-col p-5 ${className}`}>
      <div className="relative flex flex-1 flex-col">
        <TileHead p={p} index={index} onOpen={onOpen} onPreload={onPreload} overlay />
        {children}
        <TileFoot p={p} onOpen={onOpen} onPreload={onPreload} overlay />
      </div>
    </Tile>
  );
}
