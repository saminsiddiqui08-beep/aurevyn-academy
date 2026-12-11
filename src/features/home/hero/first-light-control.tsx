"use client";

import { useEffect } from "react";

export const FIRST_LIGHT_KEY = "aurevyn-first-light";

export function FirstLightControl() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("first-light")) return;
    try {
      sessionStorage.setItem(FIRST_LIGHT_KEY, "1");
    } catch {}
    const veil = document.querySelector<HTMLElement>("[data-first-light]");
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      root.classList.remove("first-light", "first-light-skip");
      root.classList.add("first-light-done");
      cleanup();
    };
    const skip = () => {
      if (finished) return;
      root.classList.add("first-light-skip");
      window.setTimeout(finish, 260);
    };
    const onEnd = (event: AnimationEvent) => {
      if (event.animationName === "fl-lift") finish();
    };
    const events: (keyof WindowEventMap)[] = [
      "keydown",
      "pointerdown",
      "wheel",
      "touchstart",
      "scroll",
    ];
    events.forEach((name) => window.addEventListener(name, skip, { passive: true, once: true }));
    veil?.addEventListener("animationend", onEnd);
    const safety = window.setTimeout(finish, 2400);
    function cleanup() {
      events.forEach((name) => window.removeEventListener(name, skip));
      veil?.removeEventListener("animationend", onEnd);
      window.clearTimeout(safety);
    }
    return cleanup;
  }, []);
  return null;
}
