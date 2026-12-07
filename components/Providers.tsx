"use client";

import dynamic from "next/dynamic";
import { LazyMotion, MotionConfig } from "framer-motion";
import SmoothScroll from "./SmoothScroll";
import ScrollProgress from "./ScrollProgress";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
const ContactPeek = dynamic(() => import("./ContactPeek"), { ssr: false });
const Cursor = dynamic(() => import("./Cursor"), { ssr: false });
const loadFeatures = () => import("./features").then((m) => m.default);

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <ScrollProgress />
        <Cursor />
        {children}
        <ContactPeek />
        <CommandPalette />
      </MotionConfig>
    </LazyMotion>
  );
}
