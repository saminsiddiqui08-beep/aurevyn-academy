"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useMotion } from "./store";
import { detectTier } from "./detect-tier";
import { whenSettled } from "./settle";

const SiteEnhancer = dynamic(() => import("./site-enhancer"), { ssr: false });

function usePauseOffscreen(pathname: string) {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-pause-offscreen]"));
    const visible = new Map<HTMLElement, boolean>();
    const apply = () => {
      for (const item of items)
        item.dataset.active = String(!!visible.get(item) && !document.hidden);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) visible.set(entry.target as HTMLElement, entry.isIntersecting);
      apply();
    });
    items.forEach((item) => observer.observe(item));
    document.addEventListener("visibilitychange", apply);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", apply);
    };
  }, [pathname]);
}

export function SiteMotion() {
  const pathname = usePathname();
  const tier = useMotion((s) => s.tier);
  const settled = useMotion((s) => s.settled);
  usePauseOffscreen(pathname);

  useEffect(() => {
    let alive = true;
    document.documentElement.dataset.booted = "1";
    detectTier().then((value) => {
      if (!alive) return;
      document.documentElement.dataset.tier = value;
      useMotion.getState().setTier(value);
    });
    const cancel = whenSettled(() => useMotion.getState().settle());
    return () => {
      alive = false;
      cancel();
    };
  }, []);

  if (!settled || !tier || tier === "static") return null;
  return <SiteEnhancer pathname={pathname} tier={tier} />;
}
