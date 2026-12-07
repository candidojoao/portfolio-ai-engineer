"use client";

import { useRouter } from "next/navigation";
import Terminal from "@/components/Terminal";
import MacrodataField from "@/components/MacrodataField";

export default function NotFound() {
  const router = useRouter();
  return (
    <>
      <MacrodataField />
      <main className="relative z-10 mx-auto max-w-2xl px-4 pb-40 pt-16">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Error 404</p>
        <h1 className="mt-2 font-mono text-4xl font-bold sm:text-5xl">File not found.</h1>
        <p className="mt-3 text-muted">
          This page doesn&apos;t exist. Use the terminal below, or type <code className="text-accent">exit</code> to go back
          home. Try <code className="text-accent">refine</code>.
        </p>
        <Terminal className="mt-8 h-80 bg-black/80" autoFocus={false} onExit={() => router.push("/")} />
        <a href="/" className="mt-6 inline-block font-mono text-sm text-accent hover:underline">
          ← back to home
        </a>
      </main>
    </>
  );
}
