import type { Metadata } from "next";
import { PageHead } from "@/components/layout/page-head";
import { FieldGuide } from "@/features/campus/field-guide";
import { SiteSketch } from "@/features/campus/site-sketch";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button";
import { t } from "@/i18n/en";

const c = t.pages.campus;

export const metadata: Metadata = {
  title: "Campus",
  description: c.meta,
  openGraph: { images: ["/og/campus"] },
};

export default function CampusPage() {
  return (
    <>
      <PageHead
        eyebrow={c.eyebrow}
        title={c.title}
        italic={c.italic}
        intro={c.intro}
        photo="learning-commons"
      />
      <section data-section-tone="chalk" className="bg-surface pb-24" aria-label="Campus spaces">
        <FieldGuide idPrefix="campus-guide" />
      </section>
      <section
        data-section-tone="sand"
        data-tone="sand"
        className="py-24 lg:py-32"
        aria-labelledby="sketch-title"
      >
        <div className="wrap grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow tone="teal">{c.concept.toUpperCase()}</Eyebrow>
            <h2 id="sketch-title" className="display mt-5 text-display-md">
              {c.sketchTitle}
            </h2>
            <p className="mt-4 text-muted">{c.sketchNote}</p>
            <div className="mt-8">
              <ButtonLink href="/contact#visit">Book a visit</ButtonLink>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <SiteSketch />
          </div>
        </div>
      </section>
    </>
  );
}
