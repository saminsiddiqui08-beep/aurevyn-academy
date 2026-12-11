"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText } from "./gsap";
import type { MotionTier } from "./tier";
import { isTouch } from "./store";

function sectionTones(root: HTMLElement) {
  const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-tone-layer]"));
  if (layers.length !== 2) return;
  let front = 0;
  let current = "";
  const show = (tone: string) => {
    if (tone === current) return;
    current = tone;
    const next = layers[1 - front]!;
    const prev = layers[front]!;
    next.dataset.toneLayer = tone;
    gsap.to(next, { opacity: 1, duration: 0.7, ease: "calm", overwrite: true });
    gsap.to(prev, { opacity: 0, duration: 0.7, ease: "calm", overwrite: true });
    front = 1 - front;
  };
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("main [data-section-tone], footer[data-section-tone]"),
  );
  if (!sections.length) return;
  show(sections[0]!.dataset.sectionTone ?? "chalk");
  for (const section of sections) {
    ScrollTrigger.create({
      trigger: section,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => {
        if (self.isActive) show(section.dataset.sectionTone ?? "chalk");
      },
    });
  }
  document.documentElement.classList.add("tones-on");
}

function magnetic() {
  if (isTouch()) return () => {};
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
  const cleanups = items.map((item) => {
    const toX = gsap.quickTo(item, "x", { duration: 0.4, ease: "reveal" });
    const toY = gsap.quickTo(item, "y", { duration: 0.4, ease: "reveal" });
    const move = (e: PointerEvent) => {
      const r = item.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      toX(gsap.utils.clamp(-6, 6, dx * 6));
      toY(gsap.utils.clamp(-6, 6, dy * 6));
    };
    const leave = () => {
      toX(0);
      toY(0);
    };
    item.addEventListener("pointermove", move);
    item.addEventListener("pointerleave", leave);
    return () => {
      item.removeEventListener("pointermove", move);
      item.removeEventListener("pointerleave", leave);
      gsap.set(item, { clearProps: "x,y" });
    };
  });
  return () => cleanups.forEach((fn) => fn());
}

function footerWordmark() {
  const mark = document.querySelector<HTMLElement>("[data-footer-wordmark]");
  if (!mark) return;
  const letters = mark.querySelectorAll(".wordmark-letter");
  const line = mark.querySelector("[data-draw-line]");
  const tl = gsap.timeline({ paused: true });
  tl.from(letters, { yPercent: 105, duration: 1.1, stagger: 0.07, ease: "reveal" });
  if (line)
    tl.fromTo(line, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1.6, ease: "draw" }, 0.2);
  ScrollTrigger.create({ trigger: mark, start: "top 92%", once: true, onEnter: () => tl.play() });
}

function splitHeadings() {
  const headings = Array.from(document.querySelectorAll<HTMLElement>("main [data-split]"));
  for (const heading of headings) {
    const split = SplitText.create(heading, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
    });
    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.1,
      stagger: 0.07,
      ease: "reveal",
      scrollTrigger: { trigger: heading, start: "top 85%", once: true },
    });
  }
}

function pageSweep(root: HTMLElement) {
  const line = root.querySelector<SVGPathElement>("[data-sweep-line]");
  if (!line) return;
  gsap.fromTo(
    line,
    { drawSVG: "0% 0%", opacity: 1 },
    {
      keyframes: [
        { drawSVG: "0% 60%", duration: 0.22, ease: "draw" },
        { drawSVG: "100% 100%", duration: 0.2, ease: "draw" },
      ],
      onComplete: () => gsap.set(line, { opacity: 0 }),
    },
  );
}

let lastPath: string | null = null;

export default function SiteEnhancer({ pathname, tier }: { pathname: string; tier: MotionTier }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;
      const offMagnetic = magnetic();
      sectionTones(root.current);
      footerWordmark();
      if (tier === "full") splitHeadings();
      if (lastPath !== null && lastPath !== pathname) pageSweep(root.current);
      lastPath = pathname;
      const refresh = () => ScrollTrigger.refresh();
      const ro = new ResizeObserver(() => {
        clearTimeout((ro as unknown as { t?: number }).t);
        (ro as unknown as { t?: number }).t = window.setTimeout(refresh, 200);
      });
      ro.observe(document.body);
      return () => {
        offMagnetic();
        ro.disconnect();
        document.documentElement.classList.remove("tones-on");
      };
    },
    { scope: root, dependencies: [pathname, tier], revertOnUpdate: true },
  );

  return (
    <div ref={root} aria-hidden>
      <div className="tone-layers pointer-events-none fixed inset-0 -z-10">
        <div data-tone-layer="chalk" className="tone-layer absolute inset-0 opacity-100" />
        <div data-tone-layer="chalk" className="tone-layer absolute inset-0 opacity-0" />
      </div>
      <svg
        className="page-sweep pointer-events-none fixed inset-0 z-[90] size-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          data-sweep-line
          d="M-20 420 C 200 300 380 520 560 360 S 860 160 1020 240"
          stroke="var(--teal)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          opacity="0"
        />
      </svg>
    </div>
  );
}
