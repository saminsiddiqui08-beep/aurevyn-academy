import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FieldGuide } from "@/features/campus/field-guide";
import { t } from "@/i18n/en";

export function FieldGuidePreview() {
  const f = t.home.fieldGuide;
  return (
    <section
      data-cv
      data-section-tone="chalk"
      aria-labelledby="guide-title"
      className="relative overflow-hidden bg-surface py-24 lg:py-32"
    >
      <div className="wrap mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Eyebrow tone="teal">{f.eyebrow}</Eyebrow>
          <h2 id="guide-title" className="display mt-5 text-display-lg">
            {f.title}
          </h2>
          <p className="mt-5 max-w-lg text-lead text-muted">{f.intro}</p>
        </div>
        <Link href="/campus" className="btn btn-secondary self-start lg:self-end">
          <span className="btn-label">{f.all}</span>
          <ArrowRight aria-hidden className="btn-arrow size-4" />
        </Link>
      </div>
      <FieldGuide idPrefix="home-guide" />
    </section>
  );
}
