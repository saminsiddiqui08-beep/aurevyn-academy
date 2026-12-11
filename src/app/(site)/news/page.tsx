import type { Metadata } from "next";
import { PageHead } from "@/components/layout/page-head";
import { NewsIndex } from "@/features/news/news-index";
import { buildSeed } from "@/data/seed";
import { t } from "@/i18n/en";

const n = t.pages.news;

export const metadata: Metadata = {
  title: "News and stories",
  description: n.meta,
  openGraph: { images: ["/og/news"] },
};

export default function NewsPage() {
  const seed = buildSeed(new Date());
  return (
    <>
      <PageHead
        layout="type"
        eyebrow={n.eyebrow}
        title={n.title}
        italic={n.italic}
        intro={n.intro}
      />
      <section data-section-tone="chalk" className="bg-surface pb-24 lg:pb-32">
        <div className="wrap">
          <NewsIndex stories={seed.stories} events={seed.events} />
        </div>
      </section>
    </>
  );
}
