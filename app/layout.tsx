import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Intro from "@/components/Intro";
import Providers from "@/components/Providers";
import { SITE_URL } from "@/lib/data";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const TITLE = "João Paulo Candido · Software Developer Intern, AI & Software Engineering";
const DESC =
  "João Paulo Candido — Software Developer Intern at Lughy (DB1 Group), from Maringá, Brazil. I take ideas off paper fast, and I build them with AI-assisted development (Claude Code). Open to junior software and AI engineering roles, including remote.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/" },
  authors: [{ name: "João Paulo Candido" }],
  openGraph: { type: "website", url: "/", title: TITLE, description: DESC, siteName: "João Paulo Candido", locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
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
        <a
          href="#main"
          className="fixed left-3 top-3 z-[120] -translate-y-24 border border-accent bg-bg px-4 py-2 font-mono text-sm text-accent focus:translate-y-0"
        >
          Skip to content
        </a>
        <Intro />
        <Providers>
          {children}
        </Providers>
        <div className="vignette" aria-hidden />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
