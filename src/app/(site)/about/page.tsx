import type { Metadata } from "next";
import { PageHead } from "@/components/layout/page-head";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button";
import { LiveLeaders } from "@/features/about/live-leaders";
import { leaders } from "@/data/seed/people";
import { t } from "@/i18n/en";

const a = t.pages.about;

export const metadata: Metadata = {
  title: "About",
  description: a.meta,
  openGraph: { images: ["/og/about"] },
};

export default function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow={a.eyebrow}
        title={a.title}
        italic={a.italic}
        intro={a.intro}
        photo="learning-commons"
      />
      <section data-section-tone="chalk" className="bg-surface pb-24 lg:pb-32">
        <div className="wrap grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow tone="teal">{a.vision.eyebrow}</Eyebrow>
            <h2 className="display mt-5 text-display-md">{a.vision.title}</h2>
          </div>
          <div className="prose-site col-span-12 max-w-2xl text-[1.12rem] lg:col-span-7 lg:col-start-6">
            {a.vision.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="mt-8 border-l-2 border-teal pl-4 text-[0.95rem] text-muted">
              {t.brand.disclosure}
            </p>
          </div>
        </div>
      </section>

      <section
        data-section-tone="ink"
        data-tone="ink"
        className="relative isolate overflow-hidden py-24 lg:py-32"
      >
        <div aria-hidden className="ink-wash-frame">
          <div className="ink-wash" data-pause-offscreen />
        </div>
        <div className="wrap relative">
          <Eyebrow tone="teal">{a.mission.eyebrow}</Eyebrow>
          <p className="display mt-6 max-w-5xl text-display-md">“{a.mission.statement}”</p>
          <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {a.mission.values.map((value, index) => (
              <li key={value.title} className="border-t border-line pt-6">
                <p className="eyebrow text-muted">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="display mt-3 text-[2rem] leading-none">{value.title}</h3>
                <p className="mt-3 text-muted">{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-section-tone="chalk" className="bg-surface py-24 lg:py-32">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow tone="teal">{a.growth.eyebrow}</Eyebrow>
            <h2 className="display mt-5 text-display-lg">{a.growth.title}</h2>
            <Photo
              name="tree-planting"
              sizes="(min-width: 1024px) 36vw, 100vw"
              frame="round"
              className="mt-10 aspect-[4/3]"
            />
          </div>
          <ol className="relative col-span-12 lg:col-span-6 lg:col-start-7">
            <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-teal/40" />
            {a.growth.steps.map((step) => (
              <li key={step.stage} className="relative pb-10 pl-10 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-2 left-0 size-[15px] rounded-full border-2 border-teal bg-surface"
                />
                <h3 className="display text-[2rem] leading-none">{step.stage}</h3>
                <p className="mt-3 max-w-md text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-section-tone="sand" data-tone="sand" className="py-24 lg:py-32">
        <div className="wrap grid-12 items-center gap-y-10">
          <Photo
            name="pohela-boishakh"
            sizes="(min-width: 1024px) 50vw, 100vw"
            frame="round"
            className="col-span-12 aspect-[4/3] lg:col-span-6"
          />
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Eyebrow tone="teal">{a.community.eyebrow}</Eyebrow>
            <h2 className="display mt-5 text-display-md">{a.community.title}</h2>
            <p className="mt-5 text-lead text-muted">{a.community.text}</p>
          </div>
        </div>
      </section>

      <section
        data-section-tone="chalk"
        className="bg-surface py-24 lg:py-32"
        aria-labelledby="leaders-title"
      >
        <div className="wrap">
          <Eyebrow tone="teal">{a.leadership.eyebrow}</Eyebrow>
          <h2 id="leaders-title" className="display mt-5 text-display-lg">
            {a.leadership.title}
          </h2>
          <p className="mt-4 max-w-xl text-muted">{a.leadership.note}</p>
          <LiveLeaders fallback={leaders} />
        </div>
      </section>

      <section
        data-section-tone="ink"
        data-tone="ink"
        className="relative isolate overflow-hidden py-24 lg:py-32"
        aria-labelledby="day-title"
      >
        <div aria-hidden className="ink-wash-frame">
          <div className="ink-wash" data-pause-offscreen />
        </div>
        <div className="wrap relative">
          <Eyebrow tone="teal">{a.day.eyebrow}</Eyebrow>
          <h2 id="day-title" className="display mt-5 max-w-3xl text-display-lg">
            {a.day.title}
          </h2>
          <ol className="day-line relative mt-16 grid gap-0 md:grid-cols-2 lg:grid-cols-4">
            {a.day.items.map((item) => (
              <li key={item.time} className="relative border-t border-line py-6 pr-6">
                <span
                  aria-hidden
                  className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-teal"
                />
                <p className="tabular font-mono text-[1.6rem] text-[#f0b252]">{item.time}</p>
                <h3 className="mt-2 text-[1.12rem] font-medium">{item.title}</h3>
                <p className="mt-1.5 text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-line pt-8">
            <p className="display text-[1.8rem]">{a.next.title}</p>
            <ButtonLink href="/learning">{a.next.link}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
