import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";
import Intro from "@/components/Intro";
import Providers from "@/components/Providers";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "João Paulo Candido · AI Automation & Software Engineer",
  description:
    "Creativity and speed, wired together with AI. Portfolio of João Paulo Candido, AI Automation & Software Engineer, remote from Brazil.",
};
export const viewport: Viewport = { themeColor: "#06080c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-fg">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem("jpc-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-on")}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`.rv,.scr-pre{opacity:1!important;transform:none!important}#intro{display:none!important}`}</style>
        </noscript>
        <Intro />
        <Providers>
          {children}
          <CommandPalette />
        </Providers>
        <div className="vignette" aria-hidden />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
