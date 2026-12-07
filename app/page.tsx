import SideNav from "@/components/SideNav";
import Counters from "@/components/Counters";
import AgentTrace from "@/components/AgentTrace";
import ProjectCard from "@/components/ProjectCard";
import OpenPalette from "@/components/OpenPalette";
import { EMAIL, about, profile, projects } from "@/lib/data";

function Title({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 border-y border-line py-3">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{n}</span>
      <h2 className="font-mono text-2xl font-bold uppercase tracking-tight sm:text-3xl">{children}</h2>
    </div>
  );
}

const sec = "border-t border-line px-4 py-16 sm:px-8 lg:px-0 lg:py-24";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-6xl lg:px-8">
      <SideNav />
      <main className="min-w-0 flex-1">
        <section id="top" className="px-4 py-16 sm:px-8 lg:px-0 lg:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
            {profile.location}
          </p>
          <h1 className="mt-4 font-mono text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-mono text-lg text-fg sm:text-xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-xl text-muted">
            <span className="text-fg">&ldquo;{profile.tagline}&rdquo;</span>
          </p>
          <div className="mt-12">
            <Counters />
          </div>
          <div className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
            <a href="#projects" className="border border-accent bg-accent px-4 py-2 font-bold text-bg hover:bg-transparent hover:text-accent">
              See the work
            </a>
            <a href={profile.cv} className="border border-line px-4 py-2 hover:border-accent hover:text-accent">
              CV
            </a>
            <OpenPalette className="lg:hidden" />
          </div>
        </section>

        <section id="trace" className={sec}>
          <Title n="01 / Agent trace">Puffle Hub, replayed</Title>
          <p className="mb-6 max-w-xl text-muted">
            Claude Code, Codex and Grok run as specialized agents and hand work to each other. Press play to watch a
            simulated task move through the hub.
          </p>
          <AgentTrace />
        </section>

        <section id="projects" className={sec}>
          <Title n="02 / Case studies">Projects</Title>
          <div className="grid gap-5">
            {projects.map((p, i) => (
              <div key={p.id} id={`project-${p.id}`}>
                <ProjectCard p={p} index={i} />
              </div>
            ))}
          </div>
        </section>

        <section id="about" className={sec}>
          <Title n="03 / File: about.txt">About</Title>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-fg/90">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="contact" className={sec}>
          <Title n="04 / Contact">Get in touch</Title>
          <p className="font-mono text-lg">
            <span className="text-muted">email </span>
            {EMAIL}
          </p>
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
