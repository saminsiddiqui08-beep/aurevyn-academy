"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/motion/gsap";
import { STATION_PROGRESS } from "./pathway-shape";

const ARCH_HIDDEN = "inset(100% 0% 0% 0% round 999px 999px 18px 18px)";
const ARCH_SHOWN = "inset(0% 0% 0% 0% round 999px 999px 18px 18px)";

export default function PathwayEnhancer() {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const section = document.querySelector<HTMLElement>("#pathway");
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (min-height: 640px)", () => {
        section.classList.add("is-enhanced");
        ScrollTrigger.refresh();
        const track = section.querySelector<HTMLElement>("[data-pathway-track]")!;
        const line = section.querySelector<SVGPathElement>("[data-pathway-line]")!;
        const node = section.querySelector<HTMLElement>("[data-pathway-node]")!;
        const stations = Array.from(section.querySelectorAll<HTMLElement>("[data-station]"));
        gsap.set(line, { drawSVG: "0%" });
        gsap.set(node, { opacity: 1 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
        tl.to(line, { drawSVG: "100%", duration: 1 }, 0);
        tl.to(
          node,
          { duration: 1, motionPath: { path: line, align: line, alignOrigin: [0.5, 0.5] } },
          0,
        );
        stations.forEach((station, index) => {
          const at = STATION_PROGRESS[index] ?? 0;
          const photo = station.querySelector<HTMLElement>(".station-photo");
          const img = photo?.querySelector("img");
          const text = station.querySelectorAll(".station-text");
          gsap.set(station, { opacity: 0.28 });
          if (photo) gsap.set(photo, { clipPath: ARCH_HIDDEN });
          tl.to(station, { opacity: 1, duration: 0.06 }, Math.max(0, at - 0.06));
          if (photo)
            tl.to(
              photo,
              { clipPath: ARCH_SHOWN, duration: 0.1, ease: "power2.out" },
              Math.max(0, at - 0.07),
            );
          if (img)
            tl.fromTo(
              img,
              { scale: 1.25 },
              { scale: 1, duration: 0.14, ease: "power2.out" },
              Math.max(0, at - 0.07),
            );
          if (text.length)
            tl.from(text, { y: 18, opacity: 0, stagger: 0.01, duration: 0.06 }, at - 0.02);
        });
        return () => {
          section.classList.remove("is-enhanced");
        };
      });
    },
    { scope },
  );
  return <div ref={scope} hidden />;
}
