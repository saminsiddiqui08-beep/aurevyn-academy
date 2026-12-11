export function whenSettled(callback: () => void, timeout = 2500): () => void {
  let done = false;
  let idleId: number | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const run = () => {
    if (done) return;
    done = true;
    callback();
  };
  const afterLoad = () => {
    if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(run, { timeout });
    else timer = setTimeout(run, 200);
  };
  const onInteract = () => run();
  if (document.readyState === "complete") afterLoad();
  else window.addEventListener("load", afterLoad, { once: true });
  window.addEventListener("pointerdown", onInteract, { once: true, passive: true });
  window.addEventListener("keydown", onInteract, { once: true });
  return () => {
    done = true;
    window.removeEventListener("load", afterLoad);
    window.removeEventListener("pointerdown", onInteract);
    window.removeEventListener("keydown", onInteract);
    if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
    if (timer) clearTimeout(timer);
  };
}
