"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import StudeoDesk from "./StudeoDesk";
import { Stagger, StaggerItem } from "./Reveal";

const loadModal = () => import("./CaseModal");
const CaseModal = dynamic(loadModal, { ssr: false });

export default function Projects() {
  const [sel, setSel] = useState<string | null>(null);
  const close = useCallback(() => setSel(null), []);
  const idx = projects.findIndex((p) => p.id === sel);
  return (
    <LayoutGroup>
      <Stagger className="grid gap-5">
        {projects.map((p, i) => (
          <StaggerItem key={p.id} id={`project-${p.id}`}>
            <ProjectCard p={p} index={i} onOpen={() => setSel(p.id)} onPreload={loadModal} />
            {p.id === "studeo-mcp" && (
              <div className="mt-4">
                <StudeoDesk />
              </div>
            )}
          </StaggerItem>
        ))}
      </Stagger>
      <AnimatePresence>
        {sel && idx >= 0 && <CaseModal key={sel} p={projects[idx]} index={idx} onClose={close} />}
      </AnimatePresence>
    </LayoutGroup>
  );
}
