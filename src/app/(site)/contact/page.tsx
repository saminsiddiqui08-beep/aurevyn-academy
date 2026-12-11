import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/layout/page-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { EnquiryForm } from "@/features/admissions/enquiry-form";
import { RiverMap } from "@/features/contact/river-map";
import { t } from "@/i18n/en";

const c = t.pages.contact;
const f = t.footer;

export const metadata: Metadata = {
  title: "Contact",
  description: c.meta,
  openGraph: { images: ["/og/contact"] },
};

export default function ContactPage() {
  return (
    <>
      <PageHead
        eyebrow={c.eyebrow}
        title={c.title}
        italic={c.italic}
        intro={c.intro}
        photo="admissions-conversation"
      />
      <section
        id="visit"
        data-section-tone="sand"
        data-tone="sand"
        className="scroll-mt-24 py-20 lg:py-28"
        aria-label="Enquiry and visit forms"
      >
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-12 rounded-[28px] bg-surface p-6 sm:p-10 lg:col-span-7">
            <EnquiryForm />
          </div>
          <aside className="col-span-12 space-y-10 lg:col-span-4 lg:col-start-9">
            <div>
              <Eyebrow tone="teal">{f.contact.toUpperCase()}</Eyebrow>
              <address className="mt-5 space-y-2 not-italic">
                <p>{f.address}</p>
                <p>
                  <a href={`mailto:${f.email}`} className="text-link">
                    {f.email}
                  </a>
                </p>
                <p>
                  <a href="tel:+88020000000" className="text-link tabular">
                    {f.phone}
                  </a>
                </p>
              </address>
            </div>
            <div>
              <h2 className="eyebrow text-muted">{c.hoursTitle}</h2>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {c.hours.map(([day, time]) => (
                  <div key={day} className="flex justify-between gap-4 py-3">
                    <dt>{day}</dt>
                    <dd className="tabular font-mono text-sm">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p>
              <Link href="/admissions#faq-title" className="text-link">
                {c.faqLink}
              </Link>
            </p>
          </aside>
        </div>
      </section>
      <section
        data-section-tone="ink"
        data-tone="ink"
        className="relative isolate overflow-hidden py-20 lg:py-28"
        aria-labelledby="map-title"
      >
        <div aria-hidden className="ink-wash-frame">
          <div className="ink-wash" data-pause-offscreen />
        </div>
        <div className="wrap grid-12 relative items-center gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow tone="teal">{t.brand.coordinates}</Eyebrow>
            <h2 id="map-title" className="display mt-5 text-display-md">
              {c.mapTitle}
            </h2>
            <p className="mt-4 text-muted">{c.mapNote}</p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <RiverMap />
          </div>
        </div>
      </section>
    </>
  );
}
