"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { whenSettled } from "@/motion/settle";
import { useMotion } from "@/motion/store";

const HeroEnhancer = dynamic(() => import("./hero-enhancer"), { ssr: false });

export function HeroMotion() {
  const tier = useMotion((s) => s.tier);
  const settled = useMotion((s) => s.settled);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (!hero) return;
    if (document.documentElement.dataset.booted === "1") hero.classList.add("hero-enter");
    const cancel = whenSettled(() => hero.classList.add("is-settled"));
    return cancel;
  }, []);

  if (!settled || !tier || tier === "static") return null;
  return <HeroEnhancer tier={tier} />;
}
