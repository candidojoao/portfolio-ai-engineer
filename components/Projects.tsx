"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import ProjectTile, { Tile, TileFoot, TileHead } from "./ProjectTile";
import AgentTrace from "./AgentTrace";
import StudeoDesk from "./StudeoDesk";
import { Stagger, StaggerItem } from "./Reveal";

const loadModal = () => import("./CaseModal");
const CaseModal = dynamic(loadModal, { ssr: false });

const cell = "flex *:min-w-0 *:flex-1";

function Pipeline() {
  const Box = ({ children }: { children: React.ReactNode }) => (
    <li className="border border-line bg-bg/60 px-2.5 py-1.5 text-fg/90">{children}</li>
  );
  const Arrow = () => (
    <li aria-hidden className="text-accent">
      <span className="xl:hidden">→</span>
      <span className="hidden text-center xl:block">↓</span>
    </li>
  );
  return (
    <ol
      aria-label="Pipeline"
      className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted xl:flex-col xl:items-stretch xl:gap-1"
    >
      <Box>YouTube · Twitch · TikTok Shop chat</Box>
      <Arrow />
      <Box>AI analysis</Box>
      <Arrow />
      <Box>dashboard / CRM</Box>
    </ol>
  );
}

export default function Projects() {
  const [sel, setSel] = useState<string | null>(null);
  const close = useCallback(() => setSel(null), []);
  const idx = projects.findIndex((p) => p.id === sel);
  const at = (id: string) => {
    const i = projects.findIndex((p) => p.id === id);
    return { p: projects[i], i, open: () => setSel(id) };
  };
  const hub = at("puffle-hub");
  const pe = at("3dpe");
  const iris = at("iris");
  const studeo = at("studeo-mcp");
  const live = at("live-analysis");

  return (
    <>
      <Stagger className="grid gap-4 lg:grid-cols-12">
        <StaggerItem className={`${cell} lg:col-span-7 lg:row-span-2`}>
          <Tile id={`project-${hub.p.id}`} tilt={false} className="flex flex-col">
            <AgentTrace
              head={
                <div className="p-5 pb-4">
                  <TileHead p={hub.p} index={hub.i} onOpen={hub.open} onPreload={loadModal} />
                </div>
              }
              foot={
                <div className="mt-auto flex flex-col px-5 pb-5">
                  <TileFoot p={hub.p} onOpen={hub.open} onPreload={loadModal} />
                </div>
              }
            />
          </Tile>
        </StaggerItem>

        <StaggerItem className={`${cell} lg:col-span-5`}>
          <ProjectTile p={pe.p} index={pe.i} onOpen={pe.open} onPreload={loadModal} />
        </StaggerItem>
        <StaggerItem className={`${cell} lg:col-span-5`}>
          <ProjectTile p={iris.p} index={iris.i} onOpen={iris.open} onPreload={loadModal} />
        </StaggerItem>

        <StaggerItem className={`${cell} lg:col-span-12 xl:col-span-9`}>
          <Tile id={`project-${studeo.p.id}`} tilt={false} className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div className="flex flex-col p-5">
              <TileHead p={studeo.p} index={studeo.i} onOpen={studeo.open} onPreload={loadModal} />
              <TileFoot p={studeo.p} onOpen={studeo.open} onPreload={loadModal} />
            </div>
            <div className="flex items-center border-t border-line p-4 lg:border-l lg:border-t-0">
              <div className="w-full">
                <StudeoDesk />
              </div>
            </div>
          </Tile>
        </StaggerItem>
        <StaggerItem className={`${cell} lg:col-span-12 xl:col-span-3`}>
          <ProjectTile p={live.p} index={live.i} onOpen={live.open} onPreload={loadModal}>
            <Pipeline />
          </ProjectTile>
        </StaggerItem>
      </Stagger>
      <AnimatePresence>
        {sel && idx >= 0 && <CaseModal key={sel} p={projects[idx]} index={idx} onClose={close} />}
      </AnimatePresence>
    </>
  );
}
