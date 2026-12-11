import type { Metadata } from "next";
import { PageHead } from "@/components/layout/page-head";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button";
import { t } from "@/i18n/en";

const l = t.pages.life;

export const metadata: Metadata = {
  title: "School life",
  description: l.meta,
  openGraph: { images: ["/og/student-life"] },
};

export default function StudentLifePage() {
  return (
    <>
      <PageHead
        layout="full"
        photo="pohela-boishakh"
        eyebrow={l.eyebrow}
        title={l.title}
        italic={l.italic}
        intro={l.intro}
      />
      <section data-section-tone="chalk" className="bg-surface py-24 lg:py-32">
        <div className="wrap space-y-24 lg:space-y-32">
          {l.sections.map((section, index) => {
            const layout = index % 3;
            return (
              <article key={section.id} id={section.id} className="grid-12 items-center gap-y-8">
                <Photo
                  name={section.image}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  frame={layout === 1 ? "arch" : "round"}
                  className={`col-span-12 ${layout === 0 ? "aspect-[16/10] lg:col-span-7" : layout === 1 ? "aspect-[4/5] lg:order-2 lg:col-span-5 lg:col-start-8" : "aspect-[3/2] lg:col-span-6"}`}
                />
                <div
                  className={`col-span-12 ${layout === 0 ? "lg:col-span-4 lg:col-start-9" : layout === 1 ? "lg:order-1 lg:col-span-5 lg:col-start-1" : "lg:col-span-5 lg:col-start-8"}`}
                >
                  <Eyebrow tone="teal">{section.eyebrow}</Eyebrow>
                  <h2 className="display mt-5 text-display-md">{section.title}</h2>
                  <p className="mt-5 text-lead text-muted">{section.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section
        data-section-tone="ink"
        data-tone="ink"
        className="relative isolate overflow-hidden py-24 lg:py-32"
        aria-labelledby="celebrations-title"
      >
        <div aria-hidden className="ink-wash-frame">
          <div className="ink-wash" data-pause-offscreen />
        </div>
        <div className="wrap relative">
          <Eyebrow tone="teal">{l.celebrations.eyebrow}</Eyebrow>
          <h2 id="celebrations-title" className="display mt-5 text-display-lg">
            {l.celebrations.title}
          </h2>
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {l.celebrations.items.map((item) => (
              <li key={item.name} className="border-t border-line pt-6">
                <p lang="bn" className="text-[2.1rem] leading-tight text-[#f0b252]">
                  {item.bangla}
                </p>
                <h3 className="display mt-3 text-[2rem] leading-none">{item.name}</h3>
                <p className="mt-3 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section data-section-tone="sand" data-tone="sand" className="py-24 lg:py-32">
        <div className="wrap grid gap-14 md:grid-cols-2">
          {[l.trips, l.pastoral].map((block, i) => (
            <div key={block.title}>
              <Photo
                name={i === 0 ? "river-field-notes" : "guidance-veranda"}
                sizes="(min-width: 768px) 45vw, 100vw"
                frame="round"
                className="aspect-[3/2]"
              />
              <div className="mt-8">
                <Eyebrow tone="teal">{block.eyebrow}</Eyebrow>
                <h2 className="display mt-5 text-display-sm">{block.title}</h2>
                <p className="mt-4 text-muted">{block.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="wrap mt-20 flex flex-wrap items-center gap-6">
          <p className="display text-[1.8rem]">See the spaces where it happens</p>
          <ButtonLink href="/campus">Open the campus guide</ButtonLink>
        </div>
      </section>
    </>
  );
}
