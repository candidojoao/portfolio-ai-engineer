"use client";

import Magnetic from "./Magnetic";

export default function OpenPalette({ className = "" }: { className?: string }) {
  return (
    <Magnetic className={className}>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent("open-palette"))}
        className="font-mono text-xs min-h-10 border border-line px-3 py-2 text-muted transition-colors hover:text-accent hover:border-accent"
        aria-label="Ctrl K, open command palette"
      >
        <span aria-hidden>⌘ </span>Ctrl K
      </button>
    </Magnetic>
  );
}
