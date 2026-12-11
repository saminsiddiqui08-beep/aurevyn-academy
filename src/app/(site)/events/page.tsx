import type { Metadata } from "next";
import { PageHead } from "@/components/layout/page-head";
import { EventsIndex } from "@/features/news/events-index";
import { buildEvents } from "@/data/seed/events";
import { t } from "@/i18n/en";

const e = t.pages.events;

export const metadata: Metadata = {
  title: "Events",
  description: e.meta,
  openGraph: { images: ["/og/events"] },
};

export default function EventsPage() {
  return (
    <>
      <PageHead
        layout="type"
        eyebrow={e.eyebrow}
        title={e.title}
        italic={e.italic}
        intro={e.intro}
      />
      <section data-section-tone="chalk" className="bg-surface pb-24 lg:pb-32">
        <div className="wrap">
          <EventsIndex fallback={buildEvents(new Date())} />
        </div>
      </section>
    </>
  );
}
