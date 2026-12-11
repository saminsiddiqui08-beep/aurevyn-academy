import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/eyebrow";
import { StatusLookup } from "@/features/admissions/status-lookup";
import { t } from "@/i18n/en";

const s = t.pages.status;

export const metadata: Metadata = {
  title: "Check an application",
  description: s.meta,
  openGraph: { images: ["/og/contact"] },
};

export default function StatusPage() {
  return (
    <section
      data-section-tone="chalk"
      className="relative isolate overflow-hidden bg-surface pt-[calc(var(--header-h)+var(--safe-top)+3rem)] pb-28"
    >
      <div aria-hidden className="contour-bg absolute inset-0 -z-10 opacity-60" />
      <div className="wrap max-w-3xl">
        <Eyebrow tone="teal">{s.eyebrow}</Eyebrow>
        <h1 className="display mt-5 text-display-lg">{s.title}</h1>
        <p className="mt-5 text-lead text-muted">{s.intro}</p>
        <StatusLookup />
      </div>
    </section>
  );
}
