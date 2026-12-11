import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHead } from "@/components/layout/page-head";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FrameworkDiagram } from "@/features/learning/framework-diagram";
import { seedStages } from "@/data/seed/stages";
import { t } from "@/i18n/en";

const l = t.pages.learning;

export const metadata: Metadata = {
  title: "Learning",
  description: l.meta,
  openGraph: { images: ["/og/learning"] },
};

function Feature({
  eyebrow,
  title,
  text,
  photo,
  flip = false,
}: {
  eyebrow: string;
  title: string;
  text: string;
  photo: string;
  flip?: boolean;
}) {
  return (
    <div className="grid-12 items-center gap-y-8 py-14 lg:py-20">
      <Photo
        name={photo}
        sizes="(min-width: 1024px) 46vw, 100vw"
        frame="round"
        className={`col-span-12 aspect-[4/3] lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}
      />
      <div
        className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
      >
        <Eyebrow tone="teal">{eyebrow}</Eyebrow>
        <h2 className="display mt-5 text-display-md">{title}</h2>
        <p className="mt-5 text-lead text-muted">{text}</p>
      </div>
    </div>
  );
}

export default function LearningPage() {
  return (
    <>
      <PageHead
        eyebrow={l.eyebrow}
        title={l.title}
        italic={l.italic}
        intro={l.intro}
        photo="field-notebook"
      />
      <section
        data-section-tone="ink"
        data-tone="ink"
        className="relative isolate overflow-hidden py-24 lg:py-32"
        aria-labelledby="framework-title"
      >
        <div aria-hidden className="ink-wash-frame">
          <div className="ink-wash" data-pause-offscreen />
        </div>
        <div className="wrap relative">
          <Eyebrow tone="teal">{l.framework.eyebrow}</Eyebrow>
          <h2 id="framework-title" className="display mt-5 text-display-lg">
            The AUREVYN <em className="gradient-word">Framework</em>
          </h2>
          <FrameworkDiagram nodes={l.framework.nodes} />
        </div>
      </section>
      <section data-section-tone="chalk" className="bg-surface py-20">
        <div className="wrap">
          <div className="grid-12 gap-y-8 border-b border-line pb-16">
            <div className="col-span-12 lg:col-span-5">
              <Eyebrow tone="teal">{l.disciplines.eyebrow}</Eyebrow>
              <h2 className="display mt-5 text-display-md">{l.disciplines.title}</h2>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <p className="text-lead text-muted">{l.disciplines.text}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {l.disciplines.list.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line-strong px-4 py-2 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Feature photo="art-studio" {...l.arts} />
          <Feature photo="robotics-club" flip {...l.technology} />
          <Feature photo="guidance-veranda" {...l.wellbeing} />
        </div>
      </section>
      <section data-section-tone="sand" data-tone="sand" className="py-24 lg:py-28">
        <div className="wrap grid gap-12 md:grid-cols-2">
          {[l.assessment, l.support].map((block) => (
            <div key={block.title} className="border-t border-line-strong pt-8">
              <Eyebrow tone="teal">{block.eyebrow}</Eyebrow>
              <h2 className="display mt-5 text-display-sm">{block.title}</h2>
              <p className="mt-4 text-muted">{block.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section
        data-section-tone="chalk"
        className="bg-surface py-24 lg:py-32"
        aria-labelledby="stages-title"
      >
        <div className="wrap">
          <h2 id="stages-title" className="display text-display-lg">
            {l.stagesTitle}
          </h2>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {seedStages.map((stage, index) => (
              <li key={stage.id}>
                <Link href={`/learning/${stage.slug}`} className="card-lift group relative block">
                  <Photo
                    name={stage.image}
                    sizes="(min-width: 1024px) 22vw, 50vw"
                    frame="arch"
                    className="aspect-[3/4]"
                    imgClassName="card-img"
                  />
                  <p className="eyebrow mt-5 text-muted">STAGE 0{index + 1}</p>
                  <h3 className="display mt-2 text-[2rem] leading-none">{stage.name}</h3>
                  <p className="eyebrow mt-2 text-teal-text">
                    {stage.ages} · {stage.gradeRange}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-2 font-medium">
                    Explore <ArrowRight aria-hidden className="card-arrow size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
