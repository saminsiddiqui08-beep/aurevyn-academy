"use client";

import dynamic from "next/dynamic";
import { useMotion } from "@/motion/store";

const RiverEnhancer = dynamic(() => import("./river-enhancer"), { ssr: false });

export function RiverMotion() {
  const tier = useMotion((s) => s.tier);
  const settled = useMotion((s) => s.settled);
  if (!settled || !tier || tier === "static") return null;
  return <RiverEnhancer />;
}
