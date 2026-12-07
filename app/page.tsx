import SideNav from "@/components/SideNav";
import AgentTrace from "@/components/AgentTrace";
import Projects from "@/components/Projects";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import Experience from "@/components/Experience";
import PersonnelFile from "@/components/PersonnelFile";
import Contact from "@/components/Contact";
import { Reveal } from "@/components/Reveal";
import { ScrambleTitle } from "@/components/Scramble";
import { EMAIL, profile } from "@/lib/data";

const sec = "relative px-4 pt-14 sm:px-8 lg:px-0 lg:pt-20";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl lg:flex lg:px-8">
      <SideNav />
      <main id="main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <Hero />
        <TechMarquee />

        <section id="trace" className={sec}>
          <ScrambleTitle n="01" label="Agent trace">Puffle Hub, replayed</ScrambleTitle>
          <Reveal>
            <p className="mb-6 max-w-xl text-muted">
              A gamified AI office, inspired by a childhood game. Claude Code orchestrates, Grok reviews code, and Codex
              works as a specialized agent. Press play — or click a creature — to watch a task move through the hub.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <AgentTrace />
          </Reveal>
        </section>

        <section id="projects" className={sec}>
          <ScrambleTitle n="02" label="Case studies">Projects</ScrambleTitle>
          <Projects />
        </section>

        <section id="experience" className={sec}>
          <ScrambleTitle n="03" label="Experience">Experience</ScrambleTitle>
          <Experience />
        </section>

        <section id="about" className={sec}>
          <ScrambleTitle n="04" label="Personnel file">About</ScrambleTitle>
          <PersonnelFile />
        </section>

        <section id="contact" className={`${sec} pb-14 lg:pb-20`}>
          <ScrambleTitle n="05" label="Contact">Contact</ScrambleTitle>
          <Contact />
        </section>

        <footer className="border-t border-line px-4 pb-24 pt-10 font-mono text-xs text-muted sm:px-8 sm:pb-10 lg:px-0">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a className="inline-flex min-h-10 min-w-10 items-center hover:text-accent" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="inline-flex min-h-10 min-w-10 items-center hover:text-accent" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="inline-flex min-h-10 min-w-10 items-center hover:text-accent" href={profile.cv}>CV</a></li>
            <li className="flex min-h-10 items-center">{EMAIL}</li>
          </ul>
          <p className="mt-6">
            © {new Date().getFullYear()} {profile.name} · Built with <span className="text-accent">Claude Code</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
