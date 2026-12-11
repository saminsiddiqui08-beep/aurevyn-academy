"use client";

import dynamic from "next/dynamic";
import { useMotion } from "@/motion/store";

const PathwayEnhancer = dynamic(() => import("./pathway-enhancer"), { ssr: false });

export function PathwayMotion() {
  const tier = useMotion((s) => s.tier);
  const settled = useMotion((s) => s.settled);
  if (!settled || !tier || tier === "static") return null;
  return <PathwayEnhancer />;
}
