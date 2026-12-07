import SideNav from "@/components/SideNav";
import AgentTrace from "@/components/AgentTrace";
import Projects from "@/components/Projects";
import Hero from "@/components/Hero";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { ScrambleTitle } from "@/components/Scramble";
import { EMAIL, about, profile } from "@/lib/data";

const sec = "border-t border-line px-4 py-16 sm:px-8 lg:px-0 lg:py-24";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl lg:flex lg:px-8">
      <SideNav />
      <main className="min-w-0 flex-1">
        <Hero />

        <section id="trace" className={sec}>
          <ScrambleTitle n="01 / Agent trace">Puffle Hub, replayed</ScrambleTitle>
          <Reveal>
            <p className="mb-6 max-w-xl text-muted">
              Claude Code, Codex and Grok run as specialized agents and hand work to each other. Press play to watch a
              simulated task move through the hub.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <AgentTrace />
          </Reveal>
        </section>

        <section id="projects" className={sec}>
          <ScrambleTitle n="02 / Case studies">Projects</ScrambleTitle>
          <Projects />
        </section>

        <section id="about" className={sec}>
          <ScrambleTitle n="03 / File: about.txt">About</ScrambleTitle>
          <Stagger className="max-w-2xl space-y-4 text-lg leading-relaxed text-fg/90">
            {about.map((p) => (
              <StaggerItem key={p}>
                <p>{p}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section id="contact" className={sec}>
          <ScrambleTitle n="04 / Contact">Get in touch</ScrambleTitle>
          <Reveal>
            <p className="font-mono text-lg">
              <span className="text-muted">email </span>
              {EMAIL}
            </p>
          </Reveal>
        </section>

        <footer className="border-t border-line px-4 py-10 font-mono text-xs text-muted sm:px-8 lg:px-0">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a className="hover:text-accent" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="hover:text-accent" href={profile.cv}>CV</a></li>
            <li>{EMAIL}</li>
          </ul>
          <p className="mt-6">
            © {new Date().getFullYear()} {profile.name} · Built with <span className="text-accent">Claude Code</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
