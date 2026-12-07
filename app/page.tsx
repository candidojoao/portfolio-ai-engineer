import TopNav from "@/components/TopNav";
import Projects from "@/components/Projects";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import PersonnelFile from "@/components/PersonnelFile";
import Contact from "@/components/Contact";
import { ScrambleTitle } from "@/components/Scramble";
import { EMAIL, profile } from "@/lib/data";

const sec = "relative px-4 pt-14 sm:px-8 lg:px-0 lg:pt-16";

export default function Home() {
  return (
    <>
      <TopNav />
      <main id="main" tabIndex={-1} className="min-w-0 outline-none">
        <Hero />
        <div className="mx-auto max-w-[1360px] lg:px-10">

          <section id="projects" className={`${sec} lg:flex lg:h-[calc(100svh-4rem)] lg:flex-col lg:pt-10`}>
            <ScrambleTitle n="01" label="Selected work" className="mb-4 lg:mb-5">Projects</ScrambleTitle>
            <div className="min-h-0 lg:flex-1">
              <Projects />
            </div>
          </section>

          <section id="experience" className={sec}>
            <ScrambleTitle n="02" label="Experience">Experience</ScrambleTitle>
            <Experience />
          </section>

          <section id="about" className={sec}>
            <ScrambleTitle n="03" label="Personnel file">About</ScrambleTitle>
            <PersonnelFile />
          </section>

          <section id="contact" className={`${sec} pb-12 lg:pb-16`}>
            <ScrambleTitle n="04" label="Contact">Contact</ScrambleTitle>
            <Contact />
          </section>

          <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line px-4 pb-24 pt-6 font-mono text-xs text-muted sm:px-8 sm:pb-8 lg:px-0">
            <p>
              © {new Date().getFullYear()} {profile.name} · Built with <span className="text-accent">Claude Code</span>
            </p>
            <ul className="flex flex-wrap gap-x-6">
              <li><a className="inline-flex min-h-10 min-w-10 items-center hover:text-accent" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a className="inline-flex min-h-10 min-w-10 items-center hover:text-accent" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a className="inline-flex min-h-10 min-w-10 items-center hover:text-accent" href={profile.cv}>CV</a></li>
              <li className="flex min-h-10 items-center">{EMAIL}</li>
            </ul>
          </footer>
        </div>
      </main>
    </>
  );
}
