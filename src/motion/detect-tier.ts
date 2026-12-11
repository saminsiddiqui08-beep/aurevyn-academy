import { pickTier, type MotionTier } from "./tier";

function hasWebgl(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!canvas.getContext("webgl2");
  } catch {
    return false;
  }
}

function sampleFrames(count = 18): Promise<number> {
  return new Promise((resolve) => {
    const times: number[] = [];
    let last = performance.now();
    const tick = (now: number) => {
      times.push(now - last);
      last = now;
      if (times.length < count) requestAnimationFrame(tick);
      else {
        times.sort((a, b) => a - b);
        resolve(times[Math.floor(times.length / 2)] ?? 16);
      }
    };
    requestAnimationFrame(tick);
  });
}

export async function detectTier(): Promise<MotionTier> {
  const forced = (() => {
    try {
      return localStorage.getItem("aurevyn-tier");
    } catch {
      return null;
    }
  })();
  if (forced === "full" || forced === "lite" || forced === "static") return forced;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return "static";
  const frameMs = document.hidden ? undefined : await sampleFrames();
  return pickTier({
    reducedMotion,
    saveData: nav.connection?.saveData,
    deviceMemory: nav.deviceMemory,
    hardwareConcurrency: nav.hardwareConcurrency,
    webgl: hasWebgl(),
    frameMs,
  });
}
