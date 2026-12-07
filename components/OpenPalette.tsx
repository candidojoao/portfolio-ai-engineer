"use client";

export default function OpenPalette({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("open-palette"))}
      className={`font-mono text-xs border border-line px-3 py-2 text-muted hover:text-accent hover:border-accent ${className}`}
      aria-label="Open command palette"
    >
      <span aria-hidden>⌘ </span>Ctrl K
    </button>
  );
}
