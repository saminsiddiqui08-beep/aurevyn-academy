type Bundle = typeof import("@/motion/gsap");

let bundle: Promise<Bundle> | null = null;
function load() {
  if (!bundle) bundle = import("@/motion/gsap");
  return bundle;
}

function fullMotion() {
  return document.documentElement.dataset.tier === "full";
}

export function openSpaceDetail(detail: HTMLElement | null, card: HTMLElement | null) {
  if (!detail) return;
  const media = detail.querySelector<HTMLElement>("[data-detail-media]");
  const body = detail.querySelector<HTMLElement>("[data-detail-body]");
  const cardMedia = card?.querySelector<HTMLElement>("[data-space-media]");
  if (!fullMotion() || !media || !cardMedia) {
    detail.classList.add("is-entering");
    requestAnimationFrame(() => detail.classList.remove("is-entering"));
    return;
  }
  detail.style.opacity = "0";
  load().then(({ gsap, Flip }) => {
    detail.style.opacity = "";
    Flip.fit(media, Flip.getState(cardMedia), { scale: true });
    gsap.to(media, {
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      duration: 0.7,
      ease: "reveal",
      clearProps: "transform,transformOrigin",
    });
    if (body)
      gsap.from(body.children, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        delay: 0.15,
        ease: "reveal",
      });
    const notes = detail.querySelectorAll(".detail-note");
    gsap.from(notes, {
      x: -12,
      opacity: 0,
      duration: 0.5,
      stagger: 0.06,
      delay: 0.35,
      ease: "reveal",
    });
  });
}

export function closeSpaceDetail(
  detail: HTMLElement | null,
  card: HTMLElement | null,
  done: () => void,
) {
  if (!detail) return done();
  const media = detail.querySelector<HTMLElement>("[data-detail-media]");
  const cardMedia = card?.querySelector<HTMLElement>("[data-space-media]");
  if (!fullMotion() || !media || !cardMedia) {
    detail.classList.add("is-leaving");
    window.setTimeout(done, 260);
    return;
  }
  load().then(({ gsap, Flip }) => {
    const body = detail.querySelector<HTMLElement>("[data-detail-body]");
    if (body) gsap.to(body, { opacity: 0, duration: 0.2 });
    const tween = Flip.fit(media, Flip.getState(cardMedia), {
      scale: true,
      duration: 0.55,
      ease: "calm",
    }) as gsap.core.Tween | null;
    gsap.to(detail, { backgroundColor: "transparent", duration: 0.3 });
    if (tween) tween.eventCallback("onComplete", done);
    else done();
  });
}
