import { techStack } from "@/lib/data";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="marquee-row flex shrink-0 items-center gap-x-8 pr-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
      {techStack.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap">
          {t}
          <span aria-hidden className="h-1 w-1 bg-accent" />
        </li>
      ))}
    </ul>
  );
}

/** Thin infinite strip; pauses on hover, static + wrapped under reduced motion. */
export default function TechMarquee() {
  return (
    <div
      aria-label="Tech stack"
      className="marquee group overflow-hidden border-y border-line py-3 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]"
    >
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
