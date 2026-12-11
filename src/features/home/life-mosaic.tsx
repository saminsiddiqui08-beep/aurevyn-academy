import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { t } from "@/i18n/en";

const TILES = [
  {
    name: "music-ensemble",
    label: "Music ensemble",
    cls: "col-span-12 sm:col-span-7 aspect-[4/3] sm:aspect-auto sm:row-span-2",
  },
  {
    name: "cricket-nets",
    label: "Cricket nets",
    cls: "col-span-6 sm:col-span-5 aspect-square sm:aspect-[5/4]",
  },
  {
    name: "debate-society",
    label: "Debate society",
    cls: "col-span-6 sm:col-span-5 aspect-square sm:aspect-[5/4]",
  },
  {
    name: "pohela-boishakh",
    label: "Pohela Boishakh",
    cls: "col-span-12 sm:col-span-4 aspect-[4/3]",
  },
  {
    name: "robotics-club",
    label: "Robotics club",
    cls: "col-span-6 sm:col-span-4 aspect-[4/5] sm:aspect-[4/3]",
  },
  {
    name: "tree-planting",
    label: "Planting the lane",
    cls: "col-span-6 sm:col-span-4 aspect-[4/5] sm:aspect-[4/3]",
  },
];

export function LifeMosaic() {
  const l = t.home.life;
  return (
    <section
      data-cv
      data-section-tone="chalk"
      aria-labelledby="life-title"
      className="relative bg-surface py-24 lg:py-36"
    >
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow tone="teal">{l.eyebrow}</Eyebrow>
            <h2 id="life-title" className="display mt-5 max-w-3xl text-display-lg">
              {l.title}
            </h2>
            <p className="mt-5 max-w-xl text-lead text-muted">{l.text}</p>
          </div>
          <Link href="/student-life" className="btn btn-secondary self-start lg:self-end">
            <span className="btn-label">{l.link}</span>
            <ArrowRight aria-hidden className="btn-arrow size-4" />
          </Link>
        </div>
        <ul className="mt-14 grid grid-cols-12 gap-3 sm:gap-4">
          {TILES.map((tile) => (
            <li
              key={tile.name}
              className={`card-lift group relative overflow-hidden rounded-[22px] ${tile.cls}`}
              data-reveal
            >
              <Photo
                name={tile.name}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="!absolute inset-0"
                imgClassName="card-img"
              />
              <span className="eyebrow absolute bottom-3 left-3 rounded-full bg-ink/60 px-3 py-1.5 text-chalk backdrop-blur-md">
                {tile.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
