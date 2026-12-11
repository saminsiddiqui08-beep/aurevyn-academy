"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHead } from "@/components/layout/page-head";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button";
import { useData } from "@/data/use-data";
import { STAGES } from "@/domain/stages";
import type { LearningStage } from "@/domain/schemas";

const SPACE_PHOTO: Record<string, string> = {
  "early-years": "early-years-room",
  primary: "rooftop-garden",
  "middle-school": "science-lab",
  "senior-school": "guidance-veranda",
};

export function LiveStage({ fallback }: { fallback: LearningStage }) {
  const { data } = useData(
    async (r) => (await r.content.stages()).find((s) => s.id === fallback.id),
    ["stages"],
    [fallback.id],
    { lazy: true },
  );
  const stage = data ?? fallback;
  const index = STAGES.findIndex((s) => s.id === stage.id);
  const summary = STAGES[index]!;
  const prev = STAGES[index - 1];
  const next = STAGES[index + 1];

  return (
    <>
      <PageHead
        layout="full"
        photo={stage.image}
        eyebrow={`STAGE ${summary.number} / ${stage.name.toUpperCase()} · ${stage.ages.toUpperCase()}`}
        title={stage.name}
        italic={stage.headline}
        intro={stage.summary}
        meta={
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 font-mono text-sm">
            <div>
              <dt className="eyebrow text-chalk/70">Ages</dt>
              <dd className="mt-1">{stage.ages.replace("Ages ", "")}</dd>
            </div>
            <div>
              <dt className="eyebrow text-chalk/70">Grades</dt>
              <dd className="mt-1">{stage.gradeRange}</dd>
            </div>
            <div>
              <dt className="eyebrow text-chalk/70">Year</dt>
              <dd className="mt-1">2027-28 entry</dd>
            </div>
          </dl>
        }
      />
      <section data-section-tone="chalk" className="bg-surface py-24 lg:py-32">
        <div className="wrap grid-12 gap-y-12">
          <p
            className="display col-span-12 text-display-sm lg:col-span-8"
            data-testid="stage-intro"
          >
            {stage.intro}
          </p>
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow tone="teal">LEARNING GOALS</Eyebrow>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {stage.goals.map((goal, i) => (
                <li key={goal} className="flex gap-4 py-4">
                  <span className="eyebrow pt-1 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span>{goal}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Eyebrow tone="teal">HOW WE TEACH</Eyebrow>
            <p className="mt-6 text-lead text-muted">{stage.howWeTeach}</p>
          </div>
        </div>
      </section>
      <section
        data-section-tone="sand"
        data-tone="sand"
        className="py-24 lg:py-32"
        aria-labelledby="experiences-title"
      >
        <div className="wrap">
          <Eyebrow tone="teal">EXAMPLE EXPERIENCES</Eyebrow>
          <h2 id="experiences-title" className="display mt-5 text-display-lg">
            What it looks like in practice
          </h2>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line md:grid-cols-2">
            {stage.experiences.map((exp, i) => (
              <li key={exp.title} className="bg-surface p-8 lg:p-10">
                <p className="eyebrow text-muted">FIELD NOTE {String(i + 1).padStart(2, "0")}</p>
                <h3 className="display mt-4 text-[2rem] leading-none">{exp.title}</h3>
                <p className="mt-4 text-muted">{exp.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section data-section-tone="chalk" className="bg-surface py-24 lg:py-32">
        <div className="wrap grid-12 items-center gap-y-10">
          <Photo
            name={SPACE_PHOTO[stage.id]!}
            sizes="(min-width: 1024px) 50vw, 100vw"
            frame="round"
            className="col-span-12 aspect-[4/3] lg:col-span-6"
          />
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Eyebrow tone="teal">SPACES AND ACTIVITIES</Eyebrow>
            <ul className="mt-6 space-y-3">
              {stage.spaces.map((space) => (
                <li key={space} className="flex items-center gap-3 text-[1.1rem]">
                  <span aria-hidden className="size-1.5 rounded-full bg-teal" /> {space}
                </li>
              ))}
            </ul>
            <Link href="/campus" className="btn btn-secondary mt-8">
              <span className="btn-label">Open the campus field guide</span>
              <ArrowRight aria-hidden className="btn-arrow size-4" />
            </Link>
          </div>
        </div>
      </section>
      <section
        data-section-tone="ink"
        data-tone="ink"
        className="relative isolate overflow-hidden py-24 lg:py-28"
        aria-labelledby="day-title"
      >
        <div aria-hidden className="ink-wash-frame">
          <div className="ink-wash" data-pause-offscreen />
        </div>
        <div className="wrap relative">
          <Eyebrow tone="teal">A DAY IN THE LIFE</Eyebrow>
          <h2 id="day-title" className="display mt-5 text-display-md">
            A {stage.name} day
          </h2>
          <ol
            className="mt-12 flex snap-x [scrollbar-width:thin] gap-0 overflow-x-auto pb-4"
            tabIndex={0}
            aria-label="Daily schedule"
          >
            {stage.day.map((slot) => (
              <li
                key={slot.time}
                className="relative w-56 shrink-0 snap-start border-t border-line pt-6 pr-6"
              >
                <span
                  aria-hidden
                  className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-teal"
                />
                <p className="tabular font-mono text-[1.4rem] text-[#f0b252]">{slot.time}</p>
                <p className="mt-2 text-muted">{slot.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section data-section-tone="chalk" className="bg-surface py-20">
        <div className="wrap flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="display text-display-md">Thinking about {stage.name}?</h2>
            <p className="mt-3 text-muted">
              Tell us about your child and we&apos;ll help you plan the next step.
            </p>
          </div>
          <ButtonLink href={`/admissions?stage=${stage.id}#enquire`}>
            Enquire about entry
          </ButtonLink>
        </div>
        <nav
          aria-label="Other stages"
          className="wrap mt-16 flex justify-between gap-4 border-t border-line pt-6"
        >
          {prev ? (
            <Link href={`/learning/${prev.id}`} className="btn btn-secondary">
              <ArrowLeft aria-hidden className="size-4" />
              <span className="btn-label">{prev.name}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/learning/${next.id}`} className="btn btn-secondary">
              <span className="btn-label">{next.name}</span>
              <ArrowRight aria-hidden className="btn-arrow size-4" />
            </Link>
          )}
        </nav>
      </section>
    </>
  );
}
