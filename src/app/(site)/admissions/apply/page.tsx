import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ApplyFlow } from "@/features/admissions/apply/apply-flow";
import { t } from "@/i18n/en";

const a = t.pages.apply;

export const metadata: Metadata = {
  title: "Apply for 2027-28",
  description: a.meta,
  openGraph: { images: [{ url: "/images/family-visit.jpg" }] },
};

export default function ApplyPage() {
  return (
    <section
      data-section-tone="chalk"
      className="bg-surface pt-[calc(var(--header-h)+var(--safe-top)+3rem)] pb-24"
    >
      <div className="wrap max-w-4xl">
        <Eyebrow tone="teal">{a.eyebrow}</Eyebrow>
        <h1 className="display mt-5 text-display-lg">{a.title}</h1>
        <p className="mt-5 max-w-2xl text-lead text-muted">{a.intro}</p>
        <div className="mt-12">
          <ApplyFlow />
        </div>
      </div>
    </section>
  );
}
