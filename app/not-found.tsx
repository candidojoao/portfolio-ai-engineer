"use client";

import { useRouter } from "next/navigation";
import Terminal from "@/components/Terminal";

export default function NotFound() {
  const router = useRouter();
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">Error 404</p>
      <h1 className="mt-2 font-mono text-4xl font-bold sm:text-5xl">File not found.</h1>
      <p className="mt-3 text-muted">
        This page doesn&apos;t exist. Use the terminal below, or type <code className="text-accent">exit</code> to go back home.
      </p>
      <Terminal className="mt-8 h-80" autoFocus={false} onExit={() => router.push("/")} />
      <a href="/" className="mt-6 inline-block font-mono text-sm text-accent hover:underline">
        ← back to home
      </a>
    </main>
  );
}
