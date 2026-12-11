import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { STAGES } from "@/domain/stages";
import type { LearningStage } from "@/domain/schemas";
import { PathwayMotion } from "./pathway-motion";
import { PATH_D } from "./pathway-shape";
import { t } from "@/i18n/en";

export function Pathway({ stages }: { stages: LearningStage[] }) {
  const p = t.home.pathway;
  return (
    <section
      id="pathway"
      data-section-tone="sand"
      data-tone="sand"
      aria-labelledby="pathway-title"
      className="pathway relative"
    >
      <div className="wrap pt-24 pb-10 lg:pt-32">
        <Eyebrow tone="teal">{p.eyebrow}</Eyebrow>
        <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="pathway-title" className="display text-display-lg">
            {p.title}
          </h2>
          <p className="max-w-md text-lead text-muted lg:justify-self-end">{p.intro}</p>
        </div>
      </div>
      <div data-pathway-track className="pathway-track relative">
        <div data-pathway-stage className="pathway-stage">
          <div className="wrap relative lg:pt-[170px]">
            <svg
              aria-hidden
              data-pathway-svg
              className="pathway-svg pointer-events-none absolute inset-x-0 top-0 hidden h-[170px] w-full lg:block"
              viewBox="0 0 1800 300"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d={PATH_D}
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                strokeDasharray="3 6"
              />
              <path
                data-pathway-line
                d={PATH_D}
                stroke="var(--teal)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
            <span
              aria-hidden
              data-pathway-node
              className="pathway-node pointer-events-none absolute top-0 left-0 z-10 hidden size-4 rounded-full bg-teal opacity-0 ring-4 ring-[color-mix(in_oklab,var(--teal)_25%,transparent)] lg:block"
            />
            <span
              aria-hidden
              className="pathway-vline absolute top-2 bottom-24 left-[calc(clamp(1.25rem,4vw,3.5rem)+7px)] w-px bg-teal/40 lg:hidden"
            />
            <ol className="relative grid gap-12 pb-24 lg:grid-cols-4 lg:gap-8 lg:pb-32">
              {stages.map((stage, index) => {
                const summary = STAGES[index]!;
                return (
                  <li
                    key={stage.id}
                    data-station={index}
                    className="pathway-station relative pl-10 lg:pl-0"
                  >
                    <span
                      aria-hidden
                      className="absolute top-1 left-0 size-4 rounded-full border-2 border-teal bg-surface lg:hidden"
                    />
                    <Link
                      href={`/learning/${stage.slug}`}
                      className="card-lift group block rounded-[24px]"
                    >
                      <p className="eyebrow text-muted">
                        STAGE {summary.number} / {stage.name.toUpperCase()}
                      </p>
                      <Photo
                        name={stage.image}
                        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 60vw, 90vw"
                        frame="arch"
                        className="station-photo mt-4 aspect-[3/4] w-full max-w-[22rem]"
                        imgClassName="card-img"
                      />
                      <h3 className="station-text display mt-5 text-[2.1rem] leading-none">
                        {stage.name}
                      </h3>
                      <p className="eyebrow mt-2 text-teal-text">
                        {stage.ages} · {stage.gradeRange}
                      </p>
                      <p className="station-text mt-3 max-w-xs text-muted">{stage.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-2 font-medium">
                        {p.open} {stage.name}
                        <ArrowRight aria-hidden className="card-arrow size-4" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
      <PathwayMotion />
    </section>
  );
}
