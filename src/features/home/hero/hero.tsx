import { HeroScenes } from "./hero-scenes";
import { StageFinder } from "./stage-finder";
import { HeroStrip } from "./hero-strip";
import { HeroDepth } from "./hero-depth";
import { HeroMotion } from "./hero-motion";
import { FirstLight } from "./first-light";
import { ButtonLink } from "@/components/ui/button";
import { t } from "@/i18n/en";

export function Hero() {
  const h = t.hero;
  return (
    <section
      data-hero
      data-section-tone="chalk"
      aria-labelledby="hero-title"
      className="hero relative z-20"
    >
      <div
        data-hero-stage
        className="hero-stage sticky top-0 h-svh min-h-[620px] overflow-hidden bg-ink text-chalk"
        data-header-photo
        data-pause-offscreen
      >
        <HeroScenes />
        <canvas
          data-hero-light
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full opacity-0"
        />
        <canvas
          data-hero-contours
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full opacity-0"
        />
        <div aria-hidden className="hero-scrim pointer-events-none absolute inset-0 z-[4]" />
        <div
          data-hero-dim
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[6] bg-ink opacity-0"
        />
        <HeroDepth />
        <div
          data-hero-content
          className="wrap relative z-10 flex h-full flex-col pt-[calc(var(--header-h)+var(--safe-top)+3.5rem)] pb-[calc(1rem+var(--safe-bottom))] lg:pt-[calc(var(--header-h)+5vh)]"
        >
          <div className="flex flex-1 flex-col justify-center pb-6 lg:justify-center lg:pb-24">
            <p
              className="eyebrow hero-eyebrow [font-size:0.66rem] text-chalk/80 sm:[font-size:0.72rem]"
              data-hero-eyebrow
            >
              {h.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="display hero-title mt-4 text-[15.2vw] leading-[0.86] tracking-[-0.02em] sm:text-[13vw] lg:text-[7.6vw] 3xl:text-[7.2vw]"
            >
              <span className="hero-line block overflow-hidden pb-[0.06em]">
                <span className="hero-line-inner block">{h.lineOne}</span>
              </span>
              <span className="hero-line block overflow-hidden pb-[0.1em]">
                <span className="hero-line-inner block">
                  {h.lineTwoLead}{" "}
                  <span className="gradient-word hero-gradient">{h.lineTwoItalic}</span>
                </span>
              </span>
            </h1>
            <p className="hero-support mt-5 max-w-[34rem] text-[1.02rem] leading-relaxed text-chalk/88 sm:text-lead">
              {h.support}
            </p>
            <div className="hero-actions mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/learning" kind="light">
                {h.discover}
              </ButtonLink>
              <ButtonLink href="/contact#visit" kind="ghost">
                {h.visit}
              </ButtonLink>
            </div>
          </div>
          <StageFinder />
          <HeroStrip />
        </div>
      </div>
      <HeroMotion />
      <FirstLight />
    </section>
  );
}
