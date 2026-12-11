"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { image } from "@/data/images";
import { useFocusTrap } from "@/components/ui/use-focus-trap";
import { t } from "@/i18n/en";
import { openSpaceDetail, closeSpaceDetail } from "./field-guide-motion";

export type Space = (typeof t.pages.campus.spaces)[number];

export function FieldGuide({
  spaces = t.pages.campus.spaces,
  idPrefix = "guide",
}: {
  spaces?: readonly Space[];
  idPrefix?: string;
}) {
  const c = t.pages.campus;
  const railRef = useRef<HTMLUListElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const active = spaces.find((s) => s.id === openId) ?? null;

  const close = useCallback(() => {
    const card = triggerRef.current?.closest<HTMLElement>("[data-space-card]") ?? null;
    closeSpaceDetail(detailRef.current, card, () => {
      setOpenId(null);
      requestAnimationFrame(() => triggerRef.current?.focus());
    });
  }, []);
  useFocusTrap(detailRef, !!active, close);

  useEffect(() => {
    const open = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const button = document.querySelector<HTMLButtonElement>(
        `[data-space-open="${idPrefix}-${id}"]`,
      );
      if (button) {
        button.scrollIntoView({ block: "nearest", inline: "center" });
        button.click();
      }
    };
    window.addEventListener("aurevyn:open-space", open);
    return () => window.removeEventListener("aurevyn:open-space", open);
  }, [idPrefix]);

  useEffect(() => {
    if (!active) return;
    const card = triggerRef.current?.closest<HTMLElement>("[data-space-card]") ?? null;
    openSpaceDetail(detailRef.current, card);
    document.documentElement.classList.add("menu-open");
    return () => document.documentElement.classList.remove("menu-open");
  }, [active]);

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setAtStart(rail.scrollLeft < 8);
    setAtEnd(rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateEdges();
    const rail = railRef.current;
    rail?.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      rail?.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = 0;
    let last = 0;
    let velocity = 0;
    let lastTime = 0;
    let frame = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = 0;
      startX = e.clientX;
      last = e.clientX;
      lastTime = performance.now();
      startLeft = rail.scrollLeft;
      velocity = 0;
      cancelAnimationFrame(frame);
      rail.classList.add("is-dragging");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      rail.scrollLeft = startLeft - dx;
      const now = performance.now();
      velocity = (e.clientX - last) / Math.max(1, now - lastTime);
      last = e.clientX;
      lastTime = now;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      let v = velocity * 16;
      const glide = () => {
        if (Math.abs(v) < 0.5) {
          rail.classList.remove("is-dragging");
          return;
        }
        rail.scrollLeft -= v;
        v *= 0.92;
        frame = requestAnimationFrame(glide);
      };
      glide();
    };
    const onClick = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
        moved = 0;
      }
    };
    rail.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    rail.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      rail.removeEventListener("click", onClick, true);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-space-card]");
    rail.scrollBy({ left: direction * ((card?.offsetWidth ?? 320) + 24), behavior: "smooth" });
  };

  return (
    <div className="field-guide">
      <div className="wrap mb-6 flex items-center justify-between gap-4">
        <p className="eyebrow text-muted">{c.concept}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong transition-opacity disabled:opacity-35"
            aria-label={c.previous}
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong transition-opacity disabled:opacity-35"
            aria-label={c.next}
          >
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>
      <ul
        ref={railRef}
        aria-label={c.railLabel}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          }
        }}
        className="field-rail flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,3.5rem)] [scrollbar-width:none] gap-6 overflow-x-auto overscroll-x-contain px-[clamp(1.25rem,4vw,3.5rem)] pb-6"
        data-field-rail
      >
        {spaces.map((space, index) => {
          const img = image(space.image);
          return (
            <li
              key={space.id}
              data-space-card
              className="field-card relative w-[78vw] max-w-[24rem] shrink-0 snap-start sm:w-[44vw] lg:w-[26vw]"
            >
              <div className="card-lift group">
                <div
                  data-space-media
                  className="relative aspect-[4/5] overflow-hidden rounded-[22px]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 26vw, (min-width: 640px) 44vw, 78vw"
                    placeholder="blur"
                    blurDataURL={img.blur}
                    className="card-img photo-grade object-cover"
                    style={{ objectPosition: img.focal }}
                    draggable={false}
                  />
                  <span className="eyebrow absolute top-4 left-4 rounded-full bg-ink/55 px-3 py-1.5 text-chalk backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")} / {String(spaces.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="eyebrow mt-4 text-teal-text">{space.coords}</p>
                <h3 className="display mt-2 text-[1.9rem] leading-none">{space.name}</h3>
                <p className="mt-2 line-clamp-2 text-muted">{space.text}</p>
                <button
                  type="button"
                  data-space-open={`${idPrefix}-${space.id}`}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setOpenId(space.id);
                  }}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium after:absolute after:inset-0 after:rounded-[22px]"
                >
                  <Plus aria-hidden className="size-4" /> {c.open} {space.name}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {active && (
        <div className="fixed inset-0 z-[70]" role="presentation">
          <div
            aria-hidden
            className="detail-backdrop absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={close}
          />
          <div
            ref={detailRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${idPrefix}-detail-title`}
            data-space-detail
            className="space-detail absolute inset-x-0 bottom-0 mx-auto flex max-h-[92svh] max-w-6xl flex-col overflow-y-auto rounded-t-[28px] bg-surface text-fg md:inset-y-[4svh] md:bottom-auto md:rounded-[28px] lg:flex-row lg:overflow-hidden"
          >
            <div
              data-detail-media
              className="relative aspect-[4/3] shrink-0 overflow-hidden lg:aspect-auto lg:w-[56%]"
            >
              <Image
                src={image(active.image).src}
                alt={image(active.image).alt}
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="photo-grade object-cover"
                style={{ objectPosition: image(active.image).focal }}
              />
              <svg
                aria-hidden
                className="plan-lines pointer-events-none absolute inset-0 size-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M8 88 L 8 70 L 30 70"
                  stroke="#F7F4EE"
                  strokeWidth="0.25"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M92 12 L 92 28 L 70 28"
                  stroke="#F7F4EE"
                  strokeWidth="0.25"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <p className="eyebrow absolute bottom-4 left-4 rounded-full bg-ink/60 px-3 py-1.5 text-chalk backdrop-blur-md">
                {active.coords}
              </p>
            </div>
            <div data-detail-body className="flex flex-1 flex-col p-6 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow text-teal-text">{c.concept}</p>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong"
                  data-autofocus
                >
                  <X aria-hidden className="size-5" />
                  <span className="sr-only">{c.close}</span>
                </button>
              </div>
              <h3 id={`${idPrefix}-detail-title`} className="display mt-4 text-display-md">
                {active.name}
              </h3>
              <p className="mt-4 text-lead text-muted">{active.text}</p>
              <ul className="mt-8 space-y-0 border-t border-line">
                {active.notes.map((note) => (
                  <li
                    key={note}
                    className="detail-note flex items-center gap-3 border-b border-line py-3.5 font-mono text-[0.8rem] tracking-wide"
                  >
                    <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-teal" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
