"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/motion/gsap";
import { useMode } from "@/stores/mode";
import { isTouch } from "@/motion/store";
import { DPR_CAP } from "@/motion/tokens";
import type { MotionTier } from "@/motion/tier";
import { ContourField } from "./contour-field";
import { LightLayer } from "./light-layer";

function focalOf(img: HTMLImageElement): [number, number] {
  const portrait = window.matchMedia("(orientation: portrait)").matches;
  const raw = img.style.getPropertyValue(portrait ? "--focal-tall" : "--focal-wide") || "50% 50%";
  const [x, y] = raw.split(" ").map((v) => parseFloat(v) / 100);
  return [x ?? 0.5, y ?? 0.5];
}

function sceneImage(hero: HTMLElement, mode: string) {
  return hero.querySelector<HTMLImageElement>(`[data-scene="${mode}"] img`);
}

export default function HeroEnhancer({ tier }: { tier: MotionTier }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const stage = hero?.querySelector<HTMLElement>("[data-hero-stage]");
      if (!hero || !stage) return;
      const touch = isTouch();
      const dprCap = touch ? DPR_CAP.touch : DPR_CAP.desktop;
      const contourCanvas = stage.querySelector<HTMLCanvasElement>("[data-hero-contours]");
      const lightCanvas = stage.querySelector<HTMLCanvasElement>("[data-hero-light]");
      const title = stage.querySelector<HTMLElement>("#hero-title");
      const jali = stage.querySelector<HTMLElement>('[data-depth="jali"]');
      const leaves = stage.querySelector<HTMLElement>('[data-depth="leaves"]');
      const scenes = stage.querySelector<HTMLElement>("[data-hero-scenes]");
      const content = stage.querySelector<HTMLElement>("[data-hero-content]");
      const dim = stage.querySelector<HTMLElement>("[data-hero-dim]");
      const scrim = stage.querySelector<HTMLElement>(".hero-scrim");
      const startMode = document.documentElement.dataset.mode === "evening" ? 1 : 0;

      let field: ContourField | null = null;
      let light: LightLayer | null = null;
      if (tier === "full" && contourCanvas && lightCanvas) {
        try {
          field = new ContourField(contourCanvas, dprCap);
          field.evening = startMode;
          gsap.to(contourCanvas, { opacity: 1, duration: 1.4, ease: "calm" });
        } catch {
          field = null;
        }
        light = new LightLayer(lightCanvas, dprCap, touch ? 18 : 40);
        light.evening = startMode;
        gsap.to(lightCanvas, { opacity: 0.85, duration: 1.4, ease: "calm" });
      }

      const updateFade = () => {
        if (field && title)
          field.setFade(title.getBoundingClientRect(), stage.getBoundingClientRect());
      };
      updateFade();

      let visible = true;
      let raf = 0;
      let last = performance.now();
      const start = last;
      const loop = (now: number) => {
        raf = 0;
        if (!visible || document.hidden) return;
        const t = (now - start) / 1000;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        field?.render(t);
        light?.render(t, dt * 3);
        raf = requestAnimationFrame(loop);
      };
      const kick = () => {
        if (!raf && visible && !document.hidden && (field || light)) {
          last = performance.now();
          raf = requestAnimationFrame(loop);
        }
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = !!entry?.isIntersecting;
        kick();
      });
      io.observe(stage);
      document.addEventListener("visibilitychange", kick);

      const onResize = () => {
        field?.resize();
        light?.resize();
        updateFade();
      };
      window.addEventListener("resize", onResize);

      const parallax = !touch && window.matchMedia("(min-width: 1024px)").matches;
      const jx = jali ? gsap.quickTo(jali, "x", { duration: 0.9, ease: "reveal" }) : null;
      const jy = jali ? gsap.quickTo(jali, "y", { duration: 0.9, ease: "reveal" }) : null;
      const lx = leaves ? gsap.quickTo(leaves, "x", { duration: 1.1, ease: "reveal" }) : null;
      const ly = leaves ? gsap.quickTo(leaves, "y", { duration: 1.1, ease: "reveal" }) : null;

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const rect = stage.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        field?.setPointer(x, y, true);
        if (light) light.pointer = { x, y, active: true };
        if (parallax) {
          const nx = x / rect.width - 0.5;
          const ny = y / rect.height - 0.5;
          jx?.(-nx * 28);
          jy?.(-ny * 28);
          lx?.(nx * 20);
          ly?.(ny * 20);
        }
      };
      const onLeave = () => {
        field?.setPointer(-9999, -9999, false);
        if (light) light.pointer = { ...light.pointer, active: false };
        jx?.(0);
        jy?.(0);
        lx?.(0);
        ly?.(0);
      };
      const onDown = (e: PointerEvent) => {
        if (e.pointerType === "mouse" || !field) return;
        const rect = stage.getBoundingClientRect();
        field.rippleAt(
          e.clientX - rect.left,
          e.clientY - rect.top,
          (performance.now() - start) / 1000,
        );
      };
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
      stage.addEventListener("pointerdown", onDown, { passive: true });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        hero.classList.add("dive-on");
        ScrollTrigger.refresh();
        const fadeOut = [scenes, scrim, contourCanvas, lightCanvas, leaves].filter(
          Boolean,
        ) as HTMLElement[];
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              stage.style.pointerEvents = self.progress > 0.8 ? "none" : "";
              const passed = self.progress > 0.68;
              if (passed !== document.documentElement.classList.contains("hero-passed")) {
                document.documentElement.classList.toggle("hero-passed", passed);
                window.dispatchEvent(new Event("aurevyn:header"));
              }
            },
          },
        });
        if (content) tl.to(content, { opacity: 0, y: -90, duration: 0.35 }, 0);
        if (scenes) tl.to(scenes, { scale: 1.25, duration: 0.85 }, 0);
        if (dim) tl.to(dim, { opacity: 0.3, duration: 0.4 }, 0.1);
        if (jali) tl.to(jali, { scale: 3.2, duration: 1, transformOrigin: "0% 100%" }, 0);
        if (leaves) tl.to(leaves, { scale: 1.6, yPercent: -18, xPercent: 12, duration: 0.8 }, 0);
        if (contourCanvas) tl.to(contourCanvas, { scale: 1.5, duration: 0.8 }, 0);
        if (field) tl.to(field, { stretch: 1, duration: 0.8 }, 0);
        tl.to([...fadeOut, dim].filter(Boolean), { opacity: 0, duration: 0.3 }, 0.55);
        tl.to(stage, { backgroundColor: "rgba(15, 27, 45, 0)", duration: 0.3 }, 0.55);
        if (jali) tl.to(jali, { opacity: 0, duration: 0.15 }, 0.85);
        return () => {
          document.documentElement.classList.remove("hero-passed");
          hero.classList.remove("dive-on");
          stage.style.pointerEvents = "";
        };
      });
      mm.add("(max-width: 1023px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.4 },
        });
        if (scenes) tl.to(scenes, { yPercent: 14, duration: 1 }, 0);
        if (jali)
          tl.to(jali, { yPercent: -10, scale: 1.25, transformOrigin: "0% 100%", duration: 1 }, 0);
        if (leaves) tl.to(leaves, { yPercent: -35, duration: 1 }, 0);
        if (content) tl.to(content, { yPercent: -8, duration: 1 }, 0);
      });

      let wipeTween: gsap.core.Tween | null = null;
      const unsubscribe = useMode.subscribe((state, prev) => {
        if (state.mode === prev.mode) return;
        const target = state.mode === "evening" ? 1 : 0;
        if (light) gsap.to(light, { evening: target, duration: 1.2, ease: "calm" });
        const oldImg = sceneImage(hero, prev.mode);
        if (field && oldImg && oldImg.complete && oldImg.naturalWidth > 0) {
          try {
            field.setImage(oldImg, focalOf(oldImg));
          } catch {
            return;
          }
          hero.classList.add("is-wiping");
          wipeTween?.kill();
          const state2 = { p: 0 };
          field.setWipe(0);
          field.render((performance.now() - start) / 1000);
          gsap.to(field, { evening: target, duration: 1.2, ease: "calm" });
          wipeTween = gsap.to(state2, {
            p: 1,
            duration: 1.2,
            ease: "draw",
            onUpdate: () => field?.setWipe(state2.p),
            onComplete: () => {
              field?.setWipe(-1);
              hero.classList.remove("is-wiping");
            },
          });
        } else if (field) {
          gsap.to(field, { evening: target, duration: 1.2, ease: "calm" });
        }
      });

      return () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        unsubscribe();
        mm.revert();
        wipeTween?.kill();
        document.removeEventListener("visibilitychange", kick);
        window.removeEventListener("resize", onResize);
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerleave", onLeave);
        stage.removeEventListener("pointerdown", onDown);
        field?.dispose();
        hero.classList.remove("is-wiping");
      };
    },
    { scope, dependencies: [tier] },
  );

  return <div ref={scope} hidden />;
}
