import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHead } from "@/components/layout/page-head";
import { Photo } from "@/components/ui/photo";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Accordion } from "@/components/ui/accordion";
import { EnquiryForm } from "@/features/admissions/enquiry-form";
import { AdmissionsNotice } from "@/features/admissions/admissions-notice";
import { AdmissionsRoute } from "@/features/admissions/admissions-route";
import { STAGES, gradesForStage } from "@/domain/stages";
import { siteContent } from "@/data/seed/school";
import { t } from "@/i18n/en";

const a = t.pages.admissions;

export const metadata: Metadata = {
  title: "Admissions 2027-28",
  description: a.meta,
  openGraph: { images: [{ url: "/images/family-visit.jpg", width: 1536, height: 1024 }] },
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHead
        layout="full"
        photo="family-visit"
        eyebrow={a.eyebrow}
        title={a.title}
        italic={a.italic}
        intro={a.intro}
      >
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-chalk/30 bg-ink/40 px-4 py-2 text-sm backdrop-blur">
          <span aria-hidden className="size-1.5 rounded-full bg-marigold" /> {a.demoNote}
        </p>
      </PageHead>

      <section data-section-tone="chalk" className="bg-surface py-20 lg:py-28">
        <div className="wrap grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow tone="teal">{a.who.eyebrow}</Eyebrow>
            <h2 className="display mt-5 text-display-md">{a.who.title}</h2>
            <AdmissionsNotice fallback={siteContent.admissionsNotice} />
          </div>
          <p className="col-span-12 text-lead text-muted lg:col-span-6 lg:col-start-7">
            {a.who.text}
          </p>
        </div>
        <div id="stages" className="wrap mt-16 scroll-mt-28">
          <h2 className="eyebrow text-muted">{a.stagesTitle}</h2>
          <div className="mt-4 overflow-x-auto rounded-[20px] border border-line">
            <table className="w-full min-w-[36rem] text-left">
              <thead className="bg-sunk">
                <tr>
                  {a.stagesHead.map((h) => (
                    <th key={h} scope="col" className="eyebrow px-5 py-4 font-normal text-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {STAGES.map((stage) => {
                  const grades = gradesForStage(stage.id);
                  return (
                    <tr key={stage.id}>
                      <th scope="row" className="px-5 py-4 font-medium">
                        <Link href={`/learning/${stage.id}`} className="text-link">
                          {stage.name}
                        </Link>
                      </th>
                      <td className="px-5 py-4">{stage.gradeRange}</td>
                      <td className="px-5 py-4">{stage.ages.replace("Ages ", "")}</td>
                      <td className="tabular px-5 py-4 font-mono text-sm">
                        {grades[0]!.ageOnFirstSeptember} to{" "}
                        {grades[grades.length - 1]!.ageOnFirstSeptember}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <AdmissionsRoute title={a.routeTitle} steps={a.route} />

      <section data-section-tone="chalk" className="bg-surface py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow tone="teal">{a.documents.eyebrow}</Eyebrow>
            <h2 className="display mt-5 text-display-sm">{a.documents.title}</h2>
            <ul className="mt-6 space-y-3">
              {a.documents.items.map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-line pb-3">
                  <span className="inline-flex size-6 items-center justify-center rounded-full border border-teal text-teal">
                    <Check aria-hidden className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">{a.documents.note}</p>
          </div>
          <div>
            <Eyebrow tone="teal">{a.timeline.eyebrow}</Eyebrow>
            <ol className="relative mt-8">
              <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-teal/40" />
              {a.timeline.items.map((item) => (
                <li key={item.when} className="relative pb-6 pl-8 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute top-1.5 left-0 size-[11px] rounded-full bg-teal"
                  />
                  <p className="eyebrow text-teal-text">{item.when}</p>
                  <p className="mt-1">{item.what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="fees"
        data-section-tone="sand"
        data-tone="sand"
        className="scroll-mt-24 py-20 lg:py-28"
        aria-labelledby="fees-title"
      >
        <div className="wrap">
          <Eyebrow tone="teal">{a.fees.eyebrow}</Eyebrow>
          <h2 id="fees-title" className="display mt-5 text-display-md">
            {a.fees.title}
          </h2>
          <p className="mt-4 max-w-2xl rounded-2xl border border-line-strong bg-surface/60 p-4 text-sm">
            {a.fees.note}
          </p>
          <div className="mt-8 overflow-x-auto rounded-[20px] border border-line-strong bg-surface">
            <table className="w-full min-w-[34rem] text-left">
              <caption className="sr-only">Illustrative fee ranges by stage for 2027-28</caption>
              <thead>
                <tr>
                  {a.fees.head.map((h) => (
                    <th key={h} scope="col" className="eyebrow px-5 py-4 font-normal text-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {a.fees.rows.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="px-5 py-4 font-medium">
                      {row[0]}
                    </th>
                    <td className="tabular px-5 py-4">{row[1]}</td>
                    <td className="tabular px-5 py-4">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="start"
        data-section-tone="chalk"
        className="scroll-mt-24 bg-surface py-20 lg:py-28"
        aria-labelledby="start-title"
      >
        <div className="wrap">
          <Eyebrow tone="teal">{a.start.eyebrow}</Eyebrow>
          <h2 id="start-title" className="display mt-5 text-display-lg">
            {a.start.title}
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line md:grid-cols-3">
            {[
              { ...a.start.visit, href: "/contact#visit", n: "01" },
              { ...a.start.enquire, href: "#enquire", n: "02" },
              { ...a.start.apply, href: "/admissions/apply", n: "03" },
            ].map((item) => (
              <li key={item.n} className="card-lift group relative bg-surface p-8">
                <p className="eyebrow text-muted">{item.n}</p>
                <h3 className="display mt-6 text-[2rem] leading-none">{item.title}</h3>
                <p className="mt-3 text-muted">{item.text}</p>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-2 font-medium text-accent after:absolute after:inset-0"
                >
                  {item.link} <ArrowRight aria-hidden className="card-arrow size-4" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/admissions/status" className="text-link">
              {a.start.status}
            </Link>
          </p>
        </div>
      </section>

      <section
        id="enquire"
        data-section-tone="sand"
        data-tone="sand"
        className="scroll-mt-24 py-20 lg:py-28"
        aria-labelledby="enquire-title"
      >
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="enquire-title" className="display text-display-md">
              {a.enquireTitle}
            </h2>
            <figure className="mt-10 rounded-[24px] bg-surface p-6">
              <Photo
                name="head-of-admissions"
                sizes="160px"
                frame="arch"
                className="aspect-[4/5] w-32"
              />
              <p className="eyebrow mt-5 text-teal-text">{a.headPanel.eyebrow}</p>
              <blockquote className="display mt-3 text-[1.6rem] leading-tight">
                “{a.headPanel.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-medium">{a.headPanel.name}</span>
                <br />
                <span className="text-muted">{a.headPanel.role}</span>
              </figcaption>
            </figure>
          </div>
          <div className="col-span-12 rounded-[28px] bg-surface p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section
        data-section-tone="chalk"
        className="bg-surface py-20 lg:py-28"
        aria-labelledby="faq-title"
      >
        <div className="wrap grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow tone="teal">{a.faq.eyebrow}</Eyebrow>
            <h2 id="faq-title" className="display mt-5 text-display-md">
              {a.faq.title}
            </h2>
            <Photo
              name="admissions-conversation"
              sizes="(min-width: 1024px) 30vw, 100vw"
              frame="round"
              className="mt-10 hidden aspect-[4/3] lg:block"
            />
          </div>
          <Accordion items={a.faq.items} className="col-span-12 lg:col-span-7 lg:col-start-6" />
        </div>
      </section>
    </>
  );
}
