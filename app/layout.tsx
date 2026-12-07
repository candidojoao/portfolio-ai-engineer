import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "João Paulo Candido · AI Automation & Software Engineer",
  description:
    "Creativity and speed, wired together with AI. Portfolio of João Paulo Candido, AI Automation & Software Engineer, remote from Brazil.",
};
export const viewport: Viewport = { themeColor: "#06080c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable}>
      <body className="min-h-screen bg-bg text-fg">
        {children}
        <CommandPalette />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
