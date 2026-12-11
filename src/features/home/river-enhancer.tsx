"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/motion/gsap";

function wave(base: number, phase: number) {
  const points: string[] = ["0% 120%", "100% 120%"];
  for (let x = 100; x >= 0; x -= 5) {
    const y = base + 4 * Math.sin(x * 0.075 + phase) + 2 * Math.sin(x * 0.19 + phase * 1.7);
    points.push(`${x}% ${y.toFixed(2)}%`);
  }
  return `polygon(${points.join(", ")})`;
}

export default function RiverEnhancer() {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const section = document.querySelector<HTMLElement>("#river");
      if (!section) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        section.classList.add("is-enhanced");
        ScrollTrigger.refresh();
        const images = Array.from(section.querySelectorAll<HTMLElement>("[data-river-image]"));
        const chapters = Array.from(section.querySelectorAll<HTMLElement>("[data-river-chapter]"));
        const counter = section.querySelector<HTMLElement>("[data-river-counter]");
        const progress = section.querySelector<SVGPathElement>("[data-river-progress]");
        const jar = section.querySelector<HTMLElement>("[data-river-jar]");
        const dive = section.querySelector<HTMLElement>("[data-river-dive]");
        const label = section.querySelector<HTMLElement>("[data-river-dive-label]");

        if (jar && dive) {
          const state = { r: 9 };
          gsap.to(state, {
            r: 110,
            ease: "power2.in",
            scrollTrigger: { trigger: dive, start: "top 60%", end: "bottom bottom", scrub: 0.4 },
            onUpdate: () => {
              jar.style.clipPath = `circle(${state.r.toFixed(2)}% at 40% 44%)`;
            },
          });
          if (label)
            gsap.to(label, {
              opacity: 0,
              scrollTrigger: { trigger: dive, start: "top top", end: "center top", scrub: true },
            });
        }

        const shows = images.map((image, index) => {
          const state = { base: index === 0 ? -10 : 115, phase: index * 1.3 };
          image.style.clipPath = wave(state.base, state.phase);
          image.classList.toggle("is-current", index === 0);
          return state;
        });

        let current = 0;
        const notes = (index: number) => {
          const lines = images[index]?.querySelectorAll("[data-note-line]");
          if (lines?.length)
            gsap.fromTo(
              lines,
              { drawSVG: "0%" },
              { drawSVG: "100%", duration: 0.9, delay: 0.35, stagger: 0.12, ease: "draw" },
            );
        };
        notes(0);

        const go = (index: number) => {
          if (index === current) return;
          const forward = index > current;
          const from = current;
          current = index;
          images.forEach((image, i) => image.classList.toggle("is-current", i === index));
          if (counter)
            counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
          if (progress)
            gsap.to(progress, {
              strokeDashoffset: 1 - (index + 1) / images.length,
              duration: 0.9,
              ease: "draw",
            });
          if (forward) {
            for (let i = from + 1; i <= index; i += 1) {
              const state = shows[i]!;
              gsap.to(state, {
                base: -10,
                phase: state.phase + 2,
                duration: 1.1,
                ease: "calm",
                overwrite: true,
                onUpdate: () => (images[i]!.style.clipPath = wave(state.base, state.phase)),
              });
            }
          } else {
            for (let i = from; i > index; i -= 1) {
              const state = shows[i]!;
              gsap.to(state, {
                base: 115,
                phase: state.phase - 2,
                duration: 0.9,
                ease: "calm",
                overwrite: true,
                onUpdate: () => (images[i]!.style.clipPath = wave(state.base, state.phase)),
              });
            }
          }
          notes(index);
        };

        chapters.forEach((chapter, index) => {
          ScrollTrigger.create({
            trigger: chapter,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => {
              if (self.isActive) go(index);
            },
          });
        });

        return () => {
          section.classList.remove("is-enhanced");
          images.forEach((image) => {
            image.style.clipPath = "";
            image.classList.remove("is-current");
          });
          if (jar) jar.style.clipPath = "";
        };
      });
    },
    { scope },
  );
  return <div ref={scope} hidden />;
}
